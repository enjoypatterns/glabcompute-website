---
title: Nousoma
client: glabCompute product
kind: Mobile application
year: 2026
order: 4
featured: true
scope: Design, build, website, App Store release
summary: An app blocker and routine builder for iPhone. Locked apps open after a short task, such as push-ups counted by the camera or a chess puzzle.
description: Nousoma is an iPhone app blocker and routine builder. Apps stay locked until you finish a short task, like push-ups counted by the camera. Built by glabCompute.
metric_value: "5"
metric_label: Exercises counted by the camera
# TODO: add once the listing is live: app_store_url: https://apps.apple.com/app/id...
website_url: https://nousoma.app
tags: [Swift, SwiftUI, Screen Time API, Vision, SwiftData, AlarmKit, Foundation Models, watchOS]
---

## The problem

Social and video apps are designed to keep you scrolling, and Screen Time's
own limits don't hold up against them: "Ignore limit" is always one tap away.
The things that get squeezed out are the ones that keep you well, like moving,
learning something and taking a minute to breathe. Nousoma puts those back in
front of the apps that crowd them out. The name joins two Greek words, *nous*
(mind) and *soma* (body).

## What we built

The app has two main tools: app locks and a routine builder.

**App locks** use Apple's Screen Time API. You choose the apps and categories,
lock them all day or for set hours, and give each lock some free minutes per
day. After that, a lock works one of two ways:

- **Unlock with a task.** Finish a body task, a mind task or a whole routine
  and the apps open for as long as you chose. An emergency unlock is always
  there, but it costs a streak freeze or the streak itself.
- **Fully locked.** Once the free time is used, the apps stay closed until the
  next day or the end of the hours. Nothing can be traded for a few more
  minutes.

**Routines** are a few short tasks in a row, with targets and rests. A routine
can start the day from a wake-up alarm that keeps ringing until you begin, run
on a reminder, or be the way into your locked apps.

The tasks come in three groups:

- **Body.** A camera rep counter for push-ups, squats, lunges, jumping jacks
  and high knees, plus timed planks and wall sits. It uses Apple's Vision body
  pose detection on the iPhone, and the video is never recorded, saved or
  uploaded. There are also stretches, an interval timer and a step goal.
- **Mind.** Short reads adapted from Wikipedia with a five-question quiz,
  adaptive mental math, memory and Stroop games, Schulte tables, about 2,000
  chess puzzles from the Lichess database, and spaced-repetition flashcards
  that import Anki decks.
- **Calm.** Four breathing patterns, each with the evidence behind it, a
  Pomodoro focus timer that can lock apps while you work, a journal and mood
  check-ins saved to Apple Health.

Body tasks fill a daily Soma meter and mind tasks fill Nous, with XP, streaks
and Game Center leaderboards on top.

## Private by design

There's no account and no Nousoma server. Screen Time hands the app opaque
tokens instead of app names, and they stay on the phone. Journal follow-up
questions and the *Explain it back* check come from Apple's on-device model.
Sync, if you turn it on, goes through your own private iCloud database. The
only thing sent anywhere is anonymous usage counts, which can be switched off.

## Business model

A free download with a 7-day trial of everything, then a single Lifetime
purchase with Family Sharing. There's no subscription. When the trial ends the
app becomes view-only and the locks pause, so nobody is ever stuck behind a
lock they can't open.

## Result

An iPhone app for iOS 26 and later with an Apple Watch companion, widgets, a
Live Activity for the focus timer, Shortcuts support and Apple Health
integration. The work is split into nine Swift packages and four Screen Time
extensions, covered by more than 260 automated tests. glabCompute also built
[nousoma.app](https://nousoma.app), with a page for each part of the app:
the [app blocker](https://nousoma.app/app-blocker/), the
[camera rep counter](https://nousoma.app/camera-rep-counter/),
[brain training](https://nousoma.app/brain-training/) and
[breathing and focus](https://nousoma.app/breathing-and-focus/).

Want an iPhone app like this? Read about our
[mobile app development](/services/mobile-app-development/) service.
