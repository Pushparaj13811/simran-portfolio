import Link from "next/link";

export const metadata = { title: "Page not found | Simran Bohara", robots: { index: false } };

export default function NotFound() {
  return (
    <main className="nf">
      <p className="mono">(404)</p>
      <h1 className="d1">This page isn’t in the book.</h1>
      <Link className="btn" href="/">Back to the start <i>→</i></Link>
    </main>
  );
}
