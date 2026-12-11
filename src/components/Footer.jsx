export default function Footer() {
  return (
    <footer className="footer">
      <svg className="ribbon ribbon--top" viewBox="0 0 1440 600" preserveAspectRatio="none" aria-hidden="true" focusable="false">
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
      <div className="wrap">
        <div className="review" id="review">
          <div className="review__stars" aria-hidden="true">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.1 6.4 20l1.1-6.2L2.9 9.4l6.3-.9z" />
            </svg>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.1 6.4 20l1.1-6.2L2.9 9.4l6.3-.9z" />
            </svg>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.1 6.4 20l1.1-6.2L2.9 9.4l6.3-.9z" />
            </svg>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.1 6.4 20l1.1-6.2L2.9 9.4l6.3-.9z" />
            </svg>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.1 6.4 20l1.1-6.2L2.9 9.4l6.3-.9z" />
            </svg>
          </div>
          {" "}
          <div className="review__txt">
            <p className="review__h">Happy with SAI Properties? Rate us on Google</p>
            {" "}
            <p className="review__p">Your review takes less than a minute and helps other buyers find an agent they can trust.</p>
          </div>
          {" "}
          <a className="review__btn" id="reviewLink" href="https://www.google.com/search?q=SAI+Properties+FZ-LLC+Port+Saeed+Dubai+reviews" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.1 6.4 20l1.1-6.2L2.9 9.4l6.3-.9z" />
            </svg>
            Write a review
          </a>
        </div>
        {" "}
        <div className="footer__top">
          <div className="footer__brand">
            <a className="nav__logo" href="#home">
              <svg viewBox="0 0 64 64" aria-hidden="true">
                <use href="#mark" />
              </svg>
              <span>
                <b>SAI PROPERTIES</b>
                <small>FZ-LLC · Dubai</small>
              </span>
            </a>
            {" "}
            <p className="muted">Premium real estate solutions in UAE, connecting you to the finest properties and investment opportunities across Dubai and global markets.</p>
            {" "}
            <div className="footer__soc">
              <a href="https://wa.me/971567986455" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
                <svg aria-hidden="true">
                  <use href="#i-wa" />
                </svg>
              </a>
              {" "}
              <a href="tel:+971567986455" aria-label="Call +971 56 798 6455">
                <svg aria-hidden="true">
                  <use href="#i-phone" />
                </svg>
              </a>
              {" "}
              <a href="mailto:saipropertiesfzllc@gmail.com" aria-label="Email SAI Properties">
                <svg aria-hidden="true">
                  <use href="#i-mail" />
                </svg>
              </a>
              {" "}
              <a href="https://maps.google.com/?q=AlArif+Shipping+Building+Port+Saeed+Deira+Dubai+UAE" target="_blank" rel="noopener" aria-label="Office on Google Maps">
                <svg aria-hidden="true">
                  <use href="#i-pin" />
                </svg>
              </a>
            </div>
          </div>
          {" "}
          <div>
            <h4>Quick links</h4>
            <ul>
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#about">About Us</a>
              </li>
              <li>
                <a href="#services">Services</a>
              </li>
              <li>
                <a href="#projects">Projects</a>
              </li>
              <li>
                <a href="#updates">Updates</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>
          {" "}
          <div>
            <h4>Our services</h4>
            <ul>
              <li>
                <a href="#services">Residential Sales</a>
              </li>
              <li>
                <a href="#services">Commercial Properties</a>
              </li>
              <li>
                <a href="#services">Property Investment</a>
              </li>
              <li>
                <a href="#services">Property Management</a>
              </li>
              <li>
                <a href="#services">Buyer & Seller Advisory</a>
              </li>
              <li>
                <a href="#services">Legal & Documentation</a>
              </li>
            </ul>
          </div>
          {" "}
          <div>
            <h4>Contact</h4>
            <ul>
              <li>
                <a href="tel:+971567986455">
                  <svg className="fi" aria-hidden="true">
                    <use href="#i-phone" />
                  </svg>
                  +971 56 798 6455
                </a>
              </li>
              <li>
                <a href="https://wa.me/971567986455" target="_blank" rel="noopener">
                  <svg className="fi" aria-hidden="true">
                    <use href="#i-wa" />
                  </svg>
                  WhatsApp
                </a>
              </li>
              <li>
                <a href="mailto:saipropertiesfzllc@gmail.com">
                  <svg className="fi" aria-hidden="true">
                    <use href="#i-mail" />
                  </svg>
                  saipropertiesfzllc@gmail.com
                </a>
              </li>
              <li>
                <a href="https://www.vaikunthan.com/" target="_blank" rel="noopener">
                  <svg className="fi" aria-hidden="true">
                    <use href="#i-globe" />
                  </svg>
                  K. Vaikunthan's portfolio
                </a>
              </li>
              <li>
                <svg className="fi" aria-hidden="true">
                  <use href="#i-pin" />
                </svg>
                Port Saeed, Deira, Dubai
              </li>
            </ul>
          </div>
        </div>
        {" "}
        <div className="fbrand">
          <svg className="fbrand__mark" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#mark" />
          </svg>
          {" "}
          <svg className="fwater" viewBox="0 0 1200 190" role="img" aria-label="SAI Properties">
            <defs>
              <clipPath id="fwClip">
                <text x="600" y="150" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontWeight="600" fontSize="112" letterSpacing="24" textLength="1140" lengthAdjust="spacing">SAI PROPERTIES</text>
              </clipPath>
              {" "}
              <linearGradient id="fwGold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#d9b77a" />
                <stop offset=".55" stopColor="#b08643" />
                <stop offset="1" stopColor="#7a5826" />
              </linearGradient>
              {" "}
              <linearGradient id="fwNavy" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#f6e7c4" />
                <stop offset="1" stopColor="#c9a46a" />
              </linearGradient>
            </defs>
            {" "}
            <text className="fw__ghost" x="600" y="150" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontWeight="600" fontSize="112" letterSpacing="24" textLength="1140" lengthAdjust="spacing">SAI PROPERTIES</text>
            {" "}
            <g clipPath="url(#fwClip)">
              <g className="fw__level">
                <path className="fw__w fw__w--back" fill="url(#fwNavy)" d="M0 92 Q75 78 150 92 T300 92 Q375 78 450 92 T600 92 Q675 78 750 92 T900 92 Q975 78 1050 92 T1200 92 Q1275 78 1350 92 T1500 92 Q1575 78 1650 92 T1800 92 Q1875 78 1950 92 T2100 92 Q2175 78 2250 92 T2400 92 V260 H0Z" />
                {" "}
                <path className="fw__w fw__w--front" fill="url(#fwGold)" d="M0 100 Q75 88 150 100 T300 100 Q375 88 450 100 T600 100 Q675 88 750 100 T900 100 Q975 88 1050 100 T1200 100 Q1275 88 1350 100 T1500 100 Q1575 88 1650 100 T1800 100 Q1875 88 1950 100 T2100 100 Q2175 88 2250 100 T2400 100 V260 H0Z" />
                {" "}
                <path className="fw__w fw__w--shine" fill="none" stroke="rgba(255,250,235,.85)" strokeWidth="2" d="M0 100 Q75 88 150 100 T300 100 Q375 88 450 100 T600 100 Q675 88 750 100 T900 100 Q975 88 1050 100 T1200 100 Q1275 88 1350 100 T1500 100 Q1575 88 1650 100 T1800 100 Q1875 88 1950 100 T2100 100 Q2175 88 2250 100 T2400 100 V260 H0Z" />
              </g>
            </g>
          </svg>
          {" "}
          <p className="fbrand__sub">FZ-LLC · Dubai, UAE</p>
        </div>
        {" "}
        <div className="footer__legal">
          <span>© 2026 SAI Properties FZ-LLC. All rights reserved.</span>
          <span>Photographs: Azizi Developments and Unsplash</span>
        </div>
      </div>
    </footer>
  );
}
