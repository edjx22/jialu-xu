import { funInstruments } from './funContent';

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export function ForFunEntry() {
  return <section className="fun-entry-section" aria-labelledby="fun-entry-title">
    <a className="fun-entry" href="#/for-fun">
      <div className="fun-entry-copy"><h2 id="fun-entry-title">For Fun</h2><p>Synthesizers</p><span className="fun-entry-link">View all</span></div>
      <div className="fun-entry-preview"><img src={asset('assets/fun/tty.jpg')} alt="Amber terminal interface of TTY, an arpeggiator and sequencer" width="1200" height="800" loading="lazy" /></div>
    </a>
  </section>;
}

export default function ForFun() {
  return <div className="for-fun section-width">
    <header className="fun-heading"><a className="fun-back" href="#/projects">Back to Projects</a><h1>For Fun</h1><p className="fun-introduction">Synthesizers</p><p className="fun-invitation">Pick something that catches your eye.</p></header>
    <div className="fun-gallery">{funInstruments.map(instrument => <a className="fun-card" key={instrument.slug} href={asset(`for-fun/${instrument.slug}/index.html`)} aria-label={`Open ${instrument.name} — ${instrument.kind}`}>
      <div className={`fun-card-image fun-card-image--${instrument.image}`}><img src={asset(`assets/fun/${instrument.image}.jpg`)} alt={`${instrument.name} interface in the style of ${instrument.style.toLowerCase()}`} width="1200" height="800" loading="lazy" /></div>
      <div className="fun-card-copy"><div><h2>{instrument.name}</h2><p>{instrument.kind}</p></div><span className="fun-card-open">Open</span></div>
    </a>)}</div>
    <aside className="fun-notes" aria-label="Playback note"><p>The demo may take a few seconds to load.</p></aside>
  </div>;
}
