---
name: nettskjema-api
title: nettskjema-api
slug: nettskjema-api
description: "Use when an agent needs to work with the Nettskjema API v3 from scratch, including OAuth 2.1 client-credentials auth, form permissions, form creation, response export, and attachment upload."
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

Use this skill for work against `https://nettskjema.no/api/v3`.

The goal is to let a new agent operate safely without assuming prior repo context.

## Canonical endpoints

- API docs: `https://www.uio.no/tjenester/it/adm-app/nettskjema/hjelp/api-clients-v3.md`
- Swagger: `https://nettskjema.no/apidoc`
- Auth server: `https://authorization.nettskjema.no/`
- API base URL: `https://nettskjema.no/api/v3`

## Operating model

Nettskjema API v3 uses OAuth 2.1 client credentials flow.

The agent authenticates as the API client itself, not as a human user. The practical consequences are:

- you need `client_id` and `client_secret`
- you exchange them for a bearer token
- the bearer token is reused until expiry
- the API client must also have editor access on each target form

## Local credential convention

In this repo, credentials are expected in `~/.config/uio-apis.toml`.

Expected structure:

```toml
[Nettskjema]
client_id = "..."
client_secret = "..."
bearer_token = "..."
expiry_date = "2026-03-27T10:15:00+00:00"
endpoint = "nettskjema.no/api/v3/"
```

Rules:

- never commit secrets or bearer tokens
- prefer config file or environment variables
- reuse the cached bearer token until expired
- do not mint a new token for every request

## Auth workflow

1. Read `client_id`, `client_secret`, cached bearer token, and expiry.
2. If the cached token is still valid, reuse it.
3. If expired or missing, request a new token:

```bash
curl -X POST \
  -u "CLIENT_ID:CLIENT_SECRET" \
  -d "grant_type=client_credentials" \
  "https://authorization.nettskjema.no/oauth2/token"
```

4. Store the new `access_token` and expiry back in the local config.

## Permission model

Before debugging endpoint failures, verify that the API client user has been added as an editor on the form:

- username format: `<client_id>@apiclient`

Without that permission, reads or writes may fail or show incomplete visibility.

If the agent does not have rights to a form, tell the user to add `<client_id>@apiclient` under:

- `Settings > Permissions > Editing permissions`
- UI link pattern: `https://nettskjema.no/user/form/{formId}/settings`

## Request pattern

Use:

- base URL `https://nettskjema.no/api/v3`
- header `Authorization: Bearer <token>`
- `curl` plus `jq -n` for one-off JSON payloads

General workflow:

1. verify auth state
2. verify form permissions
3. read current form state before changing anything
4. perform the write
5. immediately verify with a follow-up GET

Do not assume a write behaved correctly until the read-back confirms it.

## Core read endpoints

- `GET /form/me`
- `GET /form/{formId}/answers`
- `GET /form/{formId}/csv-report?optimize-for-large-data=false`
- `GET /form/{formId}/settings?is-for-create-form=true`
- `GET /form/{formId}/elements`
- `GET /form/submission/attachment/{answerAttachmentId}`

When cloning, repairing, or inspecting a form, fetch both:

- `/form/{formId}/settings?is-for-create-form=true`
- `/form/{formId}/elements`

## Form creation workflow

Create forms with `POST /form`.

The request body accepts:

- `formSettings`
- optionally `elements`

Minimum reliable `formSettings` fields for simple forms:

- `title`
- `formType`
- `languageCode`
- `collectsPersonalData`
- `sensitivePersonalDataCollected`
- `respondentGroup`
- `editors`

Always include both:

- the API client user: `<client_id>@apiclient`
- the human owner, in the form `username@uio.no`. Ask for the owner's username is necessary.

If `editors` are omitted, the API client may become the sole editor.

After creation:

1. capture the returned form id
2. read back `GET /form/{formId}/elements`
3. confirm the resulting structure matches the intended form

## Form update constraints

Use `PATCH /form/{formId}/settings` for settings-level changes.

Do not assume there is a documented general endpoint for editing form structure in place. The safe working assumption is:

- settings can be patched
- structure should be treated as read-only unless the live API clearly supports the intended change
- replacing the form may be simpler than mutating it

If a form must be replaced because the structure cannot be edited safely:

1. rename the old form to `slettmeg - <original title>`
2. use `PATCH /form/{formId}/settings` for the rename
3. create the replacement form
4. verify the replacement with `GET /form/{formId}/elements`

## Date handling caveat

Do not assume Nettskjema behaves like a general scheduler.

Important rule:

- `openTo` without `openFrom` is rejected

If the goal is "open now and close later", set both:

- `openFrom`
- `openTo`

If a user asks for a future opening pattern, call out that this may not behave as expected and verify carefully.

## Attachment upload workflow

Attachment upload is a two-step process.

1. Submit the form with `POST /form/{formId}/submission`
2. Read `submissionId` and `attachmentToken` from the response
3. Upload the file with `PUT /form/submission/{submissionId}/attachment`
4. Include header `X-nettskjema-attachment-token: <attachmentToken>`

Without that header, the upload will fail.

## Conditional follow-up questions

To show a dependent question only when a specific answer option was chosen:

1. give the source question an `externalElementId`
2. give the relevant answer option an `externalAnswerOptionId`
3. set `answerOptionsVisibilityFilter` on the dependent question with that pair

After creation, always verify by reading back `GET /form/{formId}/elements`.

## Failure triage

If a request fails:

1. check whether the bearer token is missing or expired
2. check whether `<client_id>@apiclient` has editor access on the form
3. check the live Swagger schema and example payloads
4. read the current form settings and elements before trying another write
5. prefer creating a disposable probe form if the behavior is unclear

## Preferred style

- keep secrets out of tracked files
- verify every write with a GET
- treat returned payloads and live schemas as the source of truth
