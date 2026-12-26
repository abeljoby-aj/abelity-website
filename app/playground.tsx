'use client';

import { useEffect, useRef, useState } from 'react';
import { concepts } from './concepts';
import { dm } from './identity';

export function Playground() {
  const [active, setActive] = useState(0);
  const [mobile, setMobile] = useState(false);
  const [details, setDetails] = useState(false);
  const options = useRef<(HTMLButtonElement | null)[]>([]);
  const concept = concepts[active];

  function select(index: number) {
    setActive(index);
    setDetails(false);
  }

  useEffect(() => {
    function readHash() {
      const index = concepts.findIndex(item => location.hash === `#tab-${item.id}`);
      if (index >= 0) {
        select(index);
        options.current[index]?.focus({ preventScroll: true });
      }
    }
    readHash();
    window.addEventListener('hashchange', readHash);
    return () => window.removeEventListener('hashchange', readHash);
  }, []);

  return <section className="playground section" id="playground" aria-labelledby="play-title">
    <div className="wrap">
      <p className="label"><span>✳</span> The business playground</p>
      <div className="section-heading">
        <h2 id="play-title">Try on a website.</h2>
        <p>Pick a business to see how its website might feel. These are original design concepts.</p>
      </div>
      <div className="play-controls">
        <div className="tabs" role="tablist" aria-label="Business type">
          {concepts.map((item, index) => <button key={item.id} ref={element => { options.current[index] = element; }}
            role="tab" id={`tab-${item.id}`} aria-selected={active === index} aria-controls="concept-preview" tabIndex={active === index ? 0 : -1}
            onClick={() => select(index)} onKeyDown={event => {
              const targets: Record<string, number> = { ArrowRight: (index + 1) % concepts.length, ArrowLeft: (index + concepts.length - 1) % concepts.length, Home: 0, End: concepts.length - 1 };
              const next = targets[event.key];
              if (next === undefined) return;
              event.preventDefault();
              select(next);
              options.current[next]?.focus();
            }}>{item.category}</button>)}
        </div>
        <div className="devices" role="group" aria-label="Preview width">
          <button type="button" aria-pressed={!mobile} onClick={() => setMobile(false)}>Desktop</button>
          <button type="button" aria-pressed={mobile} onClick={() => setMobile(true)}>Mobile</button>
        </div>
      </div>
      <div className="preview-stage" id="concept-preview" role="tabpanel" aria-labelledby={`tab-${concept.id}`}>
        <div className={`preview-frame ${mobile ? 'phone' : ''}`}>
          <div className="browser-bar"><i/><i/><i/><span>Abelity concept preview</span></div>
          <article key={concept.id} className={`concept concept-${concept.id}`}>
            <div className="concept-brand">{concept.name}</div>
            <div className="concept-copy">
              <h3>{concept.headline}</h3>
              <p>{concept.detail}</p>
              <button aria-expanded={details} aria-controls="concept-details" onClick={() => setDetails(!details)}>{concept.action} {details ? '−' : '+'}</button>
            </div>
            {concept.image ? <img src={concept.image} alt={concept.alt} width="600" height="600" loading="lazy"/> : <div className="ledger" aria-hidden="true"><b>Clear Desk</b><span>───── ✓</span><span>───── ✓</span><span>───── ✓</span></div>}
            <ul id="concept-details" hidden={!details}>{concept.items.map(item => <li key={item}>{item}</li>)}</ul>
          </article>
        </div>
      </div>
      <a className="line-link" href={dm}>Want something like this for your business? <span aria-hidden="true">↗</span></a>
    </div>
  </section>;
}
