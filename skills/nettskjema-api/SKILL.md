---
name: nettskjema-api
title: Nettskjema API
slug: nettskjema-api
description: "Bruk når en agent skal jobbe med Nettskjema API v3 fra bunnen av, inkludert autentisering med OAuth 2.1 client credentials, skjematillatelser, opprettelse av skjema, eksport av svar og opplasting av vedlegg."
domain: platform
level: intermediate
technical: true
purpose: create
source: uio
workArea:
  - office
  - automation
tags: []
---

# Nettskjema API v3

Bruk denne skillen når du jobber mot `https://nettskjema.no/api/v3`.

Målet er at en ny agent skal kunne jobbe trygt uten å kjenne repositoriet fra før.

## Offisielle adresser

- API-dokumentasjon: `https://www.uio.no/tjenester/it/adm-app/nettskjema/hjelp/api-clients-v3.md`
- Swagger: `https://nettskjema.no/apidoc`
- Autorisasjonsserver: `https://authorization.nettskjema.no/`
- API-adresse: `https://nettskjema.no/api/v3`

## Slik fungerer det

Nettskjema API v3 bruker OAuth 2.1 med client credentials-flyt.

Agenten autentiserer seg som API-klienten selv, ikke som en person. Det betyr i praksis:

- du trenger `client_id` og `client_secret`
- du bytter dem mot et bearertoken
- bearertokenet gjenbrukes til det utløper
- API-klienten må også ha redigeringstilgang til hvert skjema den skal jobbe med

## Lokale påloggingsopplysninger

Påloggingsopplysningene skal ligge i `~/.config/uio-apis.toml`.

Forventet struktur:

```toml
[Nettskjema]
client_id = "..."
client_secret = "..."
bearer_token = "..."
expiry_date = "2026-03-27T10:15:00+00:00"
endpoint = "nettskjema.no/api/v3/"
```

Regler:

- aldri commit hemmeligheter eller bearertokener
- bruk helst konfigurasjonsfil eller miljøvariabler
- gjenbruk det lagrede bearertokenet til det utløper
- ikke lag et nytt token for hver forespørsel

## Autentisering

1. Les `client_id`, `client_secret`, lagret bearertoken og utløpstidspunkt.
2. Hvis det lagrede tokenet fortsatt er gyldig, gjenbruk det.
3. Hvis det er utløpt eller mangler, be om et nytt token:

```bash
curl -X POST \
  -u "CLIENT_ID:CLIENT_SECRET" \
  -d "grant_type=client_credentials" \
  "https://authorization.nettskjema.no/oauth2/token"
```

4. Lagre det nye `access_token` og utløpstidspunktet i den lokale konfigurasjonen.

## Tillatelser

Før du feilsøker feil fra et endepunkt, sjekk at API-klientens bruker er lagt til som redaktør på skjemaet:

- brukernavnformat: `<client_id>@apiclient`

Uten denne tillatelsen kan lesing eller skriving feile, eller du ser bare deler av innholdet.

Hvis agenten ikke har rettigheter til et skjema, be brukeren legge til `<client_id>@apiclient` under:

- `Settings > Permissions > Editing permissions` i skjemainnstillingene
- adressemønster i nettleseren: `https://nettskjema.no/user/form/{formId}/settings`

## Mønster for forespørsler

Bruk:

- adressen `https://nettskjema.no/api/v3`
- headeren `Authorization: Bearer <token>`
- `curl` og `jq -n` for enkeltstående JSON-forespørsler

Generell arbeidsflyt:

1. kontroller autentiseringen
2. kontroller tillatelsene på skjemaet
3. les gjeldende tilstand for skjemaet før du endrer noe
4. gjør endringen
5. kontroller resultatet med en ny GET med én gang

Ikke anta at en endring gikk som den skulle før du har lest den tilbake.

## Viktige endepunkter for lesing

- `GET /form/me`
- `GET /form/{formId}/answers`
- `GET /form/{formId}/csv-report?optimize-for-large-data=false`
- `GET /form/{formId}/settings?is-for-create-form=true`
- `GET /form/{formId}/elements`
- `GET /form/submission/attachment/{answerAttachmentId}`

Når du kopierer, reparerer eller undersøker et skjema, hent begge disse:

- `/form/{formId}/settings?is-for-create-form=true`
- `/form/{formId}/elements`

## Opprette skjema

Opprett skjemaer med `POST /form`.

Forespørselen kan inneholde:

- `formSettings`
- eventuelt `elements`

Felt i `formSettings` som minst bør være med for enkle skjemaer:

- `title`
- `formType`
- `languageCode`
- `collectsPersonalData`
- `sensitivePersonalDataCollected`
- `respondentGroup`
- `editors`

Ta alltid med begge disse i `editors`:

- API-klientens bruker: `<client_id>@apiclient`
- personen som eier skjemaet, på formen `brukernavn@uio.no`. Spør etter eierens brukernavn om nødvendig.

Hvis du utelater `editors`, kan API-klienten bli eneste redaktør.

Etter at skjemaet er opprettet:

1. ta vare på skjema-IDen som returneres
2. les tilbake med `GET /form/{formId}/elements`
3. bekreft at strukturen er slik du ville ha den

## Begrensninger ved oppdatering

Bruk `PATCH /form/{formId}/settings` for endringer i innstillingene.

Ikke anta at det finnes et dokumentert, generelt endepunkt for å endre strukturen i et eksisterende skjema. Det trygge utgangspunktet er:

- innstillinger kan endres med PATCH
- strukturen bør regnes som skrivebeskyttet, med mindre APIet tydelig støtter endringen du vil gjøre
- det kan være enklere å erstatte skjemaet enn å endre det

Hvis et skjema må erstattes fordi strukturen ikke kan endres trygt:

1. gi det gamle skjemaet nytt navn: `slettmeg - <opprinnelig tittel>`
2. bruk `PATCH /form/{formId}/settings` til å endre navnet
3. opprett det nye skjemaet
4. kontroller det nye skjemaet med `GET /form/{formId}/elements`

## Datoer

Ikke anta at Nettskjema fungerer som et generelt planleggingsverktøy.

Viktig regel:

- `openTo` uten `openFrom` blir avvist

Hvis målet er «åpent nå og stenger senere», sett begge:

- `openFrom`
- `openTo`

Hvis brukeren vil at skjemaet skal åpne på et senere tidspunkt, si fra om at dette kanskje ikke fungerer som forventet, og kontroller nøye.

## Opplasting av vedlegg

Opplasting av vedlegg skjer i to steg.

1. Send inn skjemaet med `POST /form/{formId}/submission`
2. Les `submissionId` og `attachmentToken` fra svaret
3. Last opp filen med `PUT /form/submission/{submissionId}/attachment`
4. Ta med headeren `X-nettskjema-attachment-token: <attachmentToken>`

Uten denne headeren feiler opplastingen.

## Betingede oppfølgingsspørsmål

Slik viser du et oppfølgingsspørsmål bare når et bestemt svaralternativ er valgt:

1. gi spørsmålet det avhenger av en `externalElementId`
2. gi det aktuelle svaralternativet en `externalAnswerOptionId`
3. sett `answerOptionsVisibilityFilter` på oppfølgingsspørsmålet med dette paret

Kontroller alltid etterpå ved å lese tilbake med `GET /form/{formId}/elements`.

## Feilsøking

Hvis en forespørsel feiler:

1. sjekk om bearertokenet mangler eller er utløpt
2. sjekk om `<client_id>@apiclient` har redigeringstilgang til skjemaet
3. sjekk det gjeldende Swagger-skjemaet og eksemplene der
4. les gjeldende innstillinger og elementer for skjemaet før du prøver en ny endring
5. lag gjerne et testskjema du kan slette, hvis det er uklart hvordan APIet oppfører seg

## Foretrukket arbeidsmåte

- hold hemmeligheter utenfor filer som spores i Git
- kontroller hver endring med en GET
- stol på svarene og de gjeldende skjemaene fra APIet, ikke på antakelser
