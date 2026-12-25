import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell py-24">
      <h1 className="text-[40px]">Seite nicht gefunden</h1>
      <p className="mt-4 max-w-xl text-[18px]">Diese Adresse gibt es nicht. Die Leistungen und der Kontakt sind über die Startseite erreichbar.</p>
      <Link href="/" className="mt-8 inline-flex h-12 items-center bg-deep px-5 text-white">
        Zur Startseite
      </Link>
    </div>
  );
}
