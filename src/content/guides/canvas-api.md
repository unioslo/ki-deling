---
title: "Canvas API"
slug: canvas-api
summary: "Hvordan få tilgang til Canvas API v3 — OAuth 2.1-oppsett, API-nøkler, og forberedelser før du bruker ferdigheten."
tags:
  - oppsett
  - api
---

# Interacting with Canvas

## Setting up API access

- Log in to Canvas and visit your account’s Settings page
- Under ’Aproved Integrations”, click on “+ New Access Token”
- Under ‘Purpose, use for example ’my_agent’
- If required, add an expiration date. This used to be not needed but currently, it seems to be mandatory, with a maximum experation after 90 days.
- IMPORTANT On the next page, copy the Token as it will dissapear; temporarily save it somewhere safe. Treat this as a password.
- You will need:
    - The API token you just generated

## Preparing your computer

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


## Using the Canvas API

To ‘teach’ you agentic application to interact with Nettskjema, you can use a so-called ‘Skill’ file. These type of text files are widely used to instruct agents, and can be shared so other don’t have to ‘reinvent the wheel’. For more information about agentic AI and skills, see the page on skills.

To use the provided canvas-api/SKILL.md file:

- download the raw file (look for the download button at the top of the text)
- place it in `.agents/skills/uio-canvas-api` (create the .agents/skills/ folder if it does not exist yet)
    - on Windows, the standard file path is `C:\Users\"USERNAME"\.agents\skills\uio-canvas-api/SKILL.md`
    - on Mac OS it is `~/.agents/skills/uio-canvas-api/SKILL.md`.
- with your agent, start a new converstion and point it to this file. Usually, this can be done by typing /canvas, and selecting uio-canvas-api or UiO Canvas API.

Alternatively, point your agent to your uio-apis.toml file and the API documentation, and ask it to figure things out for itself.
Testing your setup

You can for example ask your agent to list your active courses.
