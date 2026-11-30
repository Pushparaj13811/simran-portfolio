export default function Chapter({ n, label }: { n: string; label: string }) {
  return (
    <p className="chapter">
      <span className="dot" aria-hidden="true" />
      <span><span className="n">Chapter {n}</span>&nbsp;&nbsp;{label}</span>
      <span className="rule" aria-hidden="true" />
    </p>
  );
}
