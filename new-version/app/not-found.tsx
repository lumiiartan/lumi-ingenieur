import { Button, Kicker } from "@/components/brand";

export default function NotFound() {
  return (
    <section className="page-hero" style={{ minHeight: "70vh" }}>
      <div className="wrap">
        <Kicker>404</Kicker>
        <h1>Dieser Punkt liegt außerhalb des Plans.</h1>
        <p className="lead" style={{ marginTop: 24, maxWidth: "44ch" }}>
          Die Adresse gibt es nicht. Die Leistungen und der Kontakt sind über die Startseite erreichbar.
        </p>
        <div className="page-hero-actions">
          <Button href="/">Zur Startseite</Button>
          <Button href="/kontakt/" variant="line">
            Kontakt
          </Button>
        </div>
      </div>
    </section>
  );
}
