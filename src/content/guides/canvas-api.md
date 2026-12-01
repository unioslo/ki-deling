---
title: "Canvas API"
slug: canvas-api
summary: "Hvordan du lager et tilgangsnøkkel i Canvas og klargjør datamaskinen før du bruker skillen."
tags:
  - oppsett
  - api
---

### 1. Sett opp API-tilgang

1. Logg inn i Canvas og gå til **Innstillinger** for din bruker.
2. Under **Godkjente integrasjoner** klikker du på **+ Nytt tilgangsnøkkel**.
3. Under **Formål** skriver du for eksempel `min_agent`.
4. Legg inn en utløpsdato. Tidligere var dette valgfritt, men nå ser det ut til å være påkrevd, og tokenet kan vare i høyst 90 dager.
5. **Viktig:** Kopier tilgangsnøkkelen på neste side med én gang, for det vises bare denne ene gangen. Lagre det midlertidig et trygt sted, og behandle det som et passord. Du trenger tilgangsnøkkelen du nettopp laget i neste steg.

### 2. Klargjør datamaskinen

Opprett mappen `.config` i hjemmekatalogen dersom den ikke finnes. Opprett deretter filen `uio-apis.toml` i denne mappen dersom den ikke finnes.

- Windows: `C:\Users\BRUKERNAVN\.config\uio-apis.toml`
- macOS: `~/.config/uio-apis.toml`

```toml
[Canvas]
api_token = "<tilgangsnokkel>"
endpoint = "https://uio.instructure.com/api/v1"
expiry_date = "<yyyy-mm-dd>"
```

Erstatt `<ytilgangsnokkel>` med tilgangsnøkkelen din og `<yyyy-mm-dd>` med utløpsdatoen.

> **Merk:** Enkelte programmer legger automatisk til `.txt` i filnavnet, slik at filen blir hetende `uio-apis.toml.txt`. Kontroller at filen heter nøyaktig `uio-apis.toml`.
