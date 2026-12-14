import { useEffect, useState } from 'react';
import { Calendar, Clock, MapPin, FileDown, Rocket, Sparkles } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventData';

function getTimeLeft(targetISO) {
  const diff = new Date(targetISO).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function Hero({ onOpenRegister }) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(EVENT_CONFIG.targetDateISO));

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft(EVENT_CONFIG.targetDateISO)), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="top" className="relative overflow-hidden border-b border-emerald-500/20 py-20 sm:py-28">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-50 sm:bg-[center_28%]"
        style={{ backgroundImage: "url('/assets/hero-doomsday.png')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#030906]/85 via-[#030906]/65 to-[#030906]" />
      <div className="cyber-grid absolute inset-0 opacity-40" />

      <div className="relative mx-auto max-w-6xl px-4 text-center sm:px-6">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-4 py-1.5 font-mono-hud text-xs text-emerald-300">
          <Sparkles className="h-3.5 w-3.5" />
          THEME: DOOMSDAY &nbsp;•&nbsp; TECHNO INTERNATIONAL NEW TOWN
        </div>

        <h1 className="font-display hud-glow-text text-4xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
          LOGIC VERSA <span className="text-emerald-400">2.0</span>
        </h1>
        <p className="mt-3 font-mono-hud text-xs tracking-[0.35em] text-emerald-300/90 sm:text-sm">
          {EVENT_CONFIG.tagline}
        </p>
        <p className="mx-auto mt-6 max-w-2xl text-base text-slate-300 sm:text-lg">
          Organized by <strong className="text-white">TINT Coding Club</strong>,{' '}
          <strong className="text-white">TINT ACM Student Chapter</strong> &amp;{' '}
          <strong className="text-white">IIC TINT</strong>, in collaboration with{' '}
          <span className="text-emerald-300">IIT Kharagpur’s Kshitij 2027</span> and the{' '}
          <span className="text-emerald-300">Google Student Ambassador Programme</span>.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm text-slate-200">
          <span className="hud-card inline-flex items-center gap-2 rounded-lg px-4 py-2">
            <Calendar className="h-4 w-4 text-emerald-400" />
            {EVENT_CONFIG.dateDisplay}
          </span>
          <span className="hud-card inline-flex items-center gap-2 rounded-lg px-4 py-2">
            <Clock className="h-4 w-4 text-emerald-400" />
            Reporting: {EVENT_CONFIG.reportingTime}
          </span>
          <span className="hud-card inline-flex items-center gap-2 rounded-lg px-4 py-2">
            <MapPin className="h-4 w-4 text-emerald-400" />
            TINT Campus, New Town
          </span>
        </div>

        <div className="mx-auto mt-10 grid max-w-xl grid-cols-4 gap-3 sm:gap-4">
          {[
            { label: 'DAYS', value: timeLeft.days },
            { label: 'HOURS', value: timeLeft.hours },
            { label: 'MINS', value: timeLeft.minutes },
            { label: 'SECS', value: timeLeft.seconds },
          ].map((unit) => (
            <div key={unit.label} className="hud-card rounded-xl p-3 sm:p-4">
              <div className="font-display text-2xl font-extrabold text-emerald-400 sm:text-4xl">
                {String(unit.value).padStart(2, '0')}
              </div>
              <div className="mt-1 font-mono-hud text-[10px] tracking-widest text-slate-400">{unit.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={onOpenRegister}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-500 px-7 py-3.5 font-display text-sm font-bold tracking-wider text-black shadow-[0_0_28px_rgba(16,185,129,0.5)] transition hover:scale-[1.02] hover:bg-emerald-400"
          >
            <Rocket className="h-4 w-4" />
            LOCK IN YOUR SPOT
          </button>
          <a
            href="/assets/brochure.pdf"
            download="LOGIC_VERSA_2.0_BROCHURE.pdf"
            className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/50 bg-emerald-950/50 px-6 py-3.5 font-display text-sm font-semibold tracking-wider text-emerald-200 transition hover:bg-emerald-500/20"
          >
            <FileDown className="h-4 w-4" />
            DOWNLOAD BROCHURE
          </a>
        </div>
      </div>
    </section>
  );
}
