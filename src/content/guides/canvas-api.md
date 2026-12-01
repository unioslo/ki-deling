---
title: "Canvas API"
slug: canvas-api
summary: "Hvordan få tilgang til Canvas API v3 — OAuth 2.1-oppsett, API-nøkler, og forberedelser før du bruker skillen."
tags:
  - oppsett
  - api
---

### 1. Setting up API access

- Log in to Canvas and visit your account’s Settings page
- Under ’Aproved Integrations”, click on “+ New Access Token”
- Under ‘Purpose, use for example ’my_agent’
- If required, add an expiration date. This used to be not needed but currently, it seems to be mandatory, with a maximum experation after 90 days.
- IMPORTANT On the next page, copy the Token as it will dissapear; temporarily save it somewhere safe. Treat this as a password.
- You will need:
    - The API token you just generated

### 2. Preparing your computer

You should have a folder in your home area called .config, create the folder if it does not exist yet. In this folder, you will need a file called uio-apis.toml, create it if necessary.

> **Note:**
Depending on the program you use to create the file, the filename may be different than you intend. For example, the program may append .txt so that it becomes uio-apis.toml.txt. Make sure you adjust the filename to uio-apis.toml if this happens.

```toml
[Canvas]
api_token = "<your_api_token>"
endpoint = "https://uio.instructure.com/api/v1"
expiry_date = "<yyyy-dd-mm>"
```

Replace `<your_api_token>` with your API token value and `<yyyy-dd-mm>` with the appropriate expiration date
