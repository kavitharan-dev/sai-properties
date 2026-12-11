export default function Hero() {
  return (
    <section className="journey" id="home" aria-labelledby="hero-h">
      <div className="journey__stage">
        <div className="scene is-on" data-level="0" data-name="Street Level">
          <video className="scene__vid" id="heroVid" autoPlay muted loop playsInline preload="auto" poster="assets/img/u1.webp" aria-label="Tour of an Azizi waterfront residence: exterior, living room, bedroom, bathroom and kitchen">
            <source src="assets/video/hero.mp4" type="video/mp4" />
          </video>
        </div>
        {" "}
        <div className="scene" data-level="24" data-name="The Waterfront">
          <img src="assets/img/hero-waterfront.webp" alt="Curved white residential towers beside a turquoise lagoon and beach at golden hour, Dubai skyline behind" decoding="async" width="1672" height="941" />
          {" "}
          <span className="hot" style={{ "--x": "46%", "--y": "58%" }}>
            <i />
            Crystal lagoon
          </span>
          {" "}
          <span className="hot" style={{ "--x": "70%", "--y": "30%" }}>
            <i />
            Waterfront boulevard
          </span>
        </div>
        {" "}
        <div className="scene scene--time" data-level="48" data-name="The Residence">
          <img src="assets/img/hero-residence.webp" alt="Penthouse living room with gold ring chandeliers and a view of the Dubai skyline at dusk" decoding="async" width="1672" height="941" />
          {" "}
          <span className="hot" style={{ "--x": "28%", "--y": "44%" }}>
            <i />
            Open-plan living
          </span>
          {" "}
          <span className="hot" style={{ "--x": "72%", "--y": "36%" }}>
            <i />
            Floor-to-ceiling light
          </span>
          {" "}
          <div className="timebar" aria-hidden="true">
            <span>16:00</span>
            <div className="timebar__track">
              <b id="timeKnob" />
            </div>
            <span>20:30</span>
            <em id="timeLabel">16:00</em>
          </div>
        </div>
        {" "}
        <div className="scene" data-level="96" data-name="Private Villas">
          <img src="assets/img/hero-villas.webp" alt="Modern two-storey villa with glass walls and an infinity pool at blue hour" decoding="async" width="1672" height="941" />
          {" "}
          <span className="hot" style={{ "--x": "52%", "--y": "70%" }}>
            <i />
            Private pool
          </span>
          {" "}
          <span className="hot" style={{ "--x": "30%", "--y": "30%" }}>
            <i />
            Rooftop terrace
          </span>
        </div>
        {" "}
        <div className="scene" data-level="131" data-name="Sky Level">
          <img src="assets/img/hero-sky.webp" alt="Sheikh Zayed Road towers and light trails at night" decoding="async" width="1672" height="941" />
        </div>
        {" "}
        <div className="journey__shade" />
        {" "}
        <canvas className="dust" id="dust" aria-hidden="true" />
        {" "}
        <div className="jtext is-on" data-step="0">
          <p className="eyebrow">SAI Properties FZ-LLC · Dubai, UAE</p>
          {" "}
          <h1 id="hero-h" className="h-hero">
            <span className="line">
              <span>Your gateway</span>
            </span>
            <span className="line">
              <span>to luxury living</span>
            </span>
            <span className="line">
              <span>
                <em className="gold-text">in Dubai.</em>
              </span>
            </span>
          </h1>
          {" "}
          <p className="lead">Residential and commercial property across the UAE, from off-plan Azizi launches to ready homes on Palm Jumeirah. Apartments from AED 538,000.</p>
          {" "}
          <div className="btn-row">
            <a className="btn btn--gold magnetic" href="#projects">
              {"Explore projects "}
              <svg>
                <use href="#i-arrow" />
              </svg>
            </a>
            {" "}
            <a className="btn btn--ghost magnetic" href="https://wa.me/971567986455" target="_blank" rel="noopener">
              <svg>
                <use href="#i-wa" />
              </svg>
              {" Chat on WhatsApp"}
            </a>
          </div>
        </div>
        {" "}
        <div className="jtext" data-step="1">
          <p className="eyebrow">Level 24 · Dubai South & Meydan</p>
          <h2 className="h-scene">
            Innovating connectivity
            <br />
            <em className="gold-text">across global markets.</em>
          </h2>
        </div>
        {" "}
        <div className="jtext" data-step="2">
          <p className="eyebrow">Level 48 · Residences</p>
          <h2 className="h-scene">
            Homes made for
            <br />
            <em className="gold-text">everyday luxury.</em>
          </h2>
        </div>
        {" "}
        <div className="jtext" data-step="3">
          <p className="eyebrow">Level 96 · Villas & townhouses</p>
          <h2 className="h-scene">
            Trusted property experts
            <br />
            <em className="gold-text">since day one.</em>
          </h2>
        </div>
        {" "}
        <div className="jtext" data-step="4">
          <p className="eyebrow">Sky Level · Sheikh Zayed Road</p>
          <h2 className="h-scene">
            Invest smart.
            <br />
            <em className="gold-text">Live better.</em>
          </h2>
          <a className="btn btn--gold magnetic" href="#contact">
            {"Book a viewing "}
            <svg>
              <use href="#i-arrow" />
            </svg>
          </a>
        </div>
        {" "}
        <div className="rail" aria-hidden="true">
          <span className="rail__top">131</span>
          {" "}
          <div className="rail__line">
            <b id="railFill" />
            <i id="railDot" />
          </div>
          {" "}
          <span className="rail__bot">G</span>
        </div>
        {" "}
        <div className="level" aria-hidden="true">
          <small id="levelName">Street Level</small>
          <span>
            {"Level "}
            <b id="levelNum">00</b>
          </span>
        </div>
        {" "}
        <div className="scroll-cue" aria-hidden="true">
          <span />
          Scroll to ascend
        </div>
      </div>
    </section>
  );
}
