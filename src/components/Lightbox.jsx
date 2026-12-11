export default function Lightbox() {
  return (
    <div className="lightbox" id="lightbox" hidden>
      <button className="lightbox__x" aria-label="Close video">✕</button>
      <div className="lightbox__in" id="lbIn" />
    </div>
  );
}
