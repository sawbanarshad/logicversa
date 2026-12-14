import { X, Copy, ExternalLink } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventData';

export default function RegisterModal({ open, onClose, onNotify }) {
  if (!open) return null;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&color=00ff88&bgcolor=040c08&data=${encodeURIComponent(EVENT_CONFIG.regLink)}`;
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(EVENT_CONFIG.regLink);
      onNotify('Registration link copied!');
    } catch {
      onNotify(EVENT_CONFIG.regLink);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm" onClick={onClose}>
      <div className="hud-card w-full max-w-md rounded-2xl p-6 text-center" onClick={(event) => event.stopPropagation()}>
        <div className="flex items-center justify-between">
          <span className="font-mono-hud text-xs text-emerald-400">FAST-TRACK REGISTRATION</span>
          <button onClick={onClose} className="cursor-pointer rounded-lg border border-emerald-500/30 p-1.5 text-slate-300 hover:text-white">
            <X className="h-4 w-4" />
          </button>
        </div>
        <h3 className="mt-3 font-display text-2xl font-bold text-white">JOIN LOGIC VERSA 2.0</h3>
        <p className="mt-1 text-xs text-slate-400">Scan the QR or open the Google Form directly. Use the same email ID for all rounds.</p>
        <div className="mx-auto my-5 inline-block rounded-2xl border-2 border-emerald-400/60 bg-[#040c08] p-3 shadow-[0_0_25px_rgba(16,185,129,0.28)]">
          <img src={qrUrl} alt="Logic Versa 2.0 Registration QR Code" className="h-48 w-48 rounded-lg" />
        </div>
        <div className="flex flex-col gap-3">
          <a
            href={EVENT_CONFIG.regLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3 font-display text-xs font-bold tracking-wider text-black hover:bg-emerald-400"
          >
            <ExternalLink className="h-4 w-4" /> OPEN REGISTRATION FORM
          </a>
          <button
            onClick={copyLink}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-emerald-400/40 py-2.5 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/15"
          >
            <Copy className="h-4 w-4" /> COPY FORM LINK
          </button>
        </div>
      </div>
    </div>
  );
}
