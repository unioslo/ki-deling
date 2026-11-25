---
title: Møtereferater (fra lydopptak)
slug: motereferater-fra-lydopptak
category: Tekstbehandling
level: beginner

applications:
  - Autotekst + Gemini

roles:
  - Alle

dataLevel:
  - Grønn
  - Gul
  - Rød

tags:
  - ki
---

# Møtereferater (fra lydopptak)

## Hvordan bruker du det

Tar opptak på datamaskinen, laster opp til autotekst, fjerner alle ev. røde data fra trasnkripsjon, ber så GPT UiO eller gemini om å lage et møtereferat bsert på transkripsjonen og møteagendaen.

## Verdi

Mer brukervennlige referater

## Utfordring og risiko

Må huske å fjerne eventuelle røde data før opplasting i modell

## Fremgangsmåte

Ta opp lyd i møtet (husk eksplisitt samtykke fra alle!). Last lydfilen inn i UiOs Autotekst-tjeneste (kjører lokalt, godkjent for røde data). Lim den ferdige transkripsjonen inn i Gemini etterpå for å lage handlingspunkter.
Tips: legg også gjerne ved møte-agendaen
NB! Ikke legg ved/husk å fjerne persondata i tekster som skal lastes opp til modeller vi ikke kan gi røde data

## Prompt-eksempel

```
Rolle: Du er en strukturert og nøyaktig møtereferent.

Oppgave: Teksten under er råtranskribert fra et  møte i [FYLL INN SEKSJON/TEAM/AVDELING]. Den inneholder derfor potensuelt en del muntlige gjentakelser og dårlig setningsoppbygning pga. romakustikk. Rydd opp i teksten og gjør den om til et møtereferat strukturert etter følgende tre faste overskrifter:
1. Hva som ble diskutert (Kort oppsummering)
2. Hva som ble besluttet
3. Aksjonspunkter (Hvem gjør hva, og eventuelle frister)

Transkribert tekst: [Lim inn teksten fra Autotekst her] // Transkripsjon ligger vedlagt [last opp tekstfilen med transkripsjonen]
Møteagenda: [Lim inn agendaen]
```

