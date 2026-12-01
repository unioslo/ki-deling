---
title: Canvas API
slug: canvas-api
name: canvas-api
description: "Bruk når en agent må arbeide med UiO Canvas LMS API fra bunnen av, inkludert autentisering med bearer-token, integrasjoner med utviklernøkler, brukerspesifikke tillatelser og sikre arbeidsflyter der man leser før man skriver på `/api/v1`-endepunkter."
category: "Læringsplattform"
status: "beta"           
owner: "Lex Nederbragt" 
uio_system: "Canvas"
domain: platform
level: intermediate
technical: true
purpose: create
source: uio
workArea:
  - office
  - automation
tags:
  - undervisning
  - læringsplattform
  - API
  - integrasjon
  - studentdata
install:
  npm: "npm install @uio-agents/canvas-api"
  skill_id: "canvas-api"
docs_url: "https://github.uio.no/alexajo/agent-skolen" 

---

# Canvas API ved UiO

Bruk denne skillen når du jobber mot Canvas-instansen til UiO:

- nettsted: `https://uio.instructure.com`
- mønster for API-adressen: `https://uio.instructure.com/api/v1`

Behandle tilgangen til Canvas som tilgang med bearertoken knyttet til en bruker. Det betyr i praksis:

- tokenet representerer vanligvis en brukerøkt eller en app-tillatelse med den brukerens rettigheter
- hvilke data du får tilgang til, avhenger av brukerens rolle og rettigheter i Canvas
- for app-integrasjoner gjelder fortsatt scopene som er satt på developer key

Ikke anta at «appen autentiserer seg som seg selv og automatisk ser alle emner». Den antakelsen er feil her.

## Offisiell dokumentasjon

- generell dokumentasjon: `https://developerdocs.instructure.com/services/canvas`
- OAuth: `https://developerdocs.instructure.com/services/canvas/oauth2/file.oauth`
- developer keys: `https://developerdocs.instructure.com/services/canvas/oauth2/file.developer_keys`
- REST API-referanse: `https://developerdocs.instructure.com/services/canvas/resources`

## Autentiseringsmodell

Bruk OAuth2 med en developer key i Canvas.

Dette er riktig modell for applikasjoner som har flere brukere eller skal gjenbrukes. Forvent:

- en klient-ID og en klienthemmelighet knyttet til en developer key
- at brukeren godkjenner tilgangen i Canvas
- tilgangstokener med kort levetid
- håndtering av refresh-token
- scope-begrensninger som er definert på developer key

## Regler for tokenhåndtering

- aldri commit tilgangstokener, klienthemmeligheter, kopierte øktdata eller lokale konfigurasjonsfiler som inneholder dem
- lagre lokale påloggingsopplysninger i en konfigurasjonsfil eller i miljøvariabler
- gjenbruk et tilgangstoken til det utløper
- med OAuth2: forny tokenet i stedet for å starte en ny godkjenningsflyt
- hvis du ikke har et gyldig token, stopp og finn ut om det som mangler er brukergodkjenning, oppsett av developer key eller godkjenning fra institusjonen

## Lokal konfigurasjon

En praktisk konvensjon er en TOML-fil som bare brukeren selv har tilgang til:

- sti: `~/.config/uio-apis.toml`
- eksempel på Canvas-seksjonen:

```toml
[Canvas]
api_token = "<your_api_token>"
endpoint = "https://uio.instructure.com/api/v1"
```

Hvis konfigurasjonsfilen mangler eller feltene er tomme, stopp og spør hvor påloggingsopplysningene skal hentes fra, i stedet for å gjette.

## Tillatelsesmodell

Tilgangen til Canvas har flere lag.

En forespørsel kan feile selv med et gyldig bearertoken hvis:

- brukeren bak tokenet mangler rettigheter i emnet eller kontoen
- developer key mangler nødvendig scope
- institusjonen ikke har aktivert integrasjonen

Ved UiO kan du ikke anta at du kan sette opp developer key selv. Hvis integrasjonen trenger nye scopes eller app-registrering, må Canvas-administratorene ved institusjonen kanskje involveres.

## Mønster for forespørsler

Bruk:

- adressen `https://uio.instructure.com/api/v1`
- headeren `Authorization: Bearer <token>`
- `curl` og `jq` for enkeltstående utforsking og for å bygge opp innholdet i forespørsler

Generell arbeidsflyt:

1. finn ut hvilken autentiseringsmåte som er tilgjengelig
2. bekreft at tokenet er gyldig
3. bekreft at brukeren og integrasjonen har tilgang til ressursen
4. les den eksisterende ressursen før du endrer den
5. gjør endringen
6. kontroller resultatet med en ny GET

Ikke feilsøk endringer i blinde. Les først.

## Finn riktig objekt først

Ved hver ny oppgave starter du med å finne det faktiske objektet du skal jobbe med:

- emne (course)
- modul (module)
- modulelement (module item)
- side (page)
- kunngjøring (announcement)
- oppgave (assignment)
- registrering (enrollment)
- fil (file)

Finn den nøyaktige objekt-IDen eller den stabile adressen før du skriver.

Typisk trygg rekkefølge:

1. hent det relevante overordnede objektet
2. hent samlingen med målobjekter
3. finn den konkrete ressurs-IDen eller sideadressen
4. gjør endringen
5. kontroller den endrede versjonen

## Vanlige lesemønstre

### Emnedata

Bruk emne-endepunktet for de grunnleggende opplysningene om emnet:

```bash
curl -sS -H "Authorization: Bearer $API_KEY" \
  "$API_BASE/courses/{course_id}?include[]=term&include[]=teachers&include[]=total_students"
```

Nyttige felt som ofte returneres:

- `name`
- `course_code`
- `workflow_state`
- `default_view`
- `term`
- `teachers`
- `total_students`

### Sider

List opp sider:

```bash
curl -sS -H "Authorization: Bearer $API_KEY" \
  "$API_BASE/courses/{course_id}/pages?per_page=100"
```

Les gjeldende forside:

```bash
curl -sS -H "Authorization: Bearer $API_KEY" \
  "$API_BASE/courses/{course_id}/front_page"
```

### Moduler

List opp moduler med elementer:

```bash
curl -sS -H "Authorization: Bearer $API_KEY" \
  "$API_BASE/courses/{course_id}/modules?include[]=items&include[]=content_details&per_page=100"
```

### Emneinnstillinger

Nyttig før du endrer startsiden eller kunngjøringer:

```bash
curl -sS -H "Authorization: Bearer $API_KEY" \
  "$API_BASE/courses/{course_id}/settings"
```

## Vanlige skrivemønstre

### Opprett en side

```bash
curl -sS -X POST \
  -H "Authorization: Bearer $API_KEY" \
  --data-urlencode "wiki_page[title]=Velkommen" \
  --data-urlencode "wiki_page[body]=<h1>Velkommen</h1><p>...</p>" \
  --data-urlencode "wiki_page[published]=true" \
  --data-urlencode "wiki_page[editing_roles]=teachers" \
  "$API_BASE/courses/{course_id}/pages"
```

### Oppdater en side

```bash
curl -sS -X PUT \
  -H "Authorization: Bearer $API_KEY" \
  --data-urlencode "wiki_page[title]=Velkommen" \
  --data-urlencode "wiki_page[body]=<h1>Velkommen</h1><p>...</p>" \
  "$API_BASE/courses/{course_id}/pages/velkommen"
```

Viktig: Hvis du endrer tittelen på en side, kan også `url`-sluggen endre seg. Kontroller alltid `url` og `html_url` i svaret etter en oppdatering.

### Gjør en side til forside for emnet

```bash
curl -sS -X PUT \
  -H "Authorization: Bearer $API_KEY" \
  --data-urlencode "wiki_page[front_page]=true" \
  "$API_BASE/courses/{course_id}/pages/velkommen"
```

Sett deretter startvisningen for emnet til forsiden (wiki):

```bash
curl -sS -X PUT \
  -H "Authorization: Bearer $API_KEY" \
  --data-urlencode "course[default_view]=wiki" \
  "$API_BASE/courses/{course_id}"
```

### Opprett en modul

```bash
curl -sS -X POST \
  -H "Authorization: Bearer $API_KEY" \
  --data-urlencode "module[name]=Informasjon om kurset" \
  --data-urlencode "module[published]=true" \
  "$API_BASE/courses/{course_id}/modules"
```

Viktig: Canvas kan returnere den nye modulen med `published: false` selv om du sendte `module[published]=true`. Kontroller svaret, og send en egen `PUT` etterpå om nødvendig.

### Flytt en modul

```bash
curl -sS -X PUT \
  -H "Authorization: Bearer $API_KEY" \
  --data-urlencode "module[position]=1" \
  "$API_BASE/courses/{course_id}/modules/236045"
```

### Legg en side til i en modul

```bash
curl -sS -X POST \
  -H "Authorization: Bearer $API_KEY" \
  --data-urlencode "module_item[type]=Page" \
  --data-urlencode "module_item[page_url]=navigering-i-kurset" \
  --data-urlencode "module_item[published]=true" \
  "$API_BASE/courses/{course_id}/modules/236045/items"
```

Bruk sidens URL-slug, ikke bare tittelen, når du knytter en side til en modul.

### Opprett en kunngjøring

Bruk diskusjons-endepunktet med `is_announcement=true`:

```bash
curl -sS -X POST \
  -H "Authorization: Bearer $API_KEY" \
  --data-urlencode "title=Ny side: Navigering i kurset" \
  --data-urlencode "message=<p>Det er opprettet en ny side ...</p>" \
  --data-urlencode "is_announcement=true" \
  --data-urlencode "published=true" \
  "$API_BASE/courses/{course_id}/discussion_topics"
```

### Planlegg en kunngjøring til senere

Bruk `delayed_post_at` med eksplisitt tidssone:

```bash
curl -sS -X POST \
  -H "Authorization: Bearer $API_KEY" \
  --data-urlencode "title=Ny side: Navigering i kurset" \
  --data-urlencode "message=<p>...</p>" \
  --data-urlencode "is_announcement=true" \
  --data-urlencode "published=true" \
  --data-urlencode "delayed_post_at=2026-04-09T13:00:00+02:00" \
  "$API_BASE/courses/{course_id}/discussion_topics"
```

Viktig:

- Canvas lagrer ofte planlagte publiseringstidspunkter i UTC, for eksempel `2026-04-09T11:00:00Z`
- kontroller at det lagrede UTC-tidspunktet stemmer med ønsket lokal tid
- når brukeren sier «i dag», regn ut datoen ut fra gjeldende lokale dato før du planlegger

## Praktiske råd

- hold forespørslene små og tydelige
- bruk ID-baserte adresser eller kontrollerte side-slugs fremfor antakelser basert på tittel
- regn med paginering på endepunkter som returnerer lister
- les hele feilmeldingen; `401` og `403` betyr ofte forskjellige ting
- sjekk brukerrolle og scope på developer key hver for seg
- for HTML-innhold: send enkel markup og kontroller nøyaktig hva som ble lagret
- regn med at Canvas legger inn skript på kontonivå i lagret HTML for sider og kunngjøringer
- når en arbeidsflyt endrer flere relaterte objekter, kontroller hvert objekt for seg

## Feilsøking

Hvis en forespørsel feiler:

1. sjekk om tokenet er utløpt eller ugyldig
2. sjekk om tokenet tilhører en bruker som faktisk har tilgang
3. sjekk om endepunktet krever et scope som developer key ikke har fått
4. sjekk at emnet, kontoen, objekt-IDen eller side-sluggen er riktig
5. les objektet på nytt før du prøver en endring igjen

Tolk vanlige feil forsiktig:

- `401`: problem med tokenet eller manglende scope for integrasjonen
- `403`: autentisert, men brukeren har ikke lov til å utføre handlingen
- `404`: feil ID, feil slug, skjult objekt eller manglende synlighet

## Foretrukket arbeidsmåte

- behandle tilgangen til Canvas som knyttet til en bruker
- les før du skriver, og kontroller etter at du har skrevet
- hold hemmeligheter utenfor filer som spores i Git
- bruk nøyaktige ID-er for emner, moduler og diskusjoner, og nøyaktige side-slugs
- hvis du står fast på grunn av scopes eller app-registrering, si tydelig fra i stedet for å gjette
