---
title: Interpreting poorly worded submitted cases
slug: tolke-darlig-formulerte-innmeldte-saker
category: Text editing
level: beginner

applications:
  - UiO GPT
  - Gemini Chat

tags:
  - ki
---

## How do you use it

You paste in an unclear enquiry and ask the model to interpret what the submitter actually needs.

## Value

Saves time, and in simple cases you avoid having to ask the submitter follow-up questions. You also get a suggested category and urgency level.

## Procedure

Remove names, email addresses, phone numbers and other personal data before you paste. Ask the model to give several possible interpretations and what, if anything, needs to be clarified. Use the answer as a suggestion, and confirm with the submitter if anything is unclear.

## Prompt example

```
Role: You are an experienced case officer in an IT department.

Task: Below is a submitted case that is unclearly worded. Do the following:
1. Briefly describe what the submitter most likely needs
2. Suggest a category and urgency level
3. List what is unclear, and suggest 1–3 follow-up questions
If there are several possible interpretations, list them.

The case (personal data removed):
[paste case]
```

## Challenge and risk

You must remember to remove personal data. The model may misinterpret with great confidence, so use the interpretation as a starting point and not as the definitive answer.
