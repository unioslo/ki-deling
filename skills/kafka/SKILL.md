---
name: kafka
title: Kafka og hendelsesdrevet arkitektur
slug: kafka
description: "Utform Kafka-baserte integrasjoner med tydelige hendelser, idempotente konsumenter, feilbehandling og observability"
domain: backend
level: advanced
technical: true
purpose: plan
source: nav
workArea:
  - development
tags:
  - kafka
  - events
  - streaming
  - event-driven
  - schema
---

# Kafka og hendelsesdrevet arkitektur

Bruk denne ferdigheten når en løsning publiserer eller konsumerer hendelser. Tilpass klientbibliotek, ACL-er og drift til den Kafka-tjenesten prosjektet faktisk bruker.

## Arbeidsflyt

1. Definer hendelsens formål, eier og mottakere.
2. Beskriv et versjonert schema og kompatibilitetsstrategi.
3. Velg nøkkel, partisjonering og rekkefølgebehov.
4. Gjør konsumenter idempotente og håndter duplikater.
5. Definer retry, dead-letter-håndtering og overvåking.
6. Test produsent og konsument mot en realistisk broker i integrasjonstester.

## Hendelsesschema

Hver hendelse bør ha:

- stabil hendelsestype og schema-versjon
- hendelses-ID og korrelasjons-ID
- tidspunkt og produsent
- tydelig dataeier og dataklassifisering
- kun nødvendige data; unngå personopplysninger når det ikke er nødvendig

## Sjekkliste

- [ ] Konsumenter tåler duplikater og rekkefølgevariasjon.
- [ ] Feilede meldinger kan undersøkes uten å miste data.
- [ ] Topic-rettigheter følger minste privilegium.
- [ ] Consumer lag, feilrate og behandlingstid overvåkes.
- [ ] Endringer i schema er bakoverkompatible eller koordinert med mottakere.
