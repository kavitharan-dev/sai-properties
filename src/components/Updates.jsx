export default function Updates() {
  return (
    <section className="updates sec" id="updates" aria-labelledby="up-h">
      <div className="wrap">
        <div className="head-split">
          <div>
            <p className="kicker reveal">Live progress</p>
            <h2 id="up-h" className="h-big split-words">
              {"Construction "}
              <em>updates.</em>
            </h2>
          </div>
          {" "}
          <p className="muted reveal">Track how every Azizi project sold through SAI Properties is moving on site: progress, status and expected handover, updated monthly.</p>
        </div>
        {" "}
        <div className="cu" id="ub">
          <article className="cu__spot" id="uSpot" aria-live="polite">
            <img className="cu__img" id="sImg" src="assets/img/u2.webp" alt="" />
            {" "}
            <div className="cu__top">
              <span className="cu__st" id="sSt" />
              <span className="cu__date" id="sDate" />
            </div>
            {" "}
            <div className="cu__glass">
              <div className="cu__ring">
                <svg viewBox="0 0 120 120" aria-hidden="true">
                  <circle cx="60" cy="60" r="52" />
                  <circle cx="60" cy="60" r="52" id="sArc" />
                </svg>
                <b>
                  <span id="sPct">0</span>
                  <i>%</i>
                </b>
                <small>built</small>
              </div>
              {" "}
              <div className="cu__info">
                <h3 id="sName" />
                {" "}
                <p className="cu__loc">
                  <svg>
                    <use href="#i-pin" />
                  </svg>
                  <span id="sLoc" />
                </p>
                {" "}
                <dl className="cu__facts">
                  <div>
                    <dt>Handover</dt>
                    <dd id="sDel" />
                  </div>
                  <div>
                    <dt>Stage</dt>
                    <dd id="sStage" />
                  </div>
                </dl>
              </div>
              {" "}
              <p className="cu__txt" id="sTxt" />
              {" "}
              <a className="cu__link" id="sLink" href="#" target="_blank" rel="noopener">
                {"Official progress page "}
                <svg>
                  <use href="#i-arrow" />
                </svg>
              </a>
            </div>
          </article>
          {" "}
          <div className="cu__panel">
            <div className="cu__fil" id="uTabs" role="group" aria-label="Filter projects by status">
              <button aria-pressed="true" data-f="All">
                <b>9</b>
                <span>All projects</span>
              </button>
              {" "}
              <button aria-pressed="false" data-f="Building">
                <b>6</b>
                <span>Building</span>
              </button>
              {" "}
              <button aria-pressed="false" data-f="Completed">
                <b>2</b>
                <span>Handed over</span>
              </button>
              {" "}
              <button aria-pressed="false" data-f="New Launch">
                <b>1</b>
                <span>New launch</span>
              </button>
            </div>
            {" "}
            <div className="cu__rows" id="urows" />
          </div>
        </div>
        {" "}
        <p className="src">
          {"Progress figures from "}
          <a href="https://www.azizidevelopments.com/construction-updates" target="_blank" rel="noopener">azizidevelopments.com/construction-updates</a>
          {" and public listings. Last updated October 2026."}
        </p>
      </div>
    </section>
  );
}
