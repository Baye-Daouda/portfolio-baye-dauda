export function PageBackdrop() {
  return (
    <div className="page-backdrop" aria-hidden>
      <div className="page-backdrop__glow page-backdrop__glow--a" />
      <div className="page-backdrop__glow page-backdrop__glow--b" />
      <div className="page-backdrop__grain" />
    </div>
  );
}
