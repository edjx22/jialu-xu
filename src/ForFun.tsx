import { funInstruments } from './funContent';

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export function ForFunEntry() {
  return <section className="fun-entry-section" aria-labelledby="fun-entry-title">
    <a className="fun-entry" href="#/for-fun">
      <div className="fun-entry-copy"><p className="eyebrow">Sound & interaction</p><h2 id="fun-entry-title">For Fun</h2><p>Small experiments in sound. Instruments and effects with a character of their own.</p><span className="fun-entry-link">Explore the collection</span></div>
      <div className="fun-entry-preview"><img src={asset('assets/fun/tty.jpg')} alt="Amber terminal interface of TTY, an arpeggiator and sequencer" width="1200" height="800" loading="lazy" /></div>
    </a>
  </section>;
}

export default function ForFun() {
  return <div className="for-fun section-width">
    <header className="fun-heading"><a className="fun-back" href="#/projects">Back to Projects</a><p className="eyebrow">Sound & interaction</p><h1>For Fun</h1><p className="fun-introduction">Instruments, effects, and different ways to see sound.</p><p className="fun-invitation">Pick something that catches your eye. Open it, press Play, and make it your own.</p></header>
    <div className="fun-gallery">{funInstruments.map(instrument => <a className="fun-card" key={instrument.slug} href={asset(`for-fun/${instrument.slug}/index.html`)} aria-label={`Open ${instrument.name} — ${instrument.kind}`}>
      <div className={`fun-card-image fun-card-image--${instrument.image}`}><img src={asset(`assets/fun/${instrument.image}.jpg`)} alt={`${instrument.name} interface in the style of ${instrument.style.toLowerCase()}`} width="1200" height="800" loading="lazy" /></div>
      <div className="fun-card-copy"><div><h2>{instrument.name}</h2><p>{instrument.kind}</p></div><span className="fun-card-open">Open</span></div><p className="fun-card-style">{instrument.style}</p>
    </a>)}</div>
    <aside className="fun-notes" aria-label="Before you play"><p>Everything runs in your browser. The first Play may take a few seconds to prepare the demo sound.</p><p>TTY is a keyboard instrument; the other effects also accept your own audio files. In Cryo, play a sound before turning on Freeze.</p></aside>
  </div>;
}
