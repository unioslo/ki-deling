---
title: Nettskjema API
slug: nettskjema-api
summary: "Hvordan få tilgang til Nettskjema API v3 — OAuth 2.1-oppsett, API-nøkler, og forberedelser før du bruker skillen."
tags:
  - oppsett
  - api
---

### 1. Opprett en API-klient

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

### 2. Gi API-klienten tilgang til skjemaene

For hvert skjema agenten skal kunne lese eller redigere:

1. Åpne skjemainnstillingene i nettskjema.no.
2. Legg til API-klientens brukernavn (`your_client_id@apiclient`) som bruker med redigeringsrettigheter.

### 3. Lagre API-opplysningene lokalt

Opprett mappen `.config` i hjemmekatalogen dersom den ikke finnes. Opprett deretter filen `uio-apis.toml`.

- Windows: `C:\Users\BRUKERNAVN\.config\uio-apis.toml`
- macOS: `~/.config/uio-apis.toml`

```toml
[Nettskjema]
client_id = "<your_client_id>"
client_secret = "<your_client_secret>"
bearer_token = "dummy_bearer_token"
expiry_date = "<yyyy-mm-dd>"
endpoint = "nettskjema.no/api/v3/"
```

Erstatt `<your_client_id>`, `<your_client_secret>` og `<yyyy-mm-dd>` med dine verdier.

> **Merk:** Enkelte programmer legger automatisk til `.txt` i filnavnet. Kontroller at filen heter nøyaktig `uio-apis.toml`, ikke `uio-apis.toml.txt`.
