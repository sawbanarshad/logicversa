import { useState } from 'react';
import { Menu, X, Terminal } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventData';

const NAV_LINKS = [
  { label: 'Tracks', href: '#tracks' },
  { label: 'Planner', href: '#planner' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Venue', href: '#venue' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenRegister }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-500/20 bg-[#030906]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#top" className="group flex items-center gap-3">
          <img
            src="/assets/logo.png"
            alt="Logic Versa 2.0 Logo"
            className="h-10 w-10 rounded-full border border-emerald-400/50 object-cover shadow-[0_0_15px_rgba(16,185,129,0.4)] transition group-hover:scale-105"
          />
          <img
            src="/assets/tint-logo.png"
            alt="Techno International New Town Logo"
            className="h-10 w-10 object-contain"
          />
          <div>
            <p className="font-display text-sm font-extrabold tracking-wider text-white sm:text-base">
              LOGIC VERSA <span className="text-emerald-400">2.0</span>
            </p>
            <p className="font-mono-hud text-[10px] tracking-widest text-emerald-400/80">
              TINT × KSHITIJ × GSA
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-slate-300 transition hover:text-emerald-400">
              {link.label}
            </a>
          ))}
          <button
            onClick={onOpenRegister}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-emerald-400 bg-emerald-500/20 px-4 py-2 font-display text-xs font-bold tracking-wider text-emerald-200 shadow-[0_0_18px_rgba(16,185,129,0.28)] transition hover:bg-emerald-500 hover:text-black"
          >
            <Terminal className="h-4 w-4" />
            REGISTER NOW
          </button>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
          aria-expanded={open}
          className="rounded-lg border border-emerald-500/30 p-2 text-emerald-300 lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-emerald-500/20 bg-[#040d08] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm text-slate-200 hover:bg-emerald-500/10 hover:text-emerald-400"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                setOpen(false);
                onOpenRegister();
              }}
              className="mt-2 w-full rounded-lg bg-emerald-500 py-2.5 font-display text-xs font-bold tracking-wider text-black"
            >
              REGISTER NOW — {EVENT_CONFIG.dateDisplay}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
