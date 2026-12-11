export default function IconSprite2() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <linearGradient id="gGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4e2b8" />
          <stop offset=".45" stopColor="#c9a063" />
          <stop offset="1" stopColor="#8a6230" />
        </linearGradient>
        {" "}
        <symbol id="mark" viewBox="0 0 64 64">
          <path d="M8 58V26C8 13 19 4 32 4s24 9 24 22v32" fill="none" stroke="url(#gGold)" strokeWidth="2.4" />
          {" "}
          <rect x="18" y="34" width="6" height="24" fill="url(#gGold)" />
          {" "}
          <rect x="29" y="16" width="6" height="42" fill="url(#gGold)" />
          {" "}
          <rect x="40" y="26" width="6" height="32" fill="url(#gGold)" />
          {" "}
          <path d="M32 6v8" stroke="url(#gGold)" strokeWidth="1.6" />
        </symbol>
      </defs>
    </svg>
  );
}
