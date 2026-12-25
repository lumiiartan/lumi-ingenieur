import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell py-32">
      <p className="kicker text-signal">404</p>
      <h1 className="display mt-4 text-[48px] md:text-[72px]">Seite nicht gefunden</h1>
      <p className="mt-4 max-w-xl text-[18px] text-slate">Diese Adresse gibt es nicht. Die Leistungen und der Kontakt sind über die Startseite erreichbar.</p>
      <Link href="/" className="btn-signal mt-8">Zur Startseite</Link>
    </div>
  );
}
