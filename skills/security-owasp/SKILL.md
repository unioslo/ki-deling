---
name: security-owasp
title: OWASP Top 10
slug: security-owasp
description: "Gjennomgå Kotlin-, Go-, Java- og Node.js-kode mot OWASP Top 10: tilgangskontroll, forsyningskjede, injeksjon og feilhåndtering"
domain: auth
level: advanced
technical: true
purpose: review
source: nav
workArea:
  - development
tags:
  - security
  - owasp
  - kotlin
  - go
  - java
  - nodejs
  - supply-chain
---

# OWASP Top 10

Bruk OWASP Top 10 som ramme for å gjennomgå kode og konfigurasjon. Vurder alltid løsningens konkrete dataflyt og driftsmiljø.

## Fokusområder

### Tilgangskontroll

- Valider identitet og rettigheter på serveren for hver beskyttet handling.
- Ikke stol på ressurs-ID eller rolle oppgitt av klienten.
- Bruk minste privilegium for både brukere og tjenester.

### Kryptografi og hemmeligheter

- Bruk etablerte biblioteker og moderne algoritmer.
- Ikke hardkod hemmeligheter, nøkler eller token.
- Rotér og tilbakekall hemmeligheter ved mistanke om eksponering.

### Injeksjon og validering

- Bruk parameteriserte spørringer.
- Valider, normaliser og begrens inndata.
- Tillatlist URL-er og filtyper der brukeren kan styre dem.

### Forsyningskjede og feil

- Hold avhengigheter oppdatert og vurder opprinnelse og vedlikehold.
- Ikke vis stack traces eller intern konfigurasjon til sluttbrukere.
- Logg sikkerhetsrelevante hendelser uten hemmeligheter eller persondata.

## Sjekkliste

- [ ] Autorisasjon testes med både tillatte og avviste brukere.
- [ ] Inndata og utdata håndteres sikkert.
- [ ] Avhengigheter og CI/CD er gjennomgått.
- [ ] Hemmeligheter håndteres utenfor kildekoden.
- [ ] Sikkerhetstiltak følger UiOs gjeldende krav.
