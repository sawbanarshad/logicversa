import { useEffect, useState } from 'react';

const BOOT_LINES = [
  '[ OK ] initializing doomsday_protocol...',
  '[ OK ] loading vision_versa_2027_toolkit',
  '[ OK ] compiling multiverse_of_prompts',
  '[ OK ] mounting logic_versa_2.0 — 100%',
];

export default function BootScreen({ onComplete }) {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    const lineTimers = BOOT_LINES.map((_, index) =>
      window.setTimeout(() => setVisibleLines(index + 1), index * 440),
    );
    const completeTimer = window.setTimeout(onComplete, BOOT_LINES.length * 440 + 850);

    return () => {
      lineTimers.forEach(window.clearTimeout);
      window.clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div className="boot-screen fixed inset-0 z-[100] flex min-h-screen flex-col items-center justify-between overflow-y-auto px-5 py-10 sm:px-8">
      <img
        src="/assets/logo.png"
        alt=""
        className="boot-logo mt-[8vh] h-24 w-24 rounded-full object-cover sm:h-28 sm:w-28"
      />

      <section
        aria-label="Logic Versa startup sequence"
        aria-live="polite"
        className="boot-terminal mb-[8vh] w-full max-w-2xl overflow-hidden rounded-xl"
      >
        <div className="flex items-center justify-between border-b border-emerald-500/20 px-4 py-3">
          <p className="font-mono-hud text-xs font-bold tracking-wider text-emerald-400 sm:text-sm">
            <span className="mr-2 text-emerald-300">&gt;_</span>
            LOGIC_VERSA_OS v2.0
          </p>
          <button
            type="button"
            onClick={onComplete}
            className="font-mono-hud text-[10px] text-slate-500 transition hover:text-emerald-300 sm:text-xs"
          >
            [SKIP]
          </button>
        </div>
        <div className="min-h-36 space-y-3 px-4 py-5 font-mono-hud text-[11px] leading-relaxed text-emerald-400 sm:px-5 sm:text-sm">
          {BOOT_LINES.slice(0, visibleLines).map((line, index) => (
            <p key={line} className="boot-line" style={{ animationDelay: `${index * 35}ms` }}>
              {line}
            </p>
          ))}
          {visibleLines < BOOT_LINES.length && (
            <span className="boot-caret inline-block h-4 w-2 bg-emerald-400 align-middle" aria-hidden="true" />
          )}
        </div>
      </section>
    </div>
  );
}
