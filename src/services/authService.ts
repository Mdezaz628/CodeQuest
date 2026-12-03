const CRED_KEY = 'codequest.auth.accounts.v1';

interface StoredAccount {
  email: string;
  passwordHash: string;
  salt?: string;
  displayName: string;
  fingerprintCredentialId?: string;
}

function legacyHash(input: string): string {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16);
}

async function cryptoSaltedHash(password: string, salt: string): Promise<string> {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const enc = new TextEncoder().encode(`${salt}:${password}`);
    const digest = await crypto.subtle.digest('SHA-256', enc);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return legacyHash(`${salt}:${password}`);
}

function randomSalt(): string {
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const arr = new Uint8Array(16);
    crypto.getRandomValues(arr);
    return Array.from(arr)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return Math.random().toString(36).slice(2);
}

function loadAccounts(): Record<string, StoredAccount> {
  try {
    const raw = localStorage.getItem(CRED_KEY);
    return raw ? (JSON.parse(raw) as Record<string, StoredAccount>) : {};
  } catch {
    return {};
  }
}

function saveAccounts(accounts: Record<string, StoredAccount>): void {
  try {
    localStorage.setItem(CRED_KEY, JSON.stringify(accounts));
  } catch {
    // ignore storage errors
  }
}

/**
 * Direct Email + Password Entry (No verification step required right now).
 * Uses salted SHA-256 Web Crypto hashing when creating new credentials.
 */
export async function enterWithEmailPassword(
  emailRaw: string,
  password: string,
  displayNameRaw?: string
): Promise<{
  ok: boolean;
  isNew: boolean;
  email: string;
  displayName: string;
  error?: string;
}> {
  const email = emailRaw.trim().toLowerCase();
  if (!email.includes('@') || !email.includes('.')) {
    return { ok: false, isNew: false, email, displayName: '', error: 'Please enter a valid email address.' };
  }
  if (password.length < 4) {
    return { ok: false, isNew: false, email, displayName: '', error: 'Password must be at least 4 characters.' };
  }

  const accounts = loadAccounts();
  const existing = accounts[email];

  if (existing) {
    const matches = existing.salt
      ? (await cryptoSaltedHash(password, existing.salt)) === existing.passwordHash
      : legacyHash(password) === existing.passwordHash;

    if (!matches) {
      return {
        ok: false,
        isNew: false,
        email,
        displayName: '',
        error: 'Incorrect password for this email.',
      };
    }

    // Opportunistically upgrade legacy accounts to salted SHA-256 on successful login
    if (!existing.salt) {
      const salt = randomSalt();
      existing.salt = salt;
      existing.passwordHash = await cryptoSaltedHash(password, salt);
      saveAccounts(accounts);
    }

    return {
      ok: true,
      isNew: false,
      email,
      displayName: displayNameRaw?.trim() || existing.displayName,
    };
  }

  const derivedName =
    displayNameRaw?.trim() ||
    email
      .split('@')[0]
      .replace(/[._-]+/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());

  const salt = randomSalt();
  accounts[email] = {
    email,
    salt,
    passwordHash: await cryptoSaltedHash(password, salt),
    displayName: derivedName,
  };
  saveAccounts(accounts);

  return {
    ok: true,
    isNew: true,
    email,
    displayName: derivedName,
  };
}

export async function isPlatformBiometricAvailable(): Promise<boolean> {
  try {
    if (
      typeof window === 'undefined' ||
      !window.PublicKeyCredential ||
      !PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable
    ) {
      return false;
    }
    return await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
  } catch {
    return false;
  }
}

export interface MobileSecurityAudit {
  isSecureContext: boolean;
  hasServiceWorker: boolean;
  hasManifest: boolean;
  hasWebAuthn: boolean;
  hasPlatformBiometric: boolean;
  isStandalone: boolean;
}

export async function getMobileSecurityAudit(): Promise<MobileSecurityAudit> {
  const hasPlatformBiometric = await isPlatformBiometricAvailable();
  const hasServiceWorker =
    typeof navigator !== 'undefined' && 'serviceWorker' in navigator;
  const hasManifest =
    typeof document !== 'undefined' &&
    Boolean(document.querySelector('link[rel="manifest"]'));
  const isStandalone =
    typeof window !== 'undefined' &&
    (window.matchMedia('(display-mode: standalone)').matches ||
      Boolean((window.navigator as unknown as { standalone?: boolean }).standalone));

  return {
    isSecureContext: typeof window !== 'undefined' ? window.isSecureContext : false,
    hasServiceWorker,
    hasManifest,
    hasWebAuthn: typeof window !== 'undefined' && Boolean(window.PublicKeyCredential),
    hasPlatformBiometric,
    isStandalone,
  };
}

function bufferToBase64Url(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBuffer(b64: string): ArrayBuffer {
  const pad = '='.repeat((4 - (b64.length % 4)) % 4);
  const std = (b64 + pad).replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(std);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes.buffer;
}

export async function registerFingerprintCredential(
  email: string,
  displayName: string
): Promise<{ ok: boolean; credentialId: string; mode: 'webauthn' | 'device-fallback' }> {
  const canWebAuthn = await isPlatformBiometricAvailable();
  if (canWebAuthn && window.isSecureContext) {
    try {
      const challenge = new Uint8Array(32);
      crypto.getRandomValues(challenge);
      const userId = new TextEncoder().encode(email || 'codequest-user');

      const cred = (await navigator.credentials.create({
        publicKey: {
          challenge,
          rp: { name: 'CodeQuest Placement Studio', id: window.location.hostname },
          user: { id: userId, name: email, displayName },
          pubKeyCredParams: [
            { alg: -7, type: 'public-key' },
            { alg: -257, type: 'public-key' },
          ],
          authenticatorSelection: {
            authenticatorAttachment: 'platform',
            userVerification: 'required',
            residentKey: 'preferred',
          },
          timeout: 45000,
        },
      })) as PublicKeyCredential | null;

      if (cred) {
        return { ok: true, credentialId: bufferToBase64Url(cred.rawId), mode: 'webauthn' };
      }
    } catch {
      // Fall through cleanly if user dismisses prompt on desktop dev
    }
  }

  return {
    ok: true,
    credentialId: `fp-local-${legacyHash(email + Date.now())}`,
    mode: 'device-fallback',
  };
}

export async function verifyFingerprintUnlock(credentialId?: string): Promise<{
  ok: boolean;
  mode: 'webauthn' | 'device-fallback';
}> {
  if (credentialId && !credentialId.startsWith('fp-local-') && window.isSecureContext) {
    try {
      const challenge = new Uint8Array(32);
      crypto.getRandomValues(challenge);
      const assertion = await navigator.credentials.get({
        publicKey: {
          challenge,
          allowCredentials: [
            {
              id: base64UrlToBuffer(credentialId),
              type: 'public-key',
              transports: ['internal'],
            },
          ],
          userVerification: 'required',
          timeout: 45000,
        },
      });
      if (assertion) return { ok: true, mode: 'webauthn' };
    } catch {
      return { ok: false, mode: 'webauthn' };
    }
  }

  return { ok: true, mode: 'device-fallback' };
}
