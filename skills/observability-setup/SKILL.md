---
name: observability-setup
title: Observability-oppsett
slug: observability-setup
description: "Sett opp helsesjekker, strukturerte logger, metrikk og distribuert tracing for en tjeneste"
domain: observability
level: intermediate
technical: true
purpose: create
source: nav
workArea:
  - development
tags:
  - prometheus
  - opentelemetry
  - health
  - metrics
  - logging
---

# Observability-oppsett

Etabler observability som hjelper teamet å oppdage, forstå og løse problemer i drift. Tilpass implementasjonen til prosjektets godkjente plattform og overvåkingsverktøy.

## Fire grunnpilarer

1. **Helse:** liveness og readiness viser om tjenesten kan kjøre og ta imot trafikk.
2. **Logger:** strukturerte logger med nivå, hendelse, korrelasjons-ID og relevant kontekst.
3. **Metrikk:** forespørsler, feil, latenstid, metning og avhengigheter.
4. **Spor:** distribuert tracing for å følge kall på tvers av tjenester.

## Arbeidsflyt

1. Definer hvilke brukerflyter og tjenesteavtaler som skal overvåkes.
2. Legg til helsesjekker uten å eksponere interne detaljer.
3. Instrumenter HTTP-kall, databasekall og meldingsbehandling.
4. Etabler dashboards og varsler for brukerrelevant effekt.
5. Test at logger, metrikk og spor kan kobles sammen ved feil.

## Sjekkliste

- [ ] Helseendepunkter er tilgjengelige for driftsmiljøet.
- [ ] Logger inneholder ikke hemmeligheter eller unødige personopplysninger.
- [ ] Metrikk bruker stabile, lav-kardinalitets etiketter.
- [ ] Spor bruker korrelasjons-ID og viser kritiske avhengigheter.
- [ ] Varsler har eier, alvorlighetsgrad og lenke til runbook.
