export default function Preloader() {
  return (
    <div className="loader" id="loader" aria-hidden="true">
      <div className="loader__door loader__door--l" />
      {" "}
      <div className="loader__door loader__door--r" />
      {" "}
      <div className="loader__in">
        <svg className="loader__mark" viewBox="0 0 64 64">
          <use href="#mark" />
        </svg>
        {" "}
        <p className="loader__name">SAI PROPERTIES</p>
        {" "}
        <p className="loader__sub">FZ-LLC · Premium Real Estate · Dubai, UAE</p>
        {" "}
        <div className="loader__bar">
          <span id="loaderBar" />
        </div>
        {" "}
        <p className="loader__count">
          <span id="loaderCount">00</span>
          <small>Level</small>
        </p>
      </div>
    </div>
  );
}
