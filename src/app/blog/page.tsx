import Link from "next/link";

export default function BlogPage() {
  return (
    <div className="shell py-16">
      <h1 className="text-[40px]">Leistungen</h1>
      <p className="mt-4 max-w-xl text-[18px]">
        Der bisherige Ratgeber ist nicht mehr online. Die aktuellen Leistungen stehen auf der Leistungsseite.
      </p>
      <Link href="/leistungen" className="mt-8 inline-flex h-12 items-center bg-deep px-5 text-white">
        Zu den Leistungen
      </Link>
    </div>
  );
}
