import React, { useEffect, useMemo, useState } from 'react';
import { Copy, Download, Fingerprint, Lock, LogOut, QrCode, RefreshCw, ShieldCheck } from 'lucide-react';
import QRCode from 'qrcode';
import { Scroll3DReveal } from '../components/Motion3D';
import { useGame } from '../context/GameContext';
import { GAME_TYPE_META, LANGUAGE_META, LEVELS_ORDER, LEVEL_META } from '../data/curriculum';
import { isSupabaseConfigured } from '../lib/supabase';
import { getMobileSecurityAudit, type MobileSecurityAudit } from '../services/authService';
import { getWeakTopics } from '../services/gameEngine';
import type { Language } from '../types';

export const ProfileScreen: React.FC = () => {
  const {
    snapshot,
    publishedChallenges,
    activeLanguage,
    explanationLang,
    setExplanationLang,
    enableFingerprintForUser,
    disableFingerprint,
    lockApp,
    signOutFull,
    canInstallPwa,
    isStandalonePwa,
    isOnline,
    offlineReady,
    pyodideCached,
    cachePythonForOffline,
    promptInstallPwa,
    triggerManualSync,
    startMistakeRevision,
    startTopicPlay,
    setScreen,
  } = useGame();

  const [secAudit, setSecAudit] = useState<MobileSecurityAudit | null>(null);
  const [cachingPy, setCachingPy] = useState(false);
  const [shareUrl, setShareUrl] = useState(() =>
    typeof window !== 'undefined' ? window.location.origin : 'https://codequest-dsa.netlify.app'
  );
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copiedUrl, setCopiedUrl] = useState(false);

  useEffect(() => {
    getMobileSecurityAudit().then(setSecAudit);
  }, []);

  useEffect(() => {
    const clean = shareUrl.trim();
    if (!clean) {
      setQrDataUrl('');
      return;
    }
    QRCode.toDataURL(clean, {
      width: 220,
      margin: 2,
      color: { dark: '#111113', light: '#FFFFFF' },
    })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(''));
  }, [shareUrl]);

  const { profile, progress, bookmarks, notes } = snapshot;
  const weakTopics = useMemo(
    () => getWeakTopics(activeLanguage, publishedChallenges, progress),
    [activeLanguage, publishedChallenges, progress]
  );
  const bookmarkedChallenges = useMemo(
    () => publishedChallenges.filter((c) => bookmarks.includes(c.id)),
    [publishedChallenges, bookmarks]
  );

  const langTotals = useMemo(() => {
    const totals: Record<Language, { solved: number; total: number; xp: number }> = {
      python: { solved: 0, total: 0, xp: profile.xpByLanguage.python || 0 },
      cpp: { solved: 0, total: 0, xp: profile.xpByLanguage.cpp || 0 },
      java: { solved: 0, total: 0, xp: profile.xpByLanguage.java || 0 },
    };
    for (const c of publishedChallenges) {
      const entry = totals[c.language];
      if (!entry) continue;
      entry.total++;
      if (progress[c.id]?.solved) entry.solved++;
    }
    return totals;
  }, [publishedChallenges, progress, profile.xpByLanguage]);

  const pyStats = langTotals.python;
  const cppStats = langTotals.cpp;
  const javaStats = langTotals.java;
  const quizCompleted = snapshot.quizAttempts.length;
  const interviewVals = Object.values(snapshot.interviewEvaluations);
  const avgInterview = interviewVals.length
    ? (interviewVals.reduce((a, b) => a + b.marks, 0) / interviewVals.length).toFixed(1)
    : '—';

  return (
    <div className="mx-auto max-w-6xl space-y-5 pb-24 md:pb-10">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
        {/* Left Column */}
        <div className="space-y-5 md:col-span-6">
          <Scroll3DReveal>
            <div className="studio-card space-y-4 p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h1 className="text-xl font-bold tracking-tight text-[#111113]">
                    {profile.displayName}
                  </h1>
                  <p className="text-xs font-medium text-[#5B5B66]">
                    {profile.email} · {profile.branch}
                  </p>
                  <p className="mt-1 text-[11px] font-semibold text-[#5B5B66]">
                    {isSupabaseConfigured ? 'Supabase Cloud Sync Active' : 'Saved locally · Ready for DB sync'}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={triggerManualSync}
                    className="studio-btn border border-black/15 bg-white px-3 py-1.5 text-xs"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>Sync</span>
                  </button>
                  {profile.fingerprintEnabled && (
                    <button
                      type="button"
                      onClick={lockApp}
                      className="studio-btn border border-black/15 bg-white px-3 py-1.5 text-xs"
                    >
                      <Lock className="h-3.5 w-3.5" />
                      <span>Lock</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={signOutFull}
                    className="studio-btn border border-black/15 bg-white px-3 py-1.5 text-xs text-rose-700"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Sign out</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className="studio-tray p-3">
                  <div className="font-mono text-lg font-bold">{profile.xp}</div>
                  <div className="text-[11px] font-medium text-[#5B5B66]">XP Points</div>
                </div>
                <div className="studio-tray p-3">
                  <div className="font-mono text-lg font-bold">{quizCompleted}</div>
                  <div className="text-[11px] font-medium text-[#5B5B66]">Quizzes Taken</div>
                </div>
                <div className="studio-tray p-3">
                  <div className="font-mono text-lg font-bold">{avgInterview}</div>
                  <div className="text-[11px] font-medium text-[#5B5B66]">Interview Avg</div>
                </div>
              </div>
            </div>
          </Scroll3DReveal>

          {/* Preferences: Hinglish Explanation Default & Fingerprint Security */}
          <Scroll3DReveal delayMs={60}>
            <div className="studio-card space-y-4 p-5">
              <h2 className="text-base font-bold text-[#111113]">Preferences &amp; Security</h2>

              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-[#111113]">Default Explanation Language</div>
                  <div className="text-[11px] text-[#5B5B66]">
                    Switch anytime inside any question or interview card
                  </div>
                </div>
                <div className="inline-flex rounded-lg border border-black/10 bg-[#F3F2EE] p-0.5 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setExplanationLang('english')}
                    className={`rounded-md px-3 py-1 ${
                      explanationLang === 'english' ? 'bg-white text-[#111113] shadow-xs' : 'text-[#5B5B66]'
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => setExplanationLang('hinglish')}
                    className={`rounded-md px-3 py-1 ${
                      explanationLang === 'hinglish' ? 'bg-white text-[#111113] shadow-xs' : 'text-[#5B5B66]'
                    }`}
                  >
                    Hinglish
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-black/8 pt-3.5">
                <div className="flex items-center gap-2.5">
                  <Fingerprint className="h-5 w-5 text-[#2563EB]" />
                  <div>
                    <div className="text-xs font-semibold text-[#111113]">Fingerprint Unlock</div>
                    <div className="text-[11px] text-[#5B5B66]">
                      {profile.fingerprintEnabled
                        ? 'Enabled for fast unlock on this device'
                        : 'Unlock with Touch ID / Windows Hello / Biometrics'}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    profile.fingerprintEnabled
                      ? disableFingerprint()
                      : enableFingerprintForUser(profile.email, profile.displayName)
                  }
                  className={`studio-btn px-3.5 py-1.5 text-xs ${
                    profile.fingerprintEnabled
                      ? 'border border-emerald-300 bg-emerald-50 text-emerald-800'
                      : 'bg-[#111113] text-white'
                  }`}
                >
                  {profile.fingerprintEnabled ? 'Enabled' : 'Enable'}
                </button>
              </div>

              {/* Mobile Install App PWA + Offline & Security Check */}
              <div className="space-y-3 border-t border-black/8 pt-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-[#111113]">📱 Install &amp; Offline App</div>
                    <div className="text-[11px] text-[#5B5B66]">
                      {isStandalonePwa
                        ? 'Installed in standalone mobile app mode'
                        : 'Android: Tap Install · iPhone Safari: Share → Add to Home Screen'}
                    </div>
                  </div>
                  {canInstallPwa && !isStandalonePwa && (
                    <button
                      type="button"
                      onClick={promptInstallPwa}
                      className="studio-btn bg-[#2563EB] px-3 py-1.5 text-xs text-white"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Install</span>
                    </button>
                  )}
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-[#111113]">🐍 Offline Python Compiler Cache</div>
                    <div className="text-[11px] text-[#5B5B66]">
                      {pyodideCached
                        ? '✅ Python WASM cached for offline use'
                        : 'Download once (~11MB) to run full Python 3 offline'}
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={cachingPy || !isOnline}
                    onClick={async () => {
                      setCachingPy(true);
                      await cachePythonForOffline();
                      setCachingPy(false);
                    }}
                    className="studio-btn border border-black/15 bg-white px-3 py-1.5 text-xs"
                  >
                    {cachingPy ? 'Caching...' : pyodideCached ? 'Cached' : 'Cache Now'}
                  </button>
                </div>

                {secAudit && (
                  <div className="rounded-xl border border-black/8 bg-[#FAFAF8] p-3 text-[11px]">
                    <div className="flex items-center gap-1.5 font-bold text-[#111113]">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                      <span>🔐 Mobile PWA &amp; Security Verification</span>
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-1.5 text-[#5B5B66]">
                      <span>{secAudit.isSecureContext ? '✅' : '⚠️'} Secure Context (HTTPS/Local)</span>
                      <span>{secAudit.hasManifest ? '✅' : '❌'} Web App Manifest</span>
                      <span>{secAudit.hasServiceWorker && offlineReady ? '✅' : '⏳'} Offline SW Precached</span>
                      <span>{secAudit.hasWebAuthn ? '✅' : 'ℹ️'} Biometric Passkey API</span>
                    </div>
                  </div>
                )}

                {/* Phone QR Code & Install Share Card */}
                <div className="rounded-xl border border-black/10 bg-[#FAFAF8] p-3.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 font-bold text-[#111113]">
                      <QrCode className="h-4 w-4 text-[#2563EB]" />
                      <span>📲 Install on Phone via Link / QR</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(shareUrl).then(() => {
                          setCopiedUrl(true);
                          setTimeout(() => setCopiedUrl(false), 1800);
                        });
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-black/10 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#111113] hover:bg-[#F3F2EE]"
                    >
                      <Copy className="h-3 w-3" />
                      <span>{copiedUrl ? 'Copied' : 'Copy Link'}</span>
                    </button>
                  </div>

                  <div className="mt-3 flex flex-col items-center gap-3 sm:flex-row sm:items-start">
                    {qrDataUrl && (
                      <img
                        src={qrDataUrl}
                        alt="Install CodeQuest QR Code"
                        className="h-28 w-28 shrink-0 rounded-xl border border-black/10 bg-white p-1.5 shadow-xs"
                      />
                    )}
                    <div className="w-full min-w-0 space-y-2">
                      <input
                        type="url"
                        value={shareUrl}
                        onChange={(e) => setShareUrl(e.target.value)}
                        aria-label="App install link"
                        className="w-full rounded-lg border border-black/15 bg-white px-2.5 py-1.5 font-mono text-[11px] text-[#111113] outline-none focus:border-[#2563EB]"
                      />
                      <p className="text-[11px] leading-relaxed text-[#5B5B66]">
                        Scan QR on phone camera (HTTPS URL) → Chrome: <strong>Install App</strong> · iPhone Safari: <strong>Share → Add to Home Screen</strong>.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Scroll3DReveal>

          {/* Language Mastery */}
          <Scroll3DReveal delayMs={100}>
            <div className="studio-card space-y-3 p-5">
              <h2 className="text-base font-bold text-[#111113]">Language Progress</h2>
              {[
                { lang: 'python' as Language, stats: pyStats },
                { lang: 'cpp' as Language, stats: cppStats },
                { lang: 'java' as Language, stats: javaStats },
              ].map(({ lang, stats }) => {
                const meta = LANGUAGE_META[lang];
                const pct = stats.total ? Math.round((stats.solved / stats.total) * 100) : 0;
                return (
                  <div key={lang} className="studio-tray p-3.5">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span>{meta.name}</span>
                      <span>
                        {stats.solved}/{stats.total} solved ({pct}%)
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${pct}%`, backgroundColor: meta.accent }}
                      />
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {LEVELS_ORDER.map((lvl) => {
                        const lvlItems = publishedChallenges.filter(
                          (c) => c.language === lang && c.level === lvl
                        );
                        const lvlDone = lvlItems.filter((c) => progress[c.id]?.solved).length;
                        return (
                          <span
                            key={lvl}
                            className="rounded-md bg-white px-2 py-0.5 text-[10px] font-semibold text-[#5B5B66]"
                          >
                            {LEVEL_META[lvl].label}: {lvlDone}/{lvlItems.length}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </Scroll3DReveal>
        </div>

        {/* Right Column: Weak Topics + Bookmarks + Editorial Studio */}
        <div className="space-y-5 md:col-span-6">
          <Scroll3DReveal>
            <div className="studio-card space-y-3 p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-[#111113]">
                  Weak Topics ({LANGUAGE_META[activeLanguage].name})
                </h2>
                {weakTopics.length > 0 && (
                  <button
                    type="button"
                    onClick={() => startMistakeRevision()}
                    className="text-xs font-semibold text-[#2563EB] hover:underline"
                  >
                    Revise all
                  </button>
                )}
              </div>

              {weakTopics.length === 0 ? (
                <p className="text-xs text-[#5B5B66]">
                  No missed challenges yet. Incorrect attempts appear here ranked by topic.
                </p>
              ) : (
                <div className="space-y-2">
                  {weakTopics.map((wt) => (
                    <div
                      key={wt.topic.id}
                      className="flex items-center justify-between rounded-xl border border-black/8 bg-[#FAFAF8] px-3 py-2.5 text-xs"
                    >
                      <div>
                        <div className="font-bold text-[#111113]">{wt.topic.name}</div>
                        <div className="text-[11px] text-rose-700">
                          {wt.failedAttempts} missed attempts
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => startMistakeRevision(wt.topic.id)}
                        className="studio-btn bg-[#111113] px-3 py-1.5 text-xs text-white"
                      >
                        Drill
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Scroll3DReveal>

          <Scroll3DReveal delayMs={60}>
            <div className="studio-card space-y-3 p-5">
              <h2 className="text-base font-bold text-[#111113]">
                Bookmarked Problems ({bookmarkedChallenges.length})
              </h2>
              {bookmarkedChallenges.length === 0 ? (
                <p className="text-xs text-[#5B5B66]">
                  Use the Bookmark icon inside any challenge to save problems for quick revision.
                </p>
              ) : (
                <div className="max-h-72 space-y-2 overflow-y-auto">
                  {bookmarkedChallenges.map((ch) => (
                    <div
                      key={ch.id}
                      className="rounded-xl border border-black/8 bg-[#FAFAF8] p-3 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-[#111113]">
                          {ch.title} ({GAME_TYPE_META[ch.type].short})
                        </span>
                        <button
                          type="button"
                          onClick={() => startTopicPlay(ch.topic, ch.level, ch.id)}
                          className="font-semibold text-[#2563EB] hover:underline"
                        >
                          Open →
                        </button>
                      </div>
                      {notes[ch.id] && (
                        <p className="mt-1.5 rounded-lg bg-white p-2 text-[11px] text-[#5B5B66]">
                          {notes[ch.id]}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Scroll3DReveal>

          <Scroll3DReveal delayMs={100}>
            <div className="studio-card flex items-center justify-between p-4">
              <div>
                <div className="text-xs font-bold text-[#111113]">Challenge Authoring Studio</div>
                <div className="text-[11px] text-[#5B5B66]">
                  Create, test, and publish custom challenges or inspect learner reports
                </div>
              </div>
              <button
                type="button"
                onClick={() => setScreen('admin')}
                className="studio-btn border border-black/15 bg-white px-3.5 py-2 text-xs"
              >
                Open Editor
              </button>
            </div>
          </Scroll3DReveal>
        </div>
      </div>
    </div>
  );
};
