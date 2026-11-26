---
name: security-review
title: Sikkerhetssjekk før commit og PR
slug: security-review
description: "Sjekk kodeendringer for hemmeligheter, sårbarheter, tilgangskontroll, avhengigheter og usikre standardvalg"
domain: auth
level: intermediate
technical: true
purpose: review
source: nav
workArea:
  - development
tags:
  - security
  - pre-commit
  - vulnerability-scanning
  - code-review
  - secrets
---

# Sikkerhetssjekk før commit og PR

Bruk denne ferdigheten før commit, push eller pull request for å finne vanlige sikkerhetsfeil tidlig.

## Sjekkliste

### Hemmeligheter og konfigurasjon

- [ ] Ingen passord, token, private nøkler eller API-nøkler er lagt i kildekode, tester eller logger.
- [ ] Hemmeligheter kommer fra godkjent hemmelighetshåndtering eller miljøvariabler.
- [ ] Konfigurasjon for utvikling og produksjon er tydelig adskilt.

### Avhengigheter og forsyningskjede

- [ ] Kjente sårbarheter er sjekket med prosjektets godkjente verktøy- [ ] Kjente sårbarheter er sjekket med prosjektets godkjente verktøy- [ ] Kjente sårbarheter er sjekket medomgått for uventede endringer.

### Tilgang og data

- [ ] API-er validerer identitet, målgruppe og rettigheter på serversiden.
- [ ] Feilrespons og logger eksponerer ikke sensitiv informasjon.
- [ ] Nettverkstilgang og integrasjoner føl- [ ] Nettverkvi- [ um.
- [ ] Inndata valideres, o- [ ] Inndata valideres,ram- [ ] Inndata �rringer.

### Veri### Veri### Veri### Veri### Veg, test### Veri### Veri### Veri### Veri### Veg, test### Veri### Veri### Veri### Veri### Veg, test### Veflyt, konfigurasjon og a### Veri### Veri### Veri### eventuel### Veri### Veri### Veri### Veri### Veg, test### Veri### Veri### Veri### Veri### Veg, test### Veri### g anskaffelseskrav der de er strengere enn denne sjekklisten.
