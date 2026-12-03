---
title: SQL / GraphQL queries
slug: sql-graphql-sporringer
category: Technical
level: beginner

applications:
  - Gemini Chat
  - UiO GPT

tags:
  - ki
---

## How do you use it

You ask the model to write a new query, explain an existing one, or find errors in one that does not work.

## Value

Faster queries and troubleshooting, and you do not have to look up syntax. This is particularly useful for queries you write rarely.

## Procedure

Give the model the schema or the relevant types and tables, what you want to retrieve, and any error message. Ask it to explain the query line by line, so that you can check it. Always test the query against a test or read-only environment before it is used in production.
NB! Do not paste real data, passwords or tokens. The schema structure and anonymised examples are enough.

## Prompt example

```
Role: You are an experienced database developer with good knowledge of [SQL / GraphQL].

Task: Write a query that [describe what you want to retrieve].

Schema/types:
[paste relevant schema]

If you are troubleshooting, the query and the error message are here:
[query]
[error message]

Briefly explain what the query does, and point out any errors or performance problems.
```

## Challenge and risk

The model may invent fields or functions that do not exist in your schema. Therefore never run write queries without having read them yourself.
