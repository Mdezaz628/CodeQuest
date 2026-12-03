import React, { useEffect, useState } from 'react';
import { Fingerprint, Lock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Tilt3DCard } from '../components/Motion3D';
import { useGame } from '../context/GameContext';
import { isPlatformBiometricAvailable } from '../services/authService';

export const AuthGate: React.FC = () => {
  const {
    snapshot,
    publishedChallenges,
    loginOrSignupEmail,
    unlockFingerprint,
    enableFingerprintForUser,
  } = useGame();
  const [email, setEmail] = useState(snapshot.profile.email || '');
  const [password, setPassword] = useState('');
  const [name, setName] = useState(
    snapshot.profile.displayName && snapshot.profile.displayName !== 'Student'
      ? snapshot.profile.displayName
      : ''
  );
  const [wantFingerprint, setWantFingerprint] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [bioAvailable, setBioAvailable] = useState(false);
  const [holdProgress, setHoldProgress] = useState(false);

  const canFingerprintUnlock = Boolean(
    snapshot.profile.fingerprintEnabled && snapshot.profile.email
  );

  useEffect(() => {
    isPlatformBiometricAvailable().then(setBioAvailable);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const res = await loginOrSignupEmail(email, password, name);
      if (!res.ok) {
        setError(res.error || 'Could not enter.');
        return;
      }
      if (wantFingerprint) {
        await enableFingerprintForUser(res.email, res.displayName);
      }
    } finally {
      setBusy(false);
    }
  };

  const handleFingerprintTap = async () => {
    setError(null);
    setHoldProgress(true);
    try {
      const ok = await unlockFingerprint();
      if (!ok) {
        setError('Fingerprint check cancelled. Enter with email & password instead.');
      }
    } finally {
      setHoldProgress(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FAFAF8] px-4 py-8 text-[#111113]">
      <div className="mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-8 md:grid-cols-12">
        {/* Left Editorial Brand & Placement Showcase */}
        <div className="space-y-5 md:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-semibold text-[#5B5B66] shadow-xs">
            <span className="h-2 w-2 rounded-full bg-[#059669]" />
            <span>🎓 B.Tech CSE (AI &amp; ML) Placement Edition</span>
          </div>

          <h1 className="font-serif text-4xl leading-[1.08] tracking-tight sm:text-5xl">
            Master DSA, Python, C++, Java &amp; Interviews with clarity.
          </h1>

          <p className="max-w-md text-sm leading-relaxed text-[#5B5B66]">
            {publishedChallenges.length.toLocaleString()}+ coding challenges across Python, C++, and Java,
            90 unlimited 30-question quiz sets, English &amp; Hinglish explanations, and interactive interview
            prep — works offline too.
          </p>

          <Tilt3DCard className="max-w-md p-4">
            <div className="flex items-center gap-3.5">
              <img
                src="/gifs/mascot-coding.gif"
                alt="CodeQuest mascot"
                className="h-14 w-14 shrink-0 rounded-xl border border-black/10 bg-[#FAFAF8] p-1"
              />
              <div className="space-y-1 text-xs">
                <div className="font-bold text-[#111113]">📱 Offline PWA · Phone &amp; Laptop</div>
                <div className="text-[#5B5B66]">
                  Install on Android or iOS, unlock with fingerprint, and practice anywhere without internet.
                </div>
              </div>
            </div>
          </Tilt3DCard>
        </div>

        {/* Right Sign Up / Sign In + Fingerprint Card */}
        <div className="md:col-span-6">
          <div className="studio-card mx-auto w-full max-w-md p-6 sm:p-7">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold tracking-tight">Enter CodeQuest</h2>
                <p className="mt-0.5 text-xs text-[#5B5B66]">
                  No email verification needed — enter directly.
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-[#F3F2EE]">
                <Lock className="h-4 w-4 text-[#111113]" />
              </div>
            </div>

            {/* Returning User Fingerprint Unlock */}
            {canFingerprintUnlock && (
              <div className="mt-5 rounded-2xl border border-[#2563EB]/25 bg-[#EFF6FF]/60 p-4 text-center">
                <div className="text-xs font-semibold text-[#1E40AF]">
                  Welcome back, {snapshot.profile.displayName}
                </div>
                <button
                  type="button"
                  onClick={handleFingerprintTap}
                  className={`studio-btn mx-auto mt-3 flex h-16 w-16 items-center justify-center rounded-full border border-[#2563EB]/40 bg-white text-[#2563EB] shadow-md ${
                    holdProgress ? 'scale-95' : 'fp-pulse'
                  }`}
                  aria-label="Unlock with fingerprint"
                >
                  <Fingerprint className="h-8 w-8" />
                </button>
                <div className="mt-2 text-xs font-semibold text-[#111113]">
                  Tap to Unlock with Fingerprint
                </div>
                <div className="mt-0.5 text-[11px] text-[#5B5B66]">
                  {bioAvailable ? 'Device biometrics ready' : 'Instant passkey unlock'}
                </div>

                <div className="mt-3 flex items-center gap-2 text-[11px] text-[#5B5B66]">
                  <div className="h-px flex-1 bg-black/10" />
                  <span>or sign in with email</span>
                  <div className="h-px flex-1 bg-black/10" />
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#5B5B66]">
                  Full Name (optional for returning users)
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Md Ezaz"
                  className="w-full rounded-xl border border-black/15 bg-[#FAFAF8] px-3.5 py-2.5 text-sm font-medium outline-none transition focus:border-[#2563EB] focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#5B5B66]">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@college.edu"
                  className="w-full rounded-xl border border-black/15 bg-[#FAFAF8] px-3.5 py-2.5 text-sm font-medium outline-none transition focus:border-[#2563EB] focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#5B5B66]">
                  Password
                </label>
                <input
                  type="password"
                  required
                  minLength={4}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 4 characters"
                  className="w-full rounded-xl border border-black/15 bg-[#FAFAF8] px-3.5 py-2.5 text-sm font-medium outline-none transition focus:border-[#2563EB] focus:bg-white"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-black/10 bg-[#FAFAF8] px-3 py-2 text-xs font-medium text-[#111113]">
                <input
                  type="checkbox"
                  checked={wantFingerprint}
                  onChange={(e) => setWantFingerprint(e.target.checked)}
                  className="h-4 w-4 rounded accent-[#2563EB]"
                />
                <Fingerprint className="h-4 w-4 text-[#2563EB]" />
                <span>Enable fingerprint unlock for faster entry</span>
              </label>

              {error && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={busy}
                className="studio-btn w-full bg-[#111113] px-4 py-3 text-sm text-white hover:bg-[#27272A]"
              >
                <span>{busy ? 'Entering...' : 'Continue to Studio'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-4 flex items-center gap-1.5 text-[11px] text-[#5B5B66]">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#059669]" />
              <span>Progress saves automatically locally and syncs when DB connects.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
