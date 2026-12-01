---
title: Tolke dårlig formulerte innmeldte saker
slug: tolke-darlig-formulerte-innmeldte-saker
category: Tekstbehandling
level: beginner

applications:
  - UiO GPT
  - Gemini

roles:
  - Alle

dataLevel:
  - Gul

tags:
  - ki
---

# Tolke dårlig formulerte innmeldte saker

## Hvordan bruker du det

Du limer inn en uklar henvendelse og ber modellen tolke hva innmelder egentlig trenger.

## Verdi

Sparer tid, og du slipper å stille oppfølgingsspørsmål til innmelder i enkle tilfeller. Du får også et forslag til kategori og hastegrad.

## Fremgangsmåte

Fjern navn, e-postadresser, telefonnumre og andre personopplysninger før du limer inn. Be modellen oppgi flere mulige tolkninger og hva som eventuelt må avklares. Bruk svaret som et forslag, og bekreft med innmelder hvis noe er uklart.

## Prompt-eksempel

```
Rolle: Du er en erfaren saksbehandler i en IT-avdeling.

Oppgave: Under er en innmeldt sak som er uklart formulert. Gjør følgende:
1. Beskriv kort hva innmelder mest sannsynlig trenger
2. Foreslå kategori og hastegrad
3. List opp hva som er uklart, og foreslå 1–3 oppfølgingsspørsmål
Hvis det finnes flere mulige tolkninger, list dem opp.

Saken (personopplysninger er fjernet):
[lim inn sak]
```

## Utfordring og risiko

Må huske å fjerne persondata. Modellen kan tolke feil med stor sikkerhet, så bruk tolkningen som et utgangspunkt og ikke som fasit.
