---
name: observability-debugging
title: Feilsøking med observability
slug: observability-debugging
description: "Feilsøk produksjonsproblemer systematisk med metrikk, logger og distribuerte spor"
domain: observability
level: advanced
technical: true
purpose: review
source: nav
workArea:
  - development
tags:
  - debugging
  - prometheus
  - traces
  - logs
  - metrics
  - observability
---

# Feilsøking med observability

Bruk metrikk, logger og spor sammen for å gå fra symptom til avgrenset rotårsak.

## Arbeidsflyt

1. Definer symptomet: feilrate, responstid, kapasitet eller manglende data.
2. Start med metrikk for å avgrense tidspunkt, omfang og berørte endepunkter.
3. Bruk korrelasjons-ID og logger for å finne feil eller uventet oppførsel.
4. Følg spor for å identifisere trege eller feilede avhengigheter.
5. Kontroller nylige deployer, konfigurasjonsendringer og eksterne hendelser.
6. Verifiser løsning med samme signaler før saken avsluttes.

## Prinsipper

- Logg strukturert og uten hemmeligheter eller unødige personopplysninger.
- Bruk stabile navn på tjenester, operasjoner og feil.
- Knytt logger og spor sammen med korrelasjons-ID.
- Varsle på brukerrelevant effekt, ikke bare ressursforbruk.
- Dokumenter diagnose og forebyggende tiltak i runbook eller sak.
