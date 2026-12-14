import { useState } from 'react';
import { MapPin, Navigation, Moon, Sun, Mail, AtSign, Copy, ExternalLink } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventData';

export default function VenueAndContact({ onNotify }) {
  const [nightMap, setNightMap] = useState(true);
  const copyText = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      onNotify(`${label} copied to clipboard!`);
    } catch {
      onNotify(`Copy failed — ${text}`);
    }
  };

  return (
    <>
      <section id="venue" className="border-t border-emerald-500/15 bg-[#040c08]/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-hud text-xs tracking-[0.3em] text-emerald-400">CAMPUS COORDINATES</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-white">VENUE &amp; CAMPUS MAP</h2>
            </div>
            <button
              onClick={() => setNightMap((value) => !value)}
              className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-lg border border-emerald-400/40 bg-emerald-950/60 px-4 py-2 font-mono-hud text-xs text-emerald-200 hover:bg-emerald-500/20"
            >
              {nightMap ? <Sun className="h-4 w-4 text-emerald-400" /> : <Moon className="h-4 w-4 text-emerald-400" />}
              {nightMap ? 'Switch to Standard Map' : 'Switch to Cyber Night Mode'}
            </button>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="hud-card overflow-hidden rounded-2xl lg:col-span-8">
              <iframe
                title="Techno International New Town Campus Map"
                src={EVENT_CONFIG.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className={`h-[380px] w-full border-0 transition duration-300 ${nightMap ? 'map-night-mode' : ''}`}
              />
            </div>
            <div className="hud-card flex flex-col justify-between rounded-2xl p-6 lg:col-span-4">
              <div>
                <div className="inline-flex rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3 text-emerald-400">
                  <MapPin className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-white">{EVENT_CONFIG.venueShort}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{EVENT_CONFIG.venueFull}</p>
                <div className="mt-5 space-y-2 border-t border-emerald-500/15 pt-4 text-xs text-slate-400">
                  <p>• Gate verification starts at 8:30 AM sharp.</p>
                  <p>• Keep your QR Pass and College ID ready at the entry desk.</p>
                  <p>• Easily accessible via New Town / Salt Lake Sector V routes.</p>
                </div>
              </div>
              <a
                href={EVENT_CONFIG.mapsDirectionsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3 font-display text-xs font-bold tracking-wider text-black transition hover:bg-emerald-400"
              >
                <Navigation className="h-4 w-4" />
                GET DIRECTIONS ON GOOGLE MAPS
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="mb-12 text-center">
          <p className="font-mono-hud text-xs tracking-[0.3em] text-emerald-400">DIRECT COMMS</p>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-white">FOR QUERIES CONTACT</h2>
          <p className="mt-2 text-slate-400">Reach out to the organizing committee for registration help, team queries, or event updates.</p>
        </div>
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          <div className="hud-card flex flex-col justify-between rounded-2xl p-6">
            <div>
              <div className="inline-flex rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3 text-emerald-400">
                <Mail className="h-6 w-6" />
              </div>
              <p className="mt-4 font-mono-hud text-xs uppercase tracking-widest text-emerald-400">Official Mail</p>
              <h3 className="mt-1 break-all font-display text-lg font-bold text-white">{EVENT_CONFIG.email}</h3>
              <p className="mt-2 text-sm text-slate-400">For institutional queries, team changes, and official communication.</p>
            </div>
            <div className="mt-6 flex gap-3">
              <a
                href={`mailto:${EVENT_CONFIG.email}?subject=Logic%20Versa%202.0%20Query`}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-500 py-2.5 font-display text-xs font-bold text-black hover:bg-emerald-400"
              >
                <Mail className="h-4 w-4" /> SEND MAIL
              </a>
              <button
                onClick={() => copyText(EVENT_CONFIG.email, 'Email')}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-emerald-400/40 px-4 py-2.5 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/15"
              >
                <Copy className="h-4 w-4" /> Copy
              </button>
            </div>
          </div>

          <div className="hud-card flex flex-col justify-between rounded-2xl p-6">
            <div>
              <div className="flex items-center justify-between">
                <div className="inline-flex rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3 text-emerald-400">
                  <AtSign className="h-6 w-6" />
                </div>
                <img src="/assets/logo.png" alt="Logic Versa Instagram Avatar" className="h-12 w-12 rounded-full border-2 border-emerald-400 object-cover" />
              </div>
              <p className="mt-4 font-mono-hud text-xs uppercase tracking-widest text-emerald-400">Official Instagram Account</p>
              <h3 className="mt-1 font-display text-xl font-bold text-white">{EVENT_CONFIG.instaHandle}</h3>
              <p className="mt-2 text-sm text-slate-400">Follow for live countdowns, track announcements, reels, and event-day updates.</p>
            </div>
            <div className="mt-6 flex gap-3">
              <a
                href={EVENT_CONFIG.instaUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-500 py-2.5 font-display text-xs font-bold text-black hover:bg-emerald-400"
              >
                <ExternalLink className="h-4 w-4" /> OPEN INSTAGRAM
              </a>
              <button
                onClick={() => copyText(EVENT_CONFIG.instaHandle, 'Instagram handle')}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-emerald-400/40 px-4 py-2.5 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/15"
              >
                <Copy className="h-4 w-4" /> Copy
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
