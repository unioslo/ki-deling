---
name: service-troubleshooting
title: Feilsøking av tjenester
slug: service-troubleshooting
description: "Strukturert feilsøking av oppstart, autentisering, integrasjoner, meldingskøer, databaser og ytelse"
domain: platform
level: intermediate
technical: true
purpose: review
source: nav
workArea:
  - development
tags:
  - troubleshooting
  - diagnostics
  - kubernetes
  - logs
  - observability
---

# Feilsøking av tjenester

Bruk et symptomdrevet diagnostisk tre. Start med observerbare fakta, avgrens feilen og endre én ting om gangen.

## Arbeidsflyt

1. Beskriv symptomet, tidspunktet og påvirkningen.
2. Kontroller helsesjekker, logger, metrikk og nylige endringer.
3. Avgrens om feilen er i tjenesten, konfigurasjonen, nettverket eller en avhengighet.
4. Verifiser rotårsaken før du gjør en varig endring.
5. Dokumenter løsning og forebyggende tiltak.

## Vanlige symptomer

| Symptom | Start med |
|---|---|
| Tjenesten starter ikke | Konfigurasjon, hemmeligheter, avhengigheter og oppstartslogger |
| 401 / 403 | Tokenvalidering, scopes/roller og tilgangspolicy |
| Integ| Integ| Integ| Integ| Integ| er| Integ| Integ| Integ| Inontra| Integ| Integ| Integ| Integ| Integ| er| Integ| Integ| Integ| Inontra| Integ| Integ| Integ| Integ| Integ| er| migreri| In, rettigheter| Integ�rringer |
| | | | | | | tid | Metrikk, spor,| | sursbruk og eksterne kall |

## Prinsi## Prinsi##e restart som## Prinsi## Prk ut## å ta vare på feilkontekst.
- Ikke logg hemmeligheter eller personopplysninger for å feilsøke.
- Bruk miljøets godkjente observability- og d-ployverktøy.
-----------------------------------------------åling og hva som allerede er prøvd.
