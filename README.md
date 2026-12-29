# lumi — Ingenieur- und Vermessungsbüro

Website für das Ingenieur- und Vermessungsbüro LUMI in Langen (Hessen). Die Startseite führt durch die acht Leistungen. Die Seiten sind auf lokale Suche in Langen, Frankfurt und im Umkreis von etwa 200 km ausgelegt.

## Lokal starten

```bash
npm install
npm run dev -- -H 127.0.0.1 -p 43147
```

Die Seite läuft dann unter `http://127.0.0.1:43147`.

## Inhalt

- Startseite, Leistungen, Projekte, Einsatzgebiet, Über uns, Kontakt
- Impressum und Datenschutz
- Bestehende Adressen wie `/leistungen/lageplan` bleiben erhalten
- `/blog` leitet auf die Leistungen weiter, weil der bisherige Ratgeber keine Beiträge hatte

## Kontaktformular

Ohne `RESEND_API_KEY` nimmt das Formular die Anfrage in der Vorschau an, verschickt aber keine E-Mail. Für den Versand braucht die Domain bei Resend eine bestätigte Absenderadresse.

## GitHub-Pages-Demo

Die Demo ist für `https://lumiiartan.github.io/lumi-ingenieur/` vorbereitet. Der Workflow `.github/workflows/pages.yml` baut eine statische Version. Auf GitHub Pages öffnet das Kontaktformular das E-Mail-Programm, weil dort kein Server läuft.

GitHub Pages für ein privates Repository braucht ein bezahltes GitHub-Konto. Auf einem kostenlosen Konto muss das Repository öffentlich sein. Unter Settings → Pages muss die Quelle GitHub Actions sein.

## Gestaltung und Bewegung

Die Oberfläche steht auf dem Markenblau `#01285f` mit weißer Schrift. Signalorange `#fa4616` markiert Aktionen und aktive Zustände. Kleine orange Beschriftungen nutzen ein helleres Orange, damit sie auf dem Markenblau lesbar bleiben. Helle Abschnitte nutzen ein kühles Papierweiß und das Markenblau. Die Schriften sind Bricolage Grotesque und Manrope, die Bilder stammen aus dem Bürobestand. Scroll, Konturfeld und Zeiger folgen der Systemeinstellung für reduzierte Bewegung. Auf schmalen Bildschirmen und bei reduzierter Bewegung stehen die Leistungen als lesbare Folge untereinander.

## Marke

Farben und Logodateien folgen den Markenrichtlinien. Die Originaldateien aus dem Markenpaket sollten die aus dem PDF übernommenen Logos vor dem Livegang ersetzen.

## Neue Version

Eine vollständig neu gestaltete Fassung liegt unabhängig in `new-version/` (eigene Seiten, Komponenten und Bilder). Lokal startet sie mit `npm run dev:new` unter `http://127.0.0.1:43149`, auf GitHub Pages erscheint sie unter `/lumi-ingenieur/new-version/`. Die bestehende Seite bleibt unverändert. Details stehen in `new-version/README.md`.
