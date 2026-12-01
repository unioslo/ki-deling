---
title: SQL / GraphQL-spørringer 
slug: sql-graphql-sporringer
category: Teknisk
level: beginner

applications:
  - Gemini eller GPT UiO

roles:
  - DIG

dataLevel:
  - Grønn
  - Gul

tags:
  - ki
---

# SQL / GraphQL-spørringer 

## Hvordan bruker du det

Du ber modellen lage en ny spørring, forklare en eksisterende eller finne feil i en som ikke virker.

## Verdi

Raskere spørringer og feilsøking, og du slipper å slå opp syntaks. Det er særlig nyttig for spørringer du skriver sjelden.

## Fremgangsmåte

Gi modellen skjemaet eller de relevante typene og tabellene, hva du vil ha ut, og eventuell feilmelding. Be den forklare spørringen linje for linje, slik at du kan kontrollere den. Test alltid spørringen mot et test- eller lesemiljø før den brukes i produksjon.
NB! Ikke lim inn ekte data, passord eller tokens. Skjemastruktur og anonymiserte eksempler er nok.

## Prompt-eksempel

```
Rolle: Du er en erfaren databaseutvikler med god kunnskap om [SQL / GraphQL].

Oppgave: Skriv en spørring som [beskriv hva du vil hente ut].

Skjema/typer:
[lim inn relevant skjema]

Hvis du feilsøker, ligger spørringen og feilmeldingen her:
[spørring]
[feilmelding]

Forklar kort hva spørringen gjør, og pek på eventuelle feil eller ytelsesproblemer.
```

## Utfordring og risiko

Modellen kan finne på felt eller funksjoner som ikke finnes i skjemaet ditt. Kjør derfor aldri skrivende spørringer uten å ha lest dem selv.
