import { useState } from 'react';
import { Clock, Users, Award, ShieldCheck, X, CheckCircle2, AlertTriangle } from 'lucide-react';
import { TRACKS } from '../data/eventData';

export default function TracksAndPlanner({ onOpenRegister }) {
  const [activeTrack, setActiveTrack] = useState(null);
  const [morningChoice, setMorningChoice] = useState('Source Code');
  const [afternoonChoice, setAfternoonChoice] = useState('Multiverse of Prompts');
  const kascadeEvents = ['Maths Olympiad', 'Source Code', 'Anadigix', 'Enigma', 'Skip Morning'];
  const afternoonTracks = ['Multiverse of Prompts', 'Vision Versa: 2027 Edition'];

  return (
    <section id="tracks" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <div className="mb-12 text-center">
        <p className="font-mono-hud text-xs tracking-[0.3em] text-emerald-400">COMPETITION ARENAS</p>
        <h2 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">THREE FLAGSHIP TRACKS</h2>
        <p className="mx-auto mt-3 max-w-2xl text-slate-400">
          Morning competitive problem-solving meets parallel afternoon generative AI showdowns.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {TRACKS.map((track) => (
          <div key={track.id} className="hud-card flex flex-col justify-between rounded-2xl p-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl font-black text-emerald-500/60">{track.code}.</span>
                <span className="rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3 py-1 font-mono-hud text-[11px] text-emerald-300">
                  {track.badge}
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-white">{track.name}</h3>
              <p className="mt-1 text-xs font-medium text-emerald-400">{track.subtitle}</p>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">{track.summary}</p>
              <div className="mt-5 space-y-2 border-t border-emerald-500/15 pt-4 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-emerald-400" />
                  <span>{track.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-emerald-400" />
                  <span>{track.format}</span>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {track.subEvents.map((event) => (
                  <span key={event} className="rounded-md border border-emerald-500/20 bg-emerald-950/70 px-2.5 py-1 font-mono-hud text-[11px] text-emerald-200">
                    {event}
                  </span>
                ))}
              </div>
            </div>
            <button
              onClick={() => setActiveTrack(track)}
              className="mt-6 w-full cursor-pointer rounded-xl border border-emerald-400/50 bg-emerald-500/10 py-2.5 font-display text-xs font-bold tracking-wider text-emerald-300 transition hover:bg-emerald-500 hover:text-black"
            >
              VIEW FULL RULES &amp; REWARDS
            </button>
          </div>
        ))}
      </div>

      <div id="planner" className="hud-card mt-16 rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono-hud text-xs tracking-widest text-emerald-400">CONFLICT-FREE SCHEDULE BUILDER</p>
            <h3 className="mt-1 font-display text-2xl font-bold text-white">PLAN YOUR DEC 21 RUN</h3>
          </div>
          <div className="inline-flex items-center gap-2 rounded-lg border border-amber-400/40 bg-amber-500/10 px-3 py-1.5 text-xs text-amber-200">
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" />
            Afternoon tracks overlap (2:00 PM – 4:30 PM) — pick one.
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div>
            <p className="mb-3 font-mono-hud text-xs text-slate-400">1. MORNING SLOT (9:30 AM – 1:00 PM) — KASCADE ’26</p>
            <div className="flex flex-wrap gap-2">
              {kascadeEvents.map((event) => (
                <button
                  key={event}
                  onClick={() => setMorningChoice(event)}
                  className={`cursor-pointer rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
                    morningChoice === event
                      ? 'border-emerald-400 bg-emerald-500 text-black'
                      : 'border-emerald-500/25 bg-emerald-950/40 text-slate-300 hover:border-emerald-400/60'
                  }`}
                >
                  {event}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-3 font-mono-hud text-xs text-slate-400">2. AFTERNOON SLOT (2:00 PM – 4:30 PM) — SELECT ONE AI ARENA</p>
            <div className="flex flex-wrap gap-2">
              {afternoonTracks.map((track) => (
                <button
                  key={track}
                  onClick={() => setAfternoonChoice(track)}
                  className={`cursor-pointer rounded-lg border px-4 py-2 text-xs font-semibold transition ${
                    afternoonChoice === track
                      ? 'border-emerald-400 bg-emerald-500 text-black'
                      : 'border-emerald-500/25 bg-emerald-950/40 text-slate-300 hover:border-emerald-400/60'
                  }`}
                >
                  {track}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-emerald-400/30 bg-emerald-950/40 p-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
            <div className="text-sm text-slate-200">
              <span className="font-semibold text-white">Valid Event Plan:</span>{' '}
              {morningChoice === 'Skip Morning' ? 'Afternoon Only' : `Morning KASCADE (${morningChoice})`}{' '}
              <span className="text-emerald-400">→</span> Afternoon{' '}
              <strong className="text-emerald-300">{afternoonChoice}</strong> (
              {afternoonChoice === 'Multiverse of Prompts' ? 'Requires 1 teammate' : 'Solo participation'}).
            </div>
          </div>
          <button
            onClick={onOpenRegister}
            className="shrink-0 cursor-pointer rounded-lg bg-emerald-500 px-5 py-2 font-display text-xs font-bold text-black hover:bg-emerald-400"
          >
            REGISTER FOR THIS PLAN
          </button>
        </div>
      </div>

      {activeTrack && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm" onClick={() => setActiveTrack(null)}>
          <div className="hud-card max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-8" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono-hud text-xs text-emerald-400">{activeTrack.time}</p>
                <h3 className="mt-1 font-display text-2xl font-bold text-white">{activeTrack.name}</h3>
                <p className="text-sm text-emerald-300">{activeTrack.subtitle}</p>
              </div>
              <button onClick={() => setActiveTrack(null)} className="cursor-pointer rounded-lg border border-emerald-500/30 p-2 text-slate-300 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-6">
              <h4 className="flex items-center gap-2 font-display text-sm font-bold text-emerald-300">
                <ShieldCheck className="h-4 w-4" /> RULES &amp; GUIDELINES
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {activeTrack.rules.map((rule) => (
                  <li key={rule} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6">
              <h4 className="flex items-center gap-2 font-display text-sm font-bold text-emerald-300">
                <Award className="h-4 w-4" /> PRIZES &amp; OUTCOMES
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {activeTrack.rewards.map((reward) => (
                  <li key={reward} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                    <span>{reward}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 flex justify-end gap-3">
              <button onClick={() => setActiveTrack(null)} className="cursor-pointer rounded-lg border border-slate-700 px-4 py-2 text-xs text-slate-300 hover:text-white">Close</button>
              <button
                onClick={() => {
                  setActiveTrack(null);
                  onOpenRegister();
                }}
                className="cursor-pointer rounded-lg bg-emerald-500 px-5 py-2 font-display text-xs font-bold text-black hover:bg-emerald-400"
              >
                REGISTER NOW
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
