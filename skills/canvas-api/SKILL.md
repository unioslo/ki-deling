---
title: canvas-api
slug: canvas-api
name: uio-canvas-api
description: "Use when an agent needs to work with the UiO Canvas LMS API from scratch, including bearer-token auth, developer-key integrations, user-scoped permissions, and safe read-before-write workflows on /api/v1 endpoints."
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

# UiO Canvas API

Use this skill for work against the UiO Canvas instance:

- base site: `https://uio.instructure.com`
- API base pattern: `https://uio.instructure.com/api/v1`

Treat Canvas access as user-scoped bearer-token access. In practice, that means:

- the token usually represents a user session or app grant with that user's permissions
- the accessible data depends on that user's Canvas role and permissions
- for app integrations, developer-key scopes still matter

Do not assume "the app authenticates as itself and automatically sees all courses". That assumption is wrong here.

## Canonical docs

- general docs: `https://developerdocs.instructure.com/services/canvas`
- OAuth docs: `https://developerdocs.instructure.com/services/canvas/oauth2/file.oauth`
- developer key docs: `https://developerdocs.instructure.com/services/canvas/oauth2/file.developer_keys`
- REST API reference root: `https://developerdocs.instructure.com/services/canvas/resources`

## Auth model

Use OAuth2 with a Canvas developer key.

This is the correct model for multi-user or reusable applications. Expect:

- a client id and client secret tied to a developer key
- user authorization in Canvas
- short-lived access tokens
- refresh-token handling
- scope restrictions defined on the developer key


## Token handling rules

- never commit access tokens, client secrets, copied session data, or local config files containing them
- store local credentials in config or environment variables
- reuse an access token until expiry
- if using OAuth2, refresh the token rather than forcing a new authorization flow
- if no valid token is available, stop and identify whether the missing piece is user authorization, developer-key setup, or institutional approval

## Local config convention

In this repo, a practical local convention is a user-only JSON config file such as:

- path: `~/.config\uio-apis.toml`
- Canvas section example:

```toml
[Canvas]
api_token = "<your_api_token>"
endpoint = "https://uio.instructure.com/api/v1"
```

If the config file is missing or the fields are empty, stop and ask for the correct credential source instead of guessing.

## Permission model

Canvas access is layered.

A request can fail even with a valid bearer token if:

- the user behind the token lacks permission in the target course or account
- the developer key does not have the required scope
- the integration has not been enabled by the institution

For UiO specifically, do not assume developer-key setup is self-service. If the integration needs new scopes or app registration, institutional Canvas administrators may need to be involved.

## Request pattern

Use:

- base URL `https://uio.instructure.com/api/v1`
- header `Authorization: Bearer <token>`
- `curl` plus `jq` for one-off exploration and payload construction

General workflow:

1. determine which auth mode is available
2. confirm the token is valid
3. confirm the user and integration have access to the target resource
4. read the existing resource before changing it
5. perform the write
6. verify with a follow-up GET

Do not debug writes blind. Read first.

## First-step discovery pattern

For any new task, start by identifying the real target object:

- course
- module
- module item
- page
- announcement
- assignment
- enrollment
- file

Then find the exact object id or stable URL before writing.

Typical safe sequence:

1. fetch the relevant parent object
2. fetch the target object collection
3. identify the specific resource id or page URL
4. perform the mutation
5. verify the changed representation

## Common read patterns

### Course metadata

Use the course endpoint for the basic course record:

```bash
curl -sS -H "Authorization: Bearer $API_KEY" \
  "$API_BASE/courses/{course_id}?include[]=term&include[]=teachers&include[]=total_students"
```

Useful fields commonly returned:

- `name`
- `course_code`
- `workflow_state`
- `default_view`
- `term`
- `teachers`
- `total_students`

### Pages

List pages:

```bash
curl -sS -H "Authorization: Bearer $API_KEY" \
  "$API_BASE/courses/{course_id}/pages?per_page=100"
```

Read the current front page:

```bash
curl -sS -H "Authorization: Bearer $API_KEY" \
  "$API_BASE/courses/{course_id}/front_page"
```

### Modules

List modules with items:

```bash
curl -sS -H "Authorization: Bearer $API_KEY" \
  "$API_BASE/courses/{course_id}/modules?include[]=items&include[]=content_details&per_page=100"
```

### Course settings

Useful before changing home-page behavior or announcements:

```bash
curl -sS -H "Authorization: Bearer $API_KEY" \
  "$API_BASE/courses/{course_id}/settings"
```

## Common write patterns

### Create a page

```bash
curl -sS -X POST \
  -H "Authorization: Bearer $API_KEY" \
  --data-urlencode "wiki_page[title]=Velkommen" \
  --data-urlencode "wiki_page[body]=<h1>Velkommen</h1><p>...</p>" \
  --data-urlencode "wiki_page[published]=true" \
  --data-urlencode "wiki_page[editing_roles]=teachers" \
  "$API_BASE/courses/{course_id}/pages"
```

### Update a page

```bash
curl -sS -X PUT \
  -H "Authorization: Bearer $API_KEY" \
  --data-urlencode "wiki_page[title]=Velkommen" \
  --data-urlencode "wiki_page[body]=<h1>Velkommen</h1><p>...</p>" \
  "$API_BASE/courses/{course_id}/pages/velkommen"
```

Important: changing a page title can also change the page `url` slug. Always verify the returned `url` and `html_url` after an update.

### Set a page as the course front page

```bash
curl -sS -X PUT \
  -H "Authorization: Bearer $API_KEY" \
  --data-urlencode "wiki_page[front_page]=true" \
  "$API_BASE/courses/{course_id}/pages/velkommen"
```

Then set the course home view to the wiki/front page:

```bash
curl -sS -X PUT \
  -H "Authorization: Bearer $API_KEY" \
  --data-urlencode "course[default_view]=wiki" \
  "$API_BASE/courses/{course_id}"
```

### Create a module

```bash
curl -sS -X POST \
  -H "Authorization: Bearer $API_KEY" \
  --data-urlencode "module[name]=Informasjon om kurset" \
  --data-urlencode "module[published]=true" \
  "$API_BASE/courses/{course_id}/modules"
```

Important: Canvas may still return the new module with `published: false` even if `module[published]=true` was provided. Verify the response and issue an explicit follow-up `PUT` if needed.

### Reposition a module

```bash
curl -sS -X PUT \
  -H "Authorization: Bearer $API_KEY" \
  --data-urlencode "module[position]=1" \
  "$API_BASE/courses/{course_id}/modules/236045"
```

### Add a page to a module

```bash
curl -sS -X POST \
  -H "Authorization: Bearer $API_KEY" \
  --data-urlencode "module_item[type]=Page" \
  --data-urlencode "module_item[page_url]=navigering-i-kurset" \
  --data-urlencode "module_item[published]=true" \
  "$API_BASE/courses/{course_id}/modules/236045/items"
```

Use the page URL slug, not only the title, when attaching a page to a module.

### Create an announcement

Use the discussions endpoint with `is_announcement=true`:

```bash
curl -sS -X POST \
  -H "Authorization: Bearer $API_KEY" \
  --data-urlencode "title=Ny side: Navigering i kurset" \
  --data-urlencode "message=<p>Det er opprettet en ny side ...</p>" \
  --data-urlencode "is_announcement=true" \
  --data-urlencode "published=true" \
  "$API_BASE/courses/{course_id}/discussion_topics"
```

### Schedule an announcement for later

Use `delayed_post_at` with an explicit offset:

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

Important:

- Canvas often stores delayed publish times in UTC, for example `2026-04-09T11:00:00Z`
- verify that the stored UTC time matches the intended local time
- when the user says "today", resolve it against the current local date before scheduling

## Practical operational guidance

- keep requests small and explicit
- prefer id-based URLs or verified page slugs over title-based assumptions
- expect pagination on list endpoints
- inspect full error bodies; `401` and `403` often mean different things
- treat user role and developer-key scope as separate checks
- for HTML content, send concise markup and verify the exact stored body afterward
- expect Canvas to inject account-level scripts into stored page and announcement HTML
- when a workflow changes multiple related objects, verify each object separately

## Failure triage

If a request fails:

1. check whether the token is expired or invalid
2. check whether the token is scoped to someone who actually has access
3. check whether the endpoint requires a scope not granted to the developer key
4. check whether the target course, account, object id, or page slug is correct
5. read the current object again before retrying a write

Interpret common failures conservatively:

- `401`: token problem or missing integration scope
- `403`: authenticated, but the user is not allowed to perform that action
- `404`: wrong id, wrong slug, hidden object, or insufficient visibility

## Preferred style

- treat Canvas access as user-scoped
- read before write and verify after write
- keep secrets out of tracked files
- use exact course ids, module ids, discussion ids, and page slugs
- when blocked on scopes or app registration, surface that clearly instead of guessing