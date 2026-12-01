---
name: readme-review
title: README-gjennomgang
slug: readme-review
description: "Gjennomgå eller lag README-er for tjenester, biblioteker, monorepoer, bakgrunnsjobber og dokumentasjonsprosjekter"
domain: general
level: beginner
technical: false
purpose: review
source: nav
license: MIT
workArea:
  - development
tags:
  - readme
  - documentation
  - review
  - scaffold
---

# README-gjennomgang

Bruk denne ferdigheten til å vurdere om en README gir nye brukere og vedlikeholdere nok informasjon til å forstå, bruke og forvalte prosjektet.

## Avklar prosjektets type

| Type | Kjennetegn |
|---|---|
| Tjeneste / API | Kildekode, byggfil, HTTP-endepunkter eller integrasjoner |
| Bibliotek / pakke | Eksportert API, publisering til pakkeregister |
| Monorepo | Flere apper eller pakker og delt workspace-konfigurasjon |
| Bakgrunnsjobb | Planlagt kjøring, køarbeid eller databehandling uten brukergrensesnitt |
| Dokumentasjon | Hovedsakelig Markdown og publiseringsoppsett |

## Sjekkliste

- [ ] Formål og målgruppe er tydelig.
- [ ] Forutsetninger og lokal oppstart er beskrevet.
- [ ] Bygg, test og relevante kommandoer er oppgitt.
- [ ] Konfigurasjon og hemmeligheter forklares uten å publisere verdier.
- [ ] Drift, eierskap, kontaktpunkt og eventuelle integrasjoner er dokumentert.
- [ ] Lisens, sikkerhetsrapportering og bidrag er tatt med når det er relevant.

## Anbefalt struktur

```markdown
# Prosjektnavn

Kort beskrivelse.

## Kom i gang
## Lokal utvikling
## Test og bygg
## Konfigurasjon
## Drift og eierskap
## Bidra
## Sikkerhet
```

Tilpass struktur og detaljnivå til prosjektets faktiske behov og UiOs gjeldende retningslinjer.
