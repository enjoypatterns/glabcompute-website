---
title: Patterns
client: glabCompute product
kind: Mobile application
year: 2026
order: 2
featured: true
scope: Design, build, website, App Store release
summary: A private health and mood journal for iPhone that looks for what tends to go together, like short nights and next-day headaches.
description: Patterns is a private health and mood journal for iPhone. Log how you feel and what you do, and see what tends to go together. Built by glabCompute.
metric_value: "3 days"
metric_label: How far apart it looks for links
app_store_url: https://apps.apple.com/app/patterns-mood-health-log/id6849206708
website_url: https://enjoypatterns.com
tags: [Swift, SwiftUI, Swift Charts, CryptoKit, CloudKit, HealthKit, WeatherKit, App Intents, WidgetKit]
---

## The problem

Some links are hard to see from the inside. A headache on Thursday may have
more to do with Tuesday night's sleep than with anything that happened on
Thursday. Keeping a diary helps, but someone still has to read it back and spot
the connection, and a health diary is also one of the most personal things a
phone can hold. Patterns had to do the looking without anyone else seeing the
journal.

## What we built

People make a tracker for anything they want to follow, such as a feeling, a
symptom, a habit or a medicine, and give it the details that matter: a scale, a
choice, a duration, a place. Logging takes a few taps, and each entry becomes a
coloured dot on the calendar.

- **Insights.** The app looks for things that happen together on the same day or
  up to three days apart, along with trends and busier weekdays or times of day.
  Each finding is a plain sentence that opens the chart behind it.
- **Before & after.** Pick a day, such as the start of a new medicine, and
  compare how things looked on each side.
- **Starting points.** Twelve ready-made ideas, from migraines to sleep, for
  anyone who isn't sure what to track.
- **A report for the doctor.** A PDF of the dates and trackers the person
  chooses, made on the iPhone.
- **Other people too.** Notes about a child or a parent are kept apart from your
  own.
- **Optional imports.** Sleep, steps, period days and more from Apple Health,
  and daily weather, including changes in air pressure.

## Careful with coincidences

Compare enough things and some will line up by chance. Patterns runs a
statistical test on each link it considers, then corrects for how many it
checked (the Benjamini–Hochberg procedure), which keeps most coincidences out
of a growing journal. If nothing stands out, it says so. What it does show is
described as a link, never as a cause or a diagnosis.

## How it is secured

- Every tracker, entry and attachment is encrypted on the iPhone with
  AES-256-GCM under a random 256-bit key. If there's a password, it protects
  that key through PBKDF2 with 600,000 rounds.
- There's no account and no Patterns server. Every connection, from Apple Health
  to iCloud, starts switched off, and an activity log inside the journal records
  each time one is used.
- iCloud sync, if turned on, uploads only encrypted records to the person's own
  private iCloud database.
- Entries can be added with Siri or a widget while the journal is locked. Each
  one is sealed with a public key and can only be read once the journal is
  unlocked.

## Business model

Free, with every feature included, no ads and no subscription. There's an
optional tip jar, and tips don't unlock anything.

## Result

A shipped iPhone app for iOS 17 and later, written without third-party
libraries and covered by more than 140 automated tests. glabCompute also
designed and built [enjoypatterns.com](https://enjoypatterns.com), with
[ideas for what to track](https://enjoypatterns.com/uses/), a
[blog](https://enjoypatterns.com/blog/) and a
[plain-language privacy page](https://enjoypatterns.com/privacy/).

Want an iPhone app like this? Read about our
[mobile app development](/services/mobile-app-development/) service.
