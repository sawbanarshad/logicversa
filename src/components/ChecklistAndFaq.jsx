import { useState } from 'react';
import { CheckSquare, Square, ChevronDown } from 'lucide-react';
import { CHECKLIST_ITEMS, FAQS } from '../data/eventData';

const FAQ_CATEGORIES = ['All', 'Registration', 'Tracks & Rules', 'Venue & Logistics'];

export default function ChecklistAndFaq() {
  const [checked, setChecked] = useState({});
  const [faqCategory, setFaqCategory] = useState('All');
  const [openFaq, setOpenFaq] = useState(0);
  const toggleItem = (id) => setChecked((previous) => ({ ...previous, [id]: !previous[id] }));
  const doneCount = Object.values(checked).filter(Boolean).length;
  const pct = Math.round((doneCount / CHECKLIST_ITEMS.length) * 100);
  const filteredFaqs = faqCategory === 'All' ? FAQS : FAQS.filter((item) => item.category === faqCategory);

  return (
    <section id="faq" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="hud-card rounded-2xl p-6">
            <p className="font-mono-hud text-xs tracking-widest text-emerald-400">PRE-FLIGHT CHECK</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-white">EVENT-DAY READINESS</h2>
            <div className="mt-4">
              <div className="flex justify-between font-mono-hud text-xs text-slate-300">
                <span>Readiness Score</span>
                <span className="text-emerald-400">{pct}%</span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-emerald-950">
                <div className="h-full bg-emerald-400 transition-all duration-300" style={{ width: `${pct}%` }} />
              </div>
            </div>
            <div className="mt-6 space-y-2.5">
              {CHECKLIST_ITEMS.map((item) => {
                const isDone = !!checked[item.id];
                return (
                  <button
                    key={item.id}
                    onClick={() => toggleItem(item.id)}
                    className={`flex w-full cursor-pointer items-start gap-3 rounded-xl border p-3 text-left text-sm transition ${
                      isDone
                        ? 'border-emerald-400/50 bg-emerald-500/10 text-emerald-200'
                        : 'border-emerald-500/15 bg-black/30 text-slate-300 hover:border-emerald-500/40'
                    }`}
                  >
                    {isDone ? <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /> : <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />}
                    <span className={isDone ? 'line-through opacity-80' : ''}>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="font-mono-hud text-xs tracking-widest text-emerald-400">KNOWLEDGE BASE</p>
          <h2 className="mt-1 font-display text-3xl font-extrabold text-white">FREQUENTLY ASKED QUESTIONS</h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {FAQ_CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setFaqCategory(category);
                  setOpenFaq(0);
                }}
                className={`cursor-pointer rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition ${
                  faqCategory === category
                    ? 'border-emerald-400 bg-emerald-500 text-black'
                    : 'border-emerald-500/25 bg-emerald-950/30 text-slate-300 hover:border-emerald-400/50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="mt-6 space-y-3">
            {filteredFaqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={faq.q} className="hud-card overflow-hidden rounded-xl">
                  <button onClick={() => setOpenFaq(isOpen ? -1 : index)} className="flex w-full cursor-pointer items-center justify-between gap-4 p-4 text-left">
                    <span className="font-semibold text-white">{faq.q}</span>
                    <ChevronDown className={`h-5 w-5 shrink-0 text-emerald-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="border-t border-emerald-500/15 px-4 pb-4 pt-3 text-sm leading-relaxed text-slate-300">{faq.a}</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
