import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell">
      <section className="panel section">
        <span className="eyebrow">Not found</span>
        <h1>This page does not exist.</h1>
        <p>The creator signup page or route you requested could not be found.</p>
        <Link href="/" className="button">
          Return home
        </Link>
      </section>
    </main>
  );
}
