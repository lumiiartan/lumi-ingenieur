# lumi — Ingenieur- und Vermessungsbüro

Website für das Ingenieur- und Vermessungsbüro LUMI in Langen (Hessen). Die Startseite stellt die acht Leistungen in den Mittelpunkt. Die Seiten sind auf lokale Suche in Langen, Frankfurt und im Umkreis von etwa 200 km ausgelegt.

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

Die Demo liegt unter `https://lumiiartan.github.io/lumi-ingenieur/`. Dafür baut der Workflow `.github/workflows/pages.yml` eine statische Version. Auf GitHub Pages öffnet das Kontaktformular das E-Mail-Programm, weil dort kein Server läuft.

GitHub Pages für ein privates Repository braucht ein bezahltes GitHub-Konto. Auf einem kostenlosen Konto muss das Repository öffentlich sein. Unter Settings → Pages muss die Quelle GitHub Actions sein.

## Marke

Farben, Schrift Inter und die Logodateien folgen den Markenrichtlinien. Die Originaldateien aus dem Markenpaket sollten die aus dem PDF übernommenen Logos vor dem Livegang ersetzen.
