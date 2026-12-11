export default function SiteHeader() {
  return (
    <header className="mast" id="nav">
      <a className="skip" href="#about">Skip to content</a>
      {" "}
      <div className="topbar">
        <div className="wrap topbar__in">
          <a href="https://maps.google.com/?q=AlArif+Shipping+Building+Port+Saeed+Deira+Dubai+UAE" target="_blank" rel="noopener">
            <svg>
              <use href="#i-pin" />
            </svg>
            AlArif Shipping Building, Port Saeed, Deira, Dubai
          </a>
          {" "}
          <div className="topbar__r">
            <a href="tel:+971567986455">
              <svg>
                <use href="#i-phone" />
              </svg>
              +971 56 798 6455
            </a>
            {" "}
            <a href="mailto:saipropertiesfzllc@gmail.com">
              <svg>
                <use href="#i-mail" />
              </svg>
              saipropertiesfzllc@gmail.com
            </a>
            {" "}
            <a className="topbar__wa" href="https://wa.me/971567986455" target="_blank" rel="noopener">
              <svg>
                <use href="#i-wa" />
              </svg>
              WhatsApp
            </a>
          </div>
        </div>
      </div>
      {" "}
      <div className="nav">
        <div className="wrap nav__in">
          <a className="nav__logo" href="#home" aria-label="SAI Properties home">
            <svg viewBox="0 0 64 64" aria-hidden="true">
              <use href="#mark" />
            </svg>
            {" "}
            <span>
              <b>SAI PROPERTIES</b>
              <small>FZ-LLC · Dubai</small>
            </span>
          </a>
          {" "}
          <nav className="nav__links" aria-label="Main">
            <a href="#home">
              <svg className="ni" aria-hidden="true">
                <use href="#i-home" />
              </svg>
              Home
            </a>
            <a href="#about">
              <svg className="ni" aria-hidden="true">
                <use href="#i-user" />
              </svg>
              About
            </a>
            <a href="#services">
              <svg className="ni" aria-hidden="true">
                <use href="#i-key" />
              </svg>
              Services
            </a>
            {" "}
            <div className="nav__has">
              <a href="#projects">
                <svg className="ni" aria-hidden="true">
                  <use href="#i-office" />
                </svg>
                {"Projects "}
                <svg className="chev" viewBox="0 0 12 12">
                  <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </a>
              {" "}
              <div className="mega">
                <div className="wrap mega__in">
                  <div className="mega__side">
                    <p className="mega__h">Azizi Developments</p>
                    {" "}
                    <p className="muted">Eight projects across Dubai and Sharjah, from AED 538,000.</p>
                    {" "}
                    <a className="link" href="#projects">See all projects</a>
                    {" "}
                    <a className="link" href="#florence">Azizi Florence details</a>
                    {" "}
                    <a className="link" href="#updates">Construction progress</a>
                  </div>
                  {" "}
                  <a className="mcard" href="#florence">
                    <img src="assets/img/florence-park.webp" alt="" loading="lazy" />
                    <b>Azizi Florence</b>
                    <span>Sharjah · From AED 2.12M</span>
                  </a>
                  {" "}
                  <a className="mcard" href="#projects">
                    <img src="assets/img/u2.webp" alt="" loading="lazy" />
                    <b>Burj Azizi</b>
                    <span>Sheikh Zayed Road · From AED 7.5M</span>
                  </a>
                  {" "}
                  <a className="mcard" href="#projects">
                    <img src="assets/img/p-venice.webp" alt="" loading="lazy" />
                    <b>Azizi Venice</b>
                    <span>Dubai South · From AED 600K</span>
                  </a>
                  {" "}
                  <a className="mcard" href="#projects">
                    <img src="assets/img/p-mina.webp" alt="" loading="lazy" />
                    <b>Azizi Mina</b>
                    <span>Palm Jumeirah · Ready to move</span>
                  </a>
                </div>
              </div>
            </div>
            {" "}
            <a href="#updates">
              <svg className="ni" aria-hidden="true">
                <use href="#i-chart" />
              </svg>
              Updates
            </a>
            <a href="#contact">
              <svg className="ni" aria-hidden="true">
                <use href="#i-phone" />
              </svg>
              Contact
            </a>
          </nav>
          {" "}
          <div className="nav__actions">
            <a className="btn btn--gold magnetic nav__cta" href="#contact">
              <svg className="ni" aria-hidden="true">
                <use href="#i-cal" />
              </svg>
              Book a viewing
            </a>
            {" "}
            <button className="nav__toggle" id="navToggle" aria-expanded="false" aria-label="Open menu">
              <span />
              <span />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
