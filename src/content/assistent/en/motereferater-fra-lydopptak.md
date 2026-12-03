---
title: Meeting minutes (from audio recording)
slug: motereferater-fra-lydopptak
category: Text editing
level: beginner

applications:
  - Autotekst
  - Gemini Chat

tags:
  - ki
---

## How do you use it

Record the meeting on your computer, upload it to Autotekst, remove any red data from the transcription, then ask UiO GPT or Gemini to create meeting minutes based on the transcription and the meeting agenda.

## Value

More user-friendly minutes

## Challenge and risk

You must remember to remove any red data before uploading to a model

## Procedure

Record the audio in the meeting (remember to get explicit consent from everyone!). Load the audio file into UiO's Autotekst service (runs locally, approved for red data). Afterwards, paste the finished transcription into Gemini to create action points.
Tip: feel free to include the meeting agenda as well
NB! Do not include personal data, and remember to remove it from texts that will be uploaded to models we cannot use for red data

## Prompt example

```
Role: You are a structured and accurate meeting secretary.

Task: The text below is a raw transcription from a meeting in [FILL IN SECTION/TEAM/DEPARTMENT]. It may therefore contain a lot of spoken repetition and poor sentence structure due to room acoustics. Clean up the text and turn it into meeting minutes structured under the following three fixed headings:
1. What was discussed (brief summary)
2. What was decided
3. Action points (who does what, and any deadlines)

Transcribed text: [Paste the text from Autotekst here] // The transcription is attached [upload the text file with the transcription]
Meeting agenda: [Paste the agenda]
```
