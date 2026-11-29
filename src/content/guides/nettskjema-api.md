---
title: Nettskjema API
slug: nettskjema-api
summary: "Hvordan få tilgang til Nettskjema API v3 — OAuth 2.1-oppsett, API-nøkler, og forberedelser før du bruker ferdigheten."
tags:
  - oppsett
  - api
---

# Kom i gang med Nettskjema API

Følg stegene i denne rekkefølgen: **1. Gjør oppsettet → 2. Last ned og installer ferdigheten → 3. Start en ny samtale med agenten.**

## 1. Oppsett: Opprett API-klient og legg inn tilganger

### 1.1 Opprett en API-klient

Følg UiOs dokumentasjon for `Nettskjema` API v3:

1. Logg inn på `authorization.nettskjema.no`.
2. Velg **Register client**.
3. Gi klienten et beskrivende navn, for eksempel "[ditt navn]s agent". Navnet vises i skjemainnstillingene.
4. Kopier `clientSecret` med én gang. Den vises bare nå og skal behandles som et passord.
5. Ta vare på disse opplysningene:
   - `client_id`
   - `client_secret`
   - brukernavnet til API-klienten

> **Viktig:** API-klienten utløper etter ett år. Ikke legg `client_secret` eller bearertoken i kode, Git eller delte dokumenter.

### 1.2 Gi API-klienten tilgang til skjemaene

For hvert skjema agenten skal kunne lese eller redigere:

1. Åpne skjemainnstillingene i nettskjema.no.
2. Legg til API-klientens brukernavn (`your_client_id@apiclient`) som bruker med redigeringsrettigheter.

### 1.3 Lagre API-opplysningene lokalt

Opprett mappen `.config` i hjemmekatalogen dersom den ikke finnes. Opprett deretter filen `uio-apis.toml`.

- Windows: `C:\Users\USERNAME\.config\uio-apis.toml`
- macOS: `~/.config/uio-apis.toml`

```toml
[Nettskjema]
client_id = "<your_client_id>"
client_secret = "<your_client_secret>"
bearer_token = "dummy_bearer_token"
expiry_date = "<yyyy-dd-mm>"
endpoint = "nettskjema.no/api/v3/"
```

Erstatt `<your_client_id>`, `<your_client_secret>` og `<yyyy-dd-mm>` med dine verdier.

> **Note:** Enkelte programmer legger automatisk til `.txt` i filnavnet. Kontroller at filen heter nøyaktig `uio-apis.toml`, ikke `uio-apis.toml.txt`.

## 2. Last ned og installer ferdigheten

Når oppsettet over er ferdig:

1. Gå tilbake til Nettskjema API-kortet og velg **2. Last ned**. Dette laster ned en ZIP-fil med `SKILL.md`.
2. Pakk ut ZIP-filen.
3. Plasser `SKILL.md` i mappen `.agents/skills/nettskjema-api`. Opprett mappene dersom de ikke finnes.
   - Windows: `C:\Users\USERNAME\.agents\skills\nettskjema-api\SKILL.md`
   - macOS: `~/.agents/skills/nettskjema-api/SKILL.md`

## 3. Bruk ferdigheten i agenten

1. Start en **ny samtale** med agenten, etter at `SKILL.md` er lagt på plass.
2. Aktiver ferdigheten ved å skrive `/nettskjema` og velge **nettskjema-api** eller **Nettskjema API**.
3. Beskriv hva du vil gjøre, for eksempel: "List de fem sist endrede skjemaene mine" eller "Opprett et nytt skjema med disse spørsmålene: ...".
4. Agenten leser `uio-apis.toml`, bruker den eksisterende tokenen når den fortsatt er gyldig, og henter en ny token ved behov.

> **Tips:** Velg **3. Les ferdighet** på kortet dersom du vil se hva agenten kan gjøre og hvilke sikkerhetsregler den følger.

## 4. Test oppsettet

Be agenten om å liste de sist endrede skjemaene dine. Hvis dette virker, er både tilgangene, den lokale konfigurasjonen og ferdigheten installert riktig.

