---
title: "Why Your App Needs Updating Every Year, Even If It Works"
date: 2026-11-30 09:00:00 +0200
description: "Why your app needs updating every year even when nothing is broken: new iOS and Android versions, App Store and Google Play rules, and what an update involves."
tags: [Mobile apps, Maintenance]
image:
  path: /assets/blog/app-maintenance-developer-and-business-owner-social.jpg
  width: 1200
  height: 630
  alt: "A small-business owner in a yellow jumper and a developer in a grey hoodie sit at a table in a shop, smiling as they look at a laptop together."
---

Your app launched, customers use it, and nothing has changed since. So why is
your developer telling you it needs an update?

It is a fair question. The code in the app hasn't moved, so it feels as though
it should keep working the way a printed brochure keeps reading the same. But
an app is not a finished object. It runs inside a phone, an operating system
and an app store, and all three change every year.

<img src="{{ '/assets/blog/app-maintenance-developer-and-business-owner.webp' | relative_url }}" width="1376" height="768" alt="A small-business owner in a yellow jumper and a developer in a grey hoodie sit at a table in a shop, smiling as they look at a laptop together.">

## The short version

An app that is never updated slowly drifts out of step with the phones it runs
on and the stores that sell it. Apple and Google both have rules that block
updates, or hide the app from new customers, if it falls too far behind.
Planning one maintenance update a year is usually far cheaper than an emergency
fix later.

## Why an app stops working when nothing has changed

Your app's code is fixed, but almost everything around it is not.

- **New phone software every year.** Apple and Google release a major new
  version of iOS and Android each year. Features get changed or retired, privacy
  permissions get stricter, and new phones arrive with new screen sizes. Something that worked on
  last year's system can look wrong or misbehave on this year's.
- **Building blocks go out of date.** Apps are built from ready-made pieces of
  code (*libraries*) for things like payments, maps, sign-in and analytics. Their
  makers fix security problems in new versions and eventually stop supporting the
  old ones.
- **Services move on.** If your app talks to an outside service, such as a
  payment provider or a booking system, that service may retire old ways of
  connecting.

Think of a car left in the garage. Nobody is driving it, but the battery still
drains and the tyres still perish, and the longer it sits the bigger the bill
when you want it back on the road.

## Apple only accepts apps built with current tools

Since 28 April 2026, Apple requires every app uploaded to the App Store to be
built with Xcode 26 and the iOS 26 software kit
([Apple's announcement](https://developer.apple.com/news/upcoming-requirements/)).
Apple raises this bar each year.

This doesn't remove your live app. It means that the day you need to change
something, even a one-line fix or a new phone number in the app, the project first has to be
brought up to date with the current tools. If the app has been left for two or
three years, that catch-up work can be larger than the fix itself.

## Google Play hides apps that fall behind

Google sets a minimum *target level*, which says which version of Android an
app was designed for. From 31 August 2026, new phone apps and updates must
target Android 16, and existing apps must target at least Android 15
([Google Play's requirements](https://support.google.com/googleplay/android-developer/answer/11926878)).

An existing app that misses the deadline isn't deleted, and people who already
have it keep it. But new customers whose phones run a newer version of Android than the app
targets can no longer find it. As people replace their phones, that group grows,
and new downloads quietly dry up.

## Can an app be removed from the App Store?

Yes. Apple reviews apps continuously and removes ones that no longer work as
intended or are outdated
([App Store Improvements](https://developer.apple.com/support/app-store-improvements)).
Apps that crash on launch are removed straight away. Apps that haven't been
updated for three years and have had very few or no downloads in the past 12
months get a notice, and have 90
days to submit an update before the app is taken off the App Store.

Existing users can keep using a removed app, but nobody new can find it.

## What a yearly update involves

For an app that is kept up to date, the yearly update is usually a small
job, not a rebuild. It covers:

1. Updating the project to the current Apple and Google tools and target
   levels.
2. Updating libraries, especially anything that handles payments, sign-in or
   personal data.
3. Testing on the newest phones and operating systems, and fixing anything that
   looks or behaves differently.
4. Checking the store listings still meet the current rules, such as privacy
   details and age ratings.
5. Submitting the update for review.

A good time to do it is a few weeks after the new iOS and Android versions come
out, once the first problems are known and before any store deadlines.

If you have an app that hasn't been touched for a while, 
[ongoing app maintenance]({{ '/services/software-maintenance/' | relative_url }}) covers this every year,
including for apps someone else built. The two apps glabCompute builds and runs
itself, [Hedgehog Bits]({{ '/showcase/hedgehog-bits/' | relative_url }}) and
[Tale Blob]({{ '/showcase/tale-blob/' | relative_url }}), are looked after the same way.

## Related

- [Mobile app development for iOS and Android]({{ '/services/mobile-app-development/' | relative_url }})
- [Software maintenance and support]({{ '/services/software-maintenance/' | relative_url }})
