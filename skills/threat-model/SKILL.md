---
name: threat-model
title: Trusselmodellering
slug: threat-model
description: "Gjennomfør STRIDE-basert trusselmodellering med dataflyt, tillitsgrenser, tiltak og restrisiko"
domain: auth
level: advanced
technical: true
purpose: plan
source: nav
workArea:
  - development
tags:
  - threat-modeling
  - stride
  - security
  - architecture
  - privacy
---

# Trusselmodellering

Bruk STRIDE til å identifisere trusler før en tjeneste settes i drift eller når arkitekturen endres vesentlig.

## Arbeidsflyt

1. Avgrens systemet, eierne og dataene som behandles.
2. Tegn dataflyt: bruker, klient, tjeneste, databaser, integrasjoner og driftskomponenter.
3. Marker tillitsgrenser: internett, identitetsleverandør, nettverkssoner, eksterne API-er og datalagring.
4. Vurder STRIDE for hver flyt og komponent.
5. Prioriter tiltak etter sannsynlighet og konsekvens.
6. Dokumenter restrisiko og hvem som aksepterer den.

## STRIDE

| Trussel | Spørsmål |
|---|---|
| Spoofing | Kan en aktør utgi seg for å være en annen? |
| Tampering | Kan data eller konfigurasjon endres uautorisert? |
| Repudiation | Kan viktige handlinger etterprøves? |
| Information disclosure | Kan data eksponeres for feil mottaker? |
| Denial of service | Kan tjenesten overbelastes eller blokkeres? |
| Elevation of privilege | Kan noen få flere rettigheter enn de skal ha? |

## Sjekkliste

- [ ] Identiteter, token og rettigheter er validert.
- [ ] Persondata og hemmeligheter er kartlagt.
- [ ] Logger, alarmer og revisjonsspor er vurdert.
- [ ] Eksterne integrasjoner har timeout, feilhåndtering og minst mulige rettigheter.
- [ ] Tiltak følger organisasjonens sikkerhets- og personvernkrav.
