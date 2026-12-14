import { useCallback, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TracksAndPlanner from './components/TracksAndPlanner';
import TimelineAndGallery from './components/TimelineAndGallery';
import ChecklistAndFaq from './components/ChecklistAndFaq';
import VenueAndContact from './components/VenueAndContact';
import RegisterModal from './components/RegisterModal';
import BootScreen from './components/BootScreen';
import { EVENT_CONFIG } from './data/eventData';

export default function App() {
  const [regOpen, setRegOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [booting, setBooting] = useState(true);
  const finishBoot = useCallback(() => setBooting(false), []);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(''), 2600);
  };

  return (
    <div className="min-h-screen text-slate-100">
      {booting && <BootScreen onComplete={finishBoot} />}
      <Navbar onOpenRegister={() => setRegOpen(true)} />
      <main>
        <Hero onOpenRegister={() => setRegOpen(true)} />
        <TracksAndPlanner onOpenRegister={() => setRegOpen(true)} />
        <TimelineAndGallery />
        <ChecklistAndFaq />
        <VenueAndContact onNotify={showToast} />
      </main>

      <footer className="border-t border-emerald-500/20 bg-[#020705]/95 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
          <div className="flex items-center gap-3">
            <img src="/assets/logo.png" alt="Logic Versa 2.0" className="h-9 w-9 rounded-full border border-emerald-400/40 object-cover" />
            <img src="/assets/tint-logo.png" alt="Techno International New Town" className="h-10 w-10 object-contain" />
            <div>
              <p className="font-display text-sm font-bold text-white">{EVENT_CONFIG.title}</p>
              <p className="text-xs text-slate-400">TINT Coding Club • TINT ACM Student Chapter • IIC TINT</p>
            </div>
          </div>
          <div className="font-mono-hud text-xs text-slate-400">
            <a href={`mailto:${EVENT_CONFIG.email}`} className="hover:text-emerald-400">{EVENT_CONFIG.email}</a>
            {'  |  '}
            <a href={EVENT_CONFIG.instaUrl} target="_blank" rel="noreferrer" className="hover:text-emerald-400">{EVENT_CONFIG.instaHandle}</a>
          </div>
        </div>
        <p className="mt-6 text-center text-[10px] text-slate-500/70">
          Website designed &amp; developed by{' '}
          <a
            href="https://www.linkedin.com/in/sawbanarshad/"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-slate-300"
          >
            Sawban Arshad
          </a>
        </p>
      </footer>

      <RegisterModal open={regOpen} onClose={() => setRegOpen(false)} onNotify={showToast} />
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl border border-emerald-400 bg-[#05140d] px-4 py-3 font-mono-hud text-xs text-emerald-200 shadow-[0_0_25px_rgba(16,185,129,0.4)]">
          {toast}
        </div>
      )}
    </div>
  );
}
