export default function BottomNav() {
  return (
    <nav className="bnav" aria-label="Quick">
      <a href="#home">
        <svg>
          <use href="#i-home" />
        </svg>
        Home
      </a>
      {" "}
      <a href="#services">
        <svg>
          <use href="#i-gem" />
        </svg>
        Services
      </a>
      {" "}
      <a href="#projects">
        <svg>
          <use href="#i-office" />
        </svg>
        Projects
      </a>
      {" "}
      <a href="#updates">
        <svg>
          <use href="#i-chart" />
        </svg>
        Updates
      </a>
      {" "}
      <a href="#contact">
        <svg>
          <use href="#i-phone" />
        </svg>
        Contact
      </a>
    </nav>
  );
}
