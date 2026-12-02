const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h13M13 6l6 6-6 6" />
  </svg>
);

const SunMark = () => (
  <svg className="sun-mark" viewBox="0 0 80 80" aria-hidden="true">
    <circle cx="40" cy="40" r="15" />
    <path d="M40 4v16M40 60v16M4 40h16M60 40h16M14.5 14.5l11 11M54.5 54.5l11 11M65.5 14.5l-11 11M25.5 54.5l-11 11" />
  </svg>
);

const TileIcon = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <path d="M10 13h44v38H10zM10 26h44M10 39h44M25 13l-5 38M43 13l-5 38" />
  </svg>
);

const ShieldIcon = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <path d="M32 7 53 15v15c0 13-8.5 22-21 27C19.5 52 11 43 11 30V15l21-8Z" />
    <path d="m22 31 7 7 14-16" />
  </svg>
);

const HomeIcon = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <path d="m7 31 25-20 25 20M13 27v27h38V27M25 54V39h14v15" />
  </svg>
);

export default function App() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="NoraGrid home">
          NORA<span>GRID</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#system">The system</a>
          <a href="#performance">Performance</a>
          <a href="#process">Process</a>
        </nav>
        <a className="header-cta" href="#contact">
          Plan your roof <Arrow />
        </a>
      </header>

      <section className="hero" id="top">
        <img
          className="hero-image"
          src={`${import.meta.env.BASE_URL}images/noragrid-home.png`}
          alt="Contemporary home with an integrated dark solar roof at dusk"
        />
        <div className="hero-shade" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-content">
          <p className="eyebrow">Solar architecture / reimagined</p>
          <h1>
            Powering modern
            <br />
            architecture <em>without</em>
            <br />
            compromise.
          </h1>
          <div className="hero-bottom">
            <p>
              A complete solar roofing system designed to disappear into your architecture, and quietly power the life within.
            </p>
            <a className="button button-light" href="#system">
              Explore the system <Arrow />
            </a>
          </div>
        </div>
        <div className="hero-index">01 / Architecture</div>
        <a className="scroll-cue" href="#intro">
          Scroll to discover <span>↓</span>
        </a>
      </section>

      <section className="intro" id="intro">
        <div className="section-label">
          <span>02</span>
          <p>Our philosophy</p>
        </div>
        <div className="intro-copy">
          <p className="eyebrow brass">Clean energy, considered</p>
          <h2>
            Your roof should be an integral part of the design. <em>Not an afterthought.</em>
          </h2>
          <div className="intro-detail">
            <p>
              NoraGrid replaces conventional roofing with precision-engineered solar tiles. No
              visible rails. No bulky panels. Just one continuous, architectural surface.
            </p>
            <a className="text-link" href="#process">
              Our approach <Arrow />
            </a>
          </div>
        </div>
        <SunMark />
      </section>

      <section className="system" id="system">
        <div className="system-copy">
          <div className="section-label light">
            <span>03</span>
            <p>The NoraGrid system</p>
          </div>
          <div className="system-statement">
            <p className="eyebrow brass">Form meets function</p>
            <h2>The solar roof, resolved.</h2>
            <p>
              Every component is designed as one intelligent system. From the low-profile glass tile
              to the energy management working behind the scenes.
            </p>
            <a className="button button-gold" href="#contact">
              Configure your system <Arrow />
            </a>
          </div>
        </div>
        <div className="roof-diagram" aria-label="Diagram of NoraGrid solar roof tiles">
          <div className="diagram-sun" />
          <div className="roof-plane">
            {Array.from({ length: 28 }).map((_, index) => (
              <span key={index} />
            ))}
          </div>
          <div className="diagram-note note-one">
            <b>01</b>
            <span>Monocrystalline cell</span>
          </div>
          <div className="diagram-note note-two">
            <b>02</b>
            <span>Tempered glass skin</span>
          </div>
          <div className="diagram-note note-three">
            <b>03</b>
            <span>Weatherproof underlay</span>
          </div>
        </div>
      </section>

      <section className="performance" id="performance">
        <div className="performance-head">
          <div className="section-label">
            <span>04</span>
            <p>Performance</p>
          </div>
          <h2>
            Beautiful by design.
            <br />
            Powerful by nature.
          </h2>
          <p>
            Engineered for the realities of modern living and tested for decades of dependable
            performance.
          </p>
        </div>
        <div className="metrics">
          <article>
            <TileIcon />
            <div className="metric-value">
              22.8<span>%</span>
            </div>
            <h3>High-efficiency energy</h3>
            <p>Industry-leading cell technology captures more energy in less roof area.</p>
          </article>
          <article>
            <ShieldIcon />
            <div className="metric-value">
              25<span>yr</span>
            </div>
            <h3>Built for longevity</h3>
            <p>Tempered glass and a weatherproof system designed to stand up to the elements.</p>
          </article>
          <article>
            <HomeIcon />
            <div className="metric-value">
              100<span>%</span>
            </div>
            <h3>Architectural autonomy</h3>
            <p>Flexible layouts and refined finishes for homes that do not follow a template.</p>
          </article>
        </div>
      </section>

      <section className="process" id="process">
        <div className="process-image" role="img" aria-label="Warm modern home interior at dusk" />
        <div className="process-content">
          <div className="section-label light">
            <span>05</span>
            <p>From plan to power</p>
          </div>
          <p className="eyebrow brass">One system / one team</p>
          <h2>A considered process, from first line to final tile.</h2>
          <ol>
            <li>
              <span>01</span>
              <div>
                <b>Design consultation</b>
                <p>We study your architecture, site, and energy needs.</p>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <b>System engineering</b>
                <p>Our team develops a tailored roof and performance plan.</p>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <b>Precision installation</b>
                <p>Certified specialists bring every detail together on site.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-rings" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <p className="eyebrow">A new standard, overhead</p>
        <h2>Build with the sun.</h2>
        <p className="contact-copy">
          Tell us about your project. We’ll help you understand what NoraGrid can make possible.
        </p>
        <a className="button button-dark" href="mailto:studio@noragrid.com">
          Start a conversation <Arrow />
        </a>
      </section>

      <footer>
        <a className="wordmark footer-mark" href="#top">
          NORA<span>GRID</span>
        </a>
        <p>Solar architecture for considered living.</p>
        <div>
          <a href="#system">System</a>
          <a href="#performance">Performance</a>
          <a href="#contact">Contact</a>
        </div>
        <small>© 2026 NoraGrid. Designed for tomorrow.</small>
      </footer>
    </main>
  );
}
