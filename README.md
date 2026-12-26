# EDV-Kretzer

Statische Website von EDV-Kretzer (<https://www.pkr-docs.de>): das Homelab-Projekt capulus-core, der Anwendungskatalog, die iOS-App, Updates mit Live-Status, Kontakt, Impressum und Datenschutz.

## Quickstart

```bash
git clone https://github.com/pkr-lab/EDV-Kretzer.git
cd EDV-Kretzer
python3 -m http.server 8000
```

Dann <http://localhost:8000/> öffnen. Mit sauberen URLs wie live: `node scripts/build-site.mjs && python3 -m http.server 8000 -d dist`. Ein Push auf `main` baut die Seite und deployt sie per GitHub Actions nach netcup.

## Dokumentation

[Überblick](https://github.com/pkr-lab/docs/blob/main/EDV-Kretzer/index.md) · [Installation](https://github.com/pkr-lab/docs/blob/main/EDV-Kretzer/00000_Einrichtung/00001_Installation.md) · [Konfiguration](https://github.com/pkr-lab/docs/blob/main/EDV-Kretzer/00000_Einrichtung/00002_Konfiguration.md) · [Nutzung](https://github.com/pkr-lab/docs/blob/main/EDV-Kretzer/01000_Nutzung/01002_Nutzung.md) · [SEO](https://github.com/pkr-lab/docs/blob/main/EDV-Kretzer/02000_Entwicklung/02004_Seo.md) · [Releases](https://github.com/pkr-lab/docs/blob/main/EDV-Kretzer/03000_Releases/03001_Releases.md)
