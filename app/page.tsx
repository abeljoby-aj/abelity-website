import { process, projects, services } from './concepts';
import { dm, email, facebook, instagram, siteUrl } from './identity';
import { Playground } from './playground';
import { Motion } from './motion';

function Contact({ children }: { children: React.ReactNode }) {
  return <a className="cta" href={dm}>{children}<span aria-hidden="true">↗</span></a>;
}

function Mark() {
  return <a className="wordmark" href="#top" aria-label="Abelity home"><img src="/mark.webp" width="38" height="38" alt="" />Abelity<span>.</span></a>;
}

export default function Home() {
  const schema = { '@context': 'https://schema.org', '@type': 'Organization', name: 'Abelity', email, founder: { '@type': 'Person', name: 'Abel' }, sameAs: [instagram, facebook], ...(siteUrl ? { url: siteUrl, logo: siteUrl + '/icon.png' } : {}) };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <a href="#main" className="skip">Skip to content</a>
    <header id="top" className="wrap header">
      <Mark />
      <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#services">Services</a><a href="#about">About</a><a className="nav-cta" href={dm}>Let’s talk ↗</a></nav>
    </header>
    <main id="main">
      <section className="wrap hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="label"><span>✳</span> Independent web studio</p>
          <h1 id="hero-title">Good at<br className="hero-break"/> your job?<br/><em>Let’s put that<br/> online.</em></h1>
          <p className="intro">I’m Abel. I build websites for small businesses that deserve to be found.</p>
          <Contact>Tell me about your business</Contact>
        </div>
        <div className="hero-visual">
          <picture>
            <source media="(max-width: 640px)" srcSet="/street-640.webp" />
            <img src="/street.webp" alt="Illustrated café, bakery and clothes shop under a smiling browser window" width="1120" height="1120" fetchPriority="high"/>
          </picture>
          <a href="#transformation" className="street-note" aria-label="Follow the street to the website transformation">Follow the street <span aria-hidden="true">↓</span></a>
        </div>
      </section>
      <div className="street-strip"><div className="wrap"><span>From Main Street</span><span aria-hidden="true">✳</span><span>to the internet</span></div></div>
      <section className="section problem" aria-labelledby="problem-title">
        <div className="wrap split">
          <div><h2 id="problem-title">Great at what you do.<br/><em>Hard to find online?</em></h2>
          <p>Someone’s looking for a business like yours. Can they find your hours, see what you do and get in touch without piecing it together from three different places?</p></div>
          <div className="search-art" aria-hidden="true">
            <div className="search-window"><div className="browser-bar"><i/><i/><i/></div><div className="search-input">⌕ &nbsp; that little café near me</div><div className="search-result"><strong>Opening hours?</strong><span></span><span></span></div></div>
            <div className="search-sticky">Open today?<b>?</b></div>
          </div>
        </div>
      </section>
      <section id="transformation" className="section transformation" aria-labelledby="transform-title">
        <div className="wrap">
          <h2 id="transform-title">Same business.<br/><em>A whole new window.</em></h2>
          <p>Give people a place to find your story, see what’s on offer and know how to reach you.</p>
          <div className="morph-stage">
            <div className="morph-shop"><img src="/street-640.webp" width="640" height="640" loading="lazy" alt="An illustrated row of local shops" /></div>
            <div className="morph-web"><div className="browser-bar"><i/><i/><i/><span>Little Hours Café</span></div><div className="morph-content"><div><span>Little Hours Café</span><strong>Stay for another cup.</strong><span>Menu · Find us</span></div><img src="/cafe.webp" width="600" height="600" loading="lazy" alt="Coffee at Little Hours Café"/></div></div>
            <div className="morph-phone" aria-hidden="true"><span>Little Hours</span><img src="/cafe.webp" width="600" height="600" loading="lazy" alt=""/><b>Menu</b></div>
          </div>
        </div>
      </section>
      <Playground />
      <section className="section services" id="services" aria-labelledby="services-title">
        <div className="wrap split">
          <div><p className="label"><span>✳</span> What I make</p><h2 id="services-title">Built around<br/><em>your business.</em></h2></div>
          <div className="service-list">{services.map(([name, description, symbol]) => <details key={name}>
            <summary><span className="service-symbol" aria-hidden="true">{symbol}</span>{name}<span className="plus" aria-hidden="true">+</span></summary><p>{description}</p>
          </details>)}</div>
        </div>
      </section>
      <section className="section work" id="work" aria-labelledby="work-title">
        <div className="wrap">
          <p className="label"><span>✳</span> Concept projects</p><h2 id="work-title">Selected work.</h2>
          <div className="work-spread">{projects.map(({ concept, image, note, direction }) => <figure key={concept.id} className={`work-${concept.id}`}>
            <div className="work-art"><div className="work-window"><div className="browser-bar"><i/><i/><i/></div><img src={image} alt={concept.alt} width="800" height="530" loading="lazy"/><strong>{concept.name}</strong></div></div>
            <figcaption><h3>{concept.name}</h3><p>{note}</p><details className="work-detail"><summary>Design notes</summary><p>{direction}</p><a href={`#tab-${concept.id}`}>Try the concept ↗</a></details></figcaption>
          </figure>)}</div>
          <Contact>Let’s talk about your website</Contact>
        </div>
      </section>
      <section className="section process" aria-labelledby="process-title">
        <div className="wrap split"><div><h2 id="process-title">From hello<br/> <em>to online.</em></h2><p>It starts with a message.</p></div>
          <ol>{process.map(([title, description, symbol]) => <li key={title}><span className="process-icon" aria-hidden="true">{symbol}</span><div><h3>{title}</h3><p>{description}</p></div></li>)}</ol>
        </div>
      </section>
      <section className="section about" id="about" aria-labelledby="about-title">
        <div className="wrap split"><div className="founder-art" aria-hidden="true"><span className="founder-asterisk">✳</span><span>Abel<span>.</span></span><small>DESIGN &amp; DEVELOPMENT</small></div>
          <div><h2 id="about-title">Hey, I’m Abel.</h2><p>I’m the person behind Abelity. I build websites for small businesses that want to look as good online as they do in real life.</p><p>Thoughtful design, solid development, and a website that actually feels like your business.</p></div>
        </div>
      </section>
      <section className="section closing" aria-labelledby="closing-title">
        <div className="wrap split">
          <div><h2 id="closing-title">Your business.<br/><em>A whole new window.</em></h2><p>Tell me what you do. I’ll show you how it could look online.</p><Contact>DM me on Instagram</Contact><a className="profile" href={instagram}>Visit @abelityhq on Instagram ↗</a></div>
          <div className="mascot" aria-hidden="true"><div className="browser-bar"><i/><i/><i/></div><div className="mascot-face"><span className="eye"/><span className="eye"/><span className="smile"/></div><span className="mascot-star">✳</span></div>
        </div>
      </section>
    </main>
    <footer className="footer"><div className="wrap"><Mark/><div className="footer-links"><a href={instagram}>Instagram ↗</a><a href={facebook}>Facebook ↗</a><a href={`mailto:${email}`}>Email ↗</a></div><small>© {new Date().getFullYear()} Abelity</small></div></footer>
    <Motion />
  </>;
}
