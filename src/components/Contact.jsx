export default function Contact() {
  return (
    <section className="contact sec" id="contact" aria-labelledby="ct-h">
      <svg className="ribbon ribbon--flip" viewBox="0 0 1440 600" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <g className="ribbon__a">
          <path d="M0,430C240,360 420,300 640,340C860,380 1020,250 1440,170L1440,330C1200,320 1040,460 820,480C580,500 360,420 0,520Z" fill="url(#rbA)" opacity=".5" />
          <path d="M0,480C260,430 480,380 700,410C920,440 1120,330 1440,290L1440,360C1160,380 960,500 720,500C480,500 280,470 0,540Z" fill="url(#rbB)" />
        </g>
        <g className="ribbon__b">
          <path d="M0,430C240,360 420,300 640,340C860,380 1020,250 1440,170" fill="none" stroke="#2f8bff" strokeWidth="10" opacity=".5" filter="url(#rbGlow)" />
          <path d="M0,430C240,360 420,300 640,340C860,380 1020,250 1440,170" fill="none" stroke="url(#rbL)" strokeWidth="1.4" />
          <path d="M0,525C300,475 560,425 820,452C1060,478 1240,402 1440,362" fill="none" stroke="#c9a46a" strokeWidth="8" opacity=".35" filter="url(#rbGlow)" />
          <path d="M0,525C300,475 560,425 820,452C1060,478 1240,402 1440,362" fill="none" stroke="url(#rbG)" strokeWidth="1.6" />
        </g>
      </svg>
      {" "}
      <svg className="cv cv--tab" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 90V64Q0 30 40 30H560Q600 30 620 10Q630 0 660 0H780Q810 0 820 10Q840 30 880 30H1400Q1440 30 1440 64V90Z" />
      </svg>
      {" "}
      <div className="wrap">
        <div className="head-split">
          <div>
            <p className="kicker reveal">Contact SAI Properties</p>
            <h2 id="ct-h" className="h-big split-words">
              {"Let's find your "}
              <em>next property.</em>
            </h2>
          </div>
          {" "}
          <p className="muted reveal">Ready to find your next property? Our team is here to help. Reach out and we'll get back to you within 24 hours.</p>
        </div>
        {" "}
        <div className="ct__grid">
          <div className="ct__card">
            <div className="vcard" id="vcard" tabIndex="0" role="button" aria-label="Visiting card of K. Vaikunthan, press to flip">
              <div className="vcard__inner">
                <div className="vcard__face vcard__front">
                  <div className="vcard__shine" />
                  {" "}
                  <svg className="vcard__mark" viewBox="0 0 64 64">
                    <use href="#mark" />
                  </svg>
                  {" "}
                  <p className="vcard__brand">
                    SAI PROPERTIES
                    <small>FZ-LLC</small>
                  </p>
                  {" "}
                  <p className="vcard__line">Premium Real Estate · Dubai, UAE</p>
                  {" "}
                  <span className="vcard__hint">Tap to flip</span>
                </div>
                {" "}
                <div className="vcard__face vcard__back">
                  <div className="vcard__shine" />
                  {" "}
                  <div className="vcard__who">
                    <img src="assets/img/vaikunthan.webp" alt="" width="72" height="72" />
                    {" "}
                    <div>
                      <p className="vcard__name">K. Vaikunthan</p>
                      <p className="vcard__role">Coordinator Director</p>
                    </div>
                  </div>
                  {" "}
                  <ul className="vcard__info">
                    <li>
                      <svg>
                        <use href="#i-phone" />
                      </svg>
                      +971 56 798 6455
                    </li>
                    {" "}
                    <li>
                      <svg>
                        <use href="#i-mail" />
                      </svg>
                      saipropertiesfzllc@gmail.com
                    </li>
                    {" "}
                    <li>
                      <svg>
                        <use href="#i-pin" />
                      </svg>
                      AlArif Shipping Building, 1st Floor, Office 117, Port Saeed, Deira, Dubai
                    </li>
                    {" "}
                    <li>
                      <a className="vcard__pf" href="https://www.vaikunthan.com/" target="_blank" rel="noopener">
                        <svg>
                          <use href="#i-globe" />
                        </svg>
                        vaikunthan.com · Portfolio
                      </a>
                    </li>
                  </ul>
                  {" "}
                  <svg className="vcard__mark vcard__mark--sm" viewBox="0 0 64 64">
                    <use href="#mark" />
                  </svg>
                </div>
              </div>
            </div>
            {" "}
            <ul className="ct__trust">
              <li>
                <i className="dot" />
                <span>
                  <b>Replies within 24 hours</b>
                  WhatsApp, phone or email
                </span>
              </li>
              {" "}
              <li>
                <svg>
                  <use href="#i-shield" />
                </svg>
                <span>
                  <b>Authorised Azizi agent</b>
                  Official launches and resale
                </span>
              </li>
              {" "}
              <li>
                <svg>
                  <use href="#i-pin" />
                </svg>
                <span>
                  <b>Office in Port Saeed, Deira</b>
                  Visits by appointment
                </span>
              </li>
            </ul>
            {" "}
            <div className="ct__actions">
              <a className="act act--wa" href="https://wa.me/971567986455" target="_blank" rel="noopener">
                <svg>
                  <use href="#i-wa" />
                </svg>
                WhatsApp
              </a>
              {" "}
              <a className="act" href="tel:+971567986455">
                <svg>
                  <use href="#i-phone" />
                </svg>
                Call
              </a>
              {" "}
              <a className="act" href="mailto:saipropertiesfzllc@gmail.com">
                <svg>
                  <use href="#i-mail" />
                </svg>
                Email
              </a>
              {" "}
              <a className="act" href="https://www.vaikunthan.com/" target="_blank" rel="noopener">
                <svg>
                  <use href="#i-globe" />
                </svg>
                Portfolio
              </a>
              {" "}
              <a className="act" href="#" id="saveContact">
                <svg>
                  <use href="#i-user" />
                </svg>
                Save contact
              </a>
            </div>
          </div>
          {" "}
          <form className="form" id="ctForm" noValidate>
            <h3>Send us a message</h3>
            {" "}
            <p className="muted">We'll respond within 24 hours. Your message opens in WhatsApp, ready to send.</p>
            {" "}
            <div className="f2">
              <div className="field">
                <input id="f-name" name="name" type="text" autoComplete="name" placeholder=" " required />
                <label htmlFor="f-name">Full name *</label>
                <p className="err" hidden>Please write your full name.</p>
              </div>
              {" "}
              <div className="field">
                <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" placeholder=" " required />
                <label htmlFor="f-email">Email address *</label>
                <p className="err" hidden>Please write an email address with an @.</p>
              </div>
            </div>
            {" "}
            <div className="f2">
              <div className="field">
                <input id="f-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder=" " />
                <label htmlFor="f-phone">Phone number</label>
              </div>
              {" "}
              <div className="field field--sel">
                <select id="f-int" name="interest">
                  <option value="">Select option</option>
                  <option>Buying a Property</option>
                  <option>Selling a Property</option>
                  <option>Renting</option>
                  <option>Investment Property</option>
                  <option>Commercial Space</option>
                  <option>Other</option>
                </select>
                <label htmlFor="f-int">I'm interested in</label>
              </div>
            </div>
            {" "}
            <div className="field">
              <textarea id="f-msg" name="message" rows="4" placeholder=" " required />
              <label htmlFor="f-msg">Message *</label>
              <p className="err" hidden>Tell us a little about your requirements.</p>
            </div>
            {" "}
            <div className="btn-row">
              <button className="btn btn--gold magnetic" type="submit">
                <svg>
                  <use href="#i-wa" />
                </svg>
                {" Send on WhatsApp"}
              </button>
              {" "}
              <button className="btn btn--ghost" type="button" id="sendMail">
                <svg>
                  <use href="#i-mail" />
                </svg>
                {" Send by email"}
              </button>
            </div>
            {" "}
            <p className="form__status" role="status" id="fStatus" />
          </form>
        </div>
        {" "}
        <div className="map">
          <iframe title="SAI Properties office location, Port Saeed, Deira" data-src="https://www.google.com/maps?q=AlArif+Shipping+Building+Port+Saeed+Deira+Dubai+UAE&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          {" "}
          <div className="map__card">
            <p className="kicker">Our office</p>
            {" "}
            <h3>Port Saeed, Deira</h3>
            {" "}
            <p>AlArif Shipping Building, 1st Floor, Office No-117, Port Saeed, Deira, Dubai, UAE</p>
            {" "}
            <a className="btn btn--gold" href="https://maps.google.com/?q=AlArif+Shipping+Building+Port+Saeed+Deira+Dubai+UAE" target="_blank" rel="noopener">
              <svg>
                <use href="#i-pin" />
              </svg>
              {" Get directions"}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
