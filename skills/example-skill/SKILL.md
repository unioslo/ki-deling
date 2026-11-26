---
name: example-skill
title: Example skill
slug: example-skill
description: "Example multi-file skill used to verify the Agent Skills packaging pipeline. Use when demonstrating scripts/ bundling, archive creation, or skill discovery via /.well-known/agent-skills/index.json."
domain: general
level: beginner
technical: true
purpose: create
source: other
workArea:
  - development
tags:
  - example
  - scripts
license: MIT
---

# Example Skill

Minimal multi-file skill that verifies the build pipeline end to end: it bundles a
`scripts/` directory, so the build produces a flat `.tar.gz` archive and registers it
in the discovery index with `type: "archive"`.

## When to use

- Demonstrating how bundled scripts are packaged.
- Testing that agents can discover and install skills from this repository.

## Usage

Run the bundled script:

```bash
bash scripts/hello.sh
```

Expected output:

```text
Hello from example-skill!
```
