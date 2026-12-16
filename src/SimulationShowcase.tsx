import { useRef, useState } from 'react';
import { simulationSuites, type SimulationProject } from './content';

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

function InterfaceWindow({ project, family }: { project: SimulationProject; family: string }) {
  return <div className="simulation-glass-window">
    <div className="simulation-window-bar" aria-hidden="true"><span className="simulation-traffic-lights"><i /><i /><i /></span><span>{project.title}</span></div>
    <div className={`simulation-viewport simulation-viewport--${family}`}>
      <div className={`simulation-shot simulation-shot--${project.id}`}>
        <img src={asset(project.image)} alt={project.alt} width={family === 'mic' ? 2240 : 2760} height={family === 'mic' ? 1560 : 1700} />
        {family === 'horn' && <span className="simulation-cursor-repair" aria-hidden="true">{project.id === 'HornPhase' ? 'Flow magnitude' : project.id === 'HornDrive' ? 'Deep dome modes' : project.id === 'HornLimit' ? 'Thermal state' : ''}</span>}
      </div>
    </div>
  </div>;
}

export default function SimulationShowcase() {
  const [suiteIndex, setSuiteIndex] = useState(0);
  const [projectIndex, setProjectIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const suite = simulationSuites[suiteIndex];
  const project = suite.projects[projectIndex];

  return <section className="simulation-section" aria-labelledby="simulation-title">
    <div className="section-heading"><h2 id="simulation-title">Simulation</h2></div>
    <div className="simulation-suites" role="group" aria-label="Simulation suites">
      {simulationSuites.map((item, index) => <button type="button" key={item.id} aria-pressed={index === suiteIndex} onClick={() => { setSuiteIndex(index); setProjectIndex(0); }}><strong>{item.name}</strong><span>{item.label}</span><span className="suite-arrow" aria-hidden="true">↗</span></button>)}
    </div>
    <p className="suite-introduction">{suite.description}</p>
    <div className="simulation-workbench">
      <div className="simulation-product-list" role="group" aria-label={`${suite.name} products`}>
        {suite.projects.map((item, index) => <button type="button" key={item.id} aria-pressed={index === projectIndex} aria-controls="simulation-detail" onClick={() => setProjectIndex(index)}><img src={asset(item.icon)} alt="" width="44" height="44" loading="lazy" /><span><strong>{item.title}</strong><span>{item.tagline}</span></span><span className="product-arrow" aria-hidden="true">›</span></button>)}
      </div>
      <article className="simulation-detail" id="simulation-detail" aria-label={project.title}>
        <div className="simulation-media"><InterfaceWindow project={project} family={suite.id} /></div>
        <div className="simulation-detail-caption"><div><h3>{project.title}</h3><p>{project.description}</p></div><button type="button" className="simulation-expand" onClick={() => dialog.current?.showModal()}>View interface <span aria-hidden="true">↗</span></button></div>
      </article>
    </div>
    <dialog ref={dialog} className="simulation-dialog" aria-label={`${project.title} interface preview`} data-html2canvas-ignore="true" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="simulation-dialog-heading"><span>{project.title} · Interface preview</span><button type="button" aria-label="Close interface preview" onClick={() => dialog.current?.close()}>Close <span aria-hidden="true">×</span></button></div>
      <InterfaceWindow project={project} family={suite.id} />
    </dialog>
  </section>;
}
