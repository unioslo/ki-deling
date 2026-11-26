---
name: dependency-upgrade
title: Oppgradering av avhengigheter
slug: dependency-upgrade
description: "Oppgrader avhengigheter kontrollert, respekter prosjektets pakkebehandler og verifiser med bygg, tester og sikkerhetssjekker"
domain: platform
level: intermediate
technical: true
purpose: create
source: nav
workArea:
  - development
tags:
  - dependencies
  - upgrade
  - dependabot
  - maintenance
  - security
---

# Oppgradering av avhengigheter

Oppgrader avhengigheter i små, verifiserbare steg. Ikke bytt pakkebehandler, lockfilformat eller versjonsstrategi uten at prosjektet ber om det.

## Arbeidsflyt

1. Les prosjektets dokumentasjon og identifiser aktuell pakkebehandler og lockfil.
2. Kartlegg direkte avhengigheter, kjente sårbarheter og eventuelle versjonssperrer.
3. Oppgrader én logisk gruppe om gangen.
4. Les release notes for major-versjoner og breaking changes.
5. Kjør formattering, bygg, tester og relevante sikkerhetssjekker.
6. Oppsummer endringer, risiko og eventuelle avhengigheter som er holdt tilbake.

## Regler

- Behold lockfilen konsistent med valgt pakkebehandler.
- Oppgrader ikke database, meldingsbroker eller infrastrukturmajorversjoner uten en egen plan.
- Fjern ubrukte avhengigheter når det kan verifiseres trygt.
- Bruk Dependabot eller tilsvarende automatisering når prosjektet ønsker det.
