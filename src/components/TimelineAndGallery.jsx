import { Trophy, Smartphone, Gift, Award } from 'lucide-react';
import { SCHEDULE } from '../data/eventData';

export default function TimelineAndGallery() {
  const swags = [
    { icon: Trophy, title: 'IIT KGP Kshitij Finals', desc: 'Direct regional qualification pathway for top KASCADE ’26 performers.' },
    { icon: Smartphone, title: 'Google Pixel Opportunity', desc: 'Campus nomination toward the national Google Pixel opportunity via Vision Versa.' },
    { icon: Gift, title: 'Google Gemini Swag', desc: '1 exclusive Google Gemini bottle giveaway & official Gemini stickers for Top 10.' },
    { icon: Award, title: 'Official Certificates', desc: 'Verified participation certificates (including IIT KGP Kshitij certificates for KASCADE).' },
  ];

  return (
    <section id="timeline" className="border-t border-emerald-500/15 bg-[#040c08]/70 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-20">
          <div className="mb-10 text-center">
            <p className="font-mono-hud text-xs tracking-[0.3em] text-emerald-400">SWAGS &amp; OUTCOMES</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-white">WHAT AWAITS YOU</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {swags.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="hud-card rounded-2xl p-5">
                <div className="mb-4 inline-flex rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3 text-emerald-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-base font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm text-slate-400">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-20">
          <div className="mb-10 text-center">
            <p className="font-mono-hud text-xs tracking-[0.3em] text-emerald-400">DECEMBER 21, 2026</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-white">EVENT SCHEDULE</h2>
          </div>
          <div className="mx-auto max-w-3xl space-y-4">
            {SCHEDULE.map((item) => (
              <div key={item.time} className="hud-card flex flex-col gap-3 rounded-xl p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-hud text-xs font-bold text-emerald-400">{item.time}</span>
                    <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono-hud text-[10px] text-emerald-200">{item.tag}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-bold text-white">{item.title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
