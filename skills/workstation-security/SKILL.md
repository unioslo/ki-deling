---
name: workstation-security
title: Sikker utviklermaskin
slug: workstation-security
description: "Sjekk macOS-utviklermaskiner for oppdateringer, brannmur, disk-kryptering, SSH, Git, hemmeligheter og nettverk"
domain: auth
level: intermediate
technical: true
purpose: review
source: nav
license: MIT
workArea:
  - development
tags:
  - security
  - macos
  - developer-tools
  - audit
  - hardening
---

# Sikker utviklermaskin

Bruk denne ferdigheten til en praktisk sikkerhetssjekk av en utviklermaskin. Følg alltid UiOs gjeldende IT-sikkerhetskrav.

## Sjekkliste

### Operativsystem og enhetsbeskyttelse

- [ ] Operativsystem, nettlesere og utviklerverktøy er oppdatert.
- [ ] Diskkryptering er aktivert.
- [ ] Skjermlås krever passord eller biometri.
- [ ] Brannmur er aktivert.
- [ ] Automatisk sikkerhetskopi følger organisasjonens retningslinjer.

### SSH, Git og kildekode

- [ ] SSH-nøkler er passordbeskyttet og unike per person/enhet.
- [ ] Ukjente deploynøkler, Git-credential helpers og globale Git-hooks er gjennomgått.
- [ ] Signering og tofaktorautentisering er brukt der kildekodeplattformen krever det.
- [ ] Private nøkler, `.env`-filer og andre hemmeligheter er ikke lagt i Git.

### Utviklerverktøy og nettverk

- [ ] Pakker installeres fra betrodde kilder.
- [ ] Tilganger til skytjenester og utviklingsmiljøer gjennomgås jevnlig.
- [ ] Offentlige nettverk brukes med organisasjonens anbefalte VPN-/nettverksløsning.
- [ ] Mistenkelige prosesser, profiler og nettverkstilkoblinger undersøkes før de ignoreres.

## Rapportering

Oppsummer funn som **må fikses nå**, **bør fikses snart** eller **til informasjon**, uten å skrive hemmeligheter eller personopplysninger i rapporten.
