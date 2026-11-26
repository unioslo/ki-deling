---
name: repo-baseline-audit
title: Grunnsjekk av GitHub-repository
slug: repo-baseline-audit
description: "Vurder et GitHub-repository opp mot grunnleggende praksis for dokumentasjon, vedlikehold, CI, sikkerhet og eierskap"
domain: general
level: intermediate
technical: true
purpose: review
source: nav
workArea:
  - development
tags:
  - security
  - github
  - repo-hygiene
  - compliance
  - documentation
---

# Grunnsjekk av GitHub-repository

Gjennomfør en skrivebeskyttet gjennomgang av ett repository. Rapporter hva som er på plass, hva som mangler og hva som ikke kan verifiseres.

## Sjekkliste

### Eierskap og dokumentasjon

- [ ] README forklarer formål, lokal oppstart, drift og kontaktpunkt.
- [ ] Lisens, bidragsregler og sikkerhetskontakt er tydelige når de er relevante.
- [ ] Repositoryets synlighet er bevisst valgt.

### Kvalitet og vedlikehold

- [ ] Bygg og tester kjører i CI.
- [ ] Lockfiler og avhengigheter er oppdaterte og vedlikeholdes.
- [ ] Dependabot eller en annen oppgraderingsrutine er vurdert.
- [ ] Ubrukte eller utdaterte arbeidsflyter er fjernet.

### Sikkerhet

- [ ] Hemmeligheter er ikke lagret i repositoryet.
- [ ] Beskyttelse av hovedgren og gjennomgangskrav er vurdert.
- [ ] Sikkerhetsvarsler og kode-/hemmelighetsskanning er aktivert der det er tilgjengelig.
- [ ] CI har minst mulige rettigheter.

## Rapportformat

For hvert avvik: beskriv beviset, hvorfor det betyr noe, minste anbefalte tiltak og om funnet må avklares med repository-eier eller UiOs gjeldende retningslinjer.
