import { events, faqs, footerLinks, navLinks, posts, principles, steps } from "./content";

function Logo() {
  return (
    <a className="logo" href="#top">
      <span className="logo-mark" aria-hidden="true">
        <i style={{ background: "var(--yellow)" }} />
        <i style={{ background: "var(--blue)" }} />
        <i style={{ background: "var(--blue)" }} />
        <i style={{ background: "var(--ink)" }} />
      </span>
      <span>Volition Labs</span>
    </a>
  );
}

function Header() {
  return (
    <header>
      <div className="wrap header-inner">
        <Logo />
        <nav className="nav">
          {navLinks.map((l) => (
            <a key={l.href} className="nl" href={l.href}>{l.label}</a>
          ))}
          <a className="btn btn-blue btn-sm" href="#join">Join the community</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <span className="mono eyebrow blue">Volition Labs / R&amp;D for intentional living</span>
          <h1>
            The internet was supposed to feel <span className="hl">hopeful</span>. Let&apos;s build that one.
          </h1>
          <p className="lead">
            Volition Labs makes focused communities and honest software for developers, professionals and students who want more intention in their work and more people in their corner.
          </p>
          <div className="actions">
            <a className="btn btn-ink" href="#events">Register for the next event</a>
            <a className="tl" href="#join">Join the community</a>
          </div>
        </div>
        <div className="hero-term">
          <div className="term">
            <div className="term-bar" aria-hidden="true">
              <span /><span /><span />
              <em className="mono">deep-work.session</em>
            </div>
            <div className="term-body mono">
              <div style={{ color: "#7CF0B0" }}>$ commitspace join --room deep-work</div>
              <div>&gt; goal: ship the onboarding flow</div>
              <div style={{ color: "var(--yellow)" }}>&gt; 5 builders here. 42:10 left.</div>
              <div>&gt; heads down<span className="cur" /></div>
            </div>
          </div>
          <span className="mono note">Sketch of a commitspace session, not a real screenshot.</span>
        </div>
      </div>
    </section>
  );
}

function Mission() {
  return (
    <section id="mission" className="section">
      <div className="wrap stack-48">
        <div className="stack-20 maxw-720">
          <span className="mono eyebrow">01 / Mission</span>
          <h2>Help people live more intentionally, together.</h2>
          <p className="body-lg">
            We build tools that foster focused communities, support personal growth and make purposeful collaboration easier, online and off. Accountability and connection are the product. Everything else is plumbing.
          </p>
        </div>
        <div className="row-wrap gap-32">
          {principles.map((p) => (
            <div key={p.n} className="principle">
              <span className="mono eyebrow blue">{p.n}</span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Commitspace() {
  return (
    <section id="commitspace" className="section dark">
      <div className="wrap row-wrap gap-56 start">
        <div className="cs-copy">
          <span className="mono eyebrow yellow">02 / Now building</span>
          <h2>commitspace</h2>
          <p className="body-lg muted">
            A social productivity app for group body doubling. Join a virtual coworking session, say what you are working on, and get it done alongside other people doing the same.
          </p>
          <p className="body-lg muted">
            Built for remote workers who are tired of working alone and want momentum without meetings.
          </p>
          <div className="pt-8">
            <a className="btn btn-yellow" href="#join">Follow commitspace</a>
          </div>
        </div>
        <ol className="steps">
          {steps.map((s) => (
            <li key={s.n}>
              <span className="mono yellow">{s.n}</span>
              <div>
                <div className="step-title">{s.title}</div>
                <div className="muted">{s.body}</div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Events() {
  return (
    <section id="events" className="section">
      <div className="wrap stack-48">
        <div className="section-head">
          <div className="stack-20 maxw-700">
            <span className="mono eyebrow">03 / Events</span>
            <h2>Show up. Build something. Meet people doing the same.</h2>
          </div>
          <span className="mono eyebrow">Sample events: swap in your dates and links</span>
        </div>
        <div className="row-wrap gap-20">
          {events.map((e) => (
            <a key={e.title} className="card" href="#">
              <span className="chip mono">[DATE] / [TIME] / Online</span>
              <h3>{e.title}</h3>
              <p>{e.body}</p>
              <span className="rsvp">RSVP &rarr;</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Writing() {
  return (
    <section id="writing" className="section">
      <div className="wrap stack-48">
        <div className="section-head">
          <div className="stack-20">
            <span className="mono eyebrow">04 / Writing</span>
            <h2>Notes from the lab</h2>
          </div>
          <span className="mono eyebrow">Sample posts: replace with yours</span>
        </div>
        <div className="posts">
          {posts.map((p) => (
            <a key={p.n} className="post" href="#">
              <span className="mono post-n">{p.n}</span>
              <span className="post-title">{p.title}</span>
              <span className="mono blue small">{p.tag}</span>
              <span className="mono grey small">[DATE]</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Join() {
  return (
    <section id="join" className="section">
      <div className="wrap row-wrap gap-20">
        <div className="cta cta-blue">
          <h2>Join the community</h2>
          <p>A group of builders and curious people who want a better tech ecosystem. Share work, find collaborators, get early access to what we make.</p>
          <div className="pt-12"><a className="btn btn-white" href="#">Get your invite</a></div>
        </div>
        <div className="cta cta-white">
          <h2>Build this with us</h2>
          <p>We are looking for engineers, designers and community builders who care about the craft and the people using it. No open role that fits? Tell us anyway.</p>
          <div className="pt-12"><a className="btn btn-ink" href="#">See how to join the team</a></div>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="section">
      <div className="wrap narrow stack-48">
        <h2>Questions</h2>
        <div className="faq">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}<span aria-hidden="true" className="mono" /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="wrap footer-inner">
        <div className="stack-6">
          <span className="footer-name">Volition Labs</span>
          <span className="mono small grey">Built by people who still believe in the web.</span>
        </div>
        <nav className="nav">
          {footerLinks.map((l) => (
            <a key={l} className="nl" href="#">{l}</a>
          ))}
        </nav>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Mission />
        <Commitspace />
        <Events />
        <Writing />
        <Join />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
