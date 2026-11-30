---
title: House Angel
client: glabCompute product
kind: Mobile application
year: 2026
order: 3
featured: true
scope: Design, build, App Store release
summary: A property handbook for landlords and homeowners, with photo inventories, inspection reports and maintenance reminders.
description: House Angel keeps every property's practical details together on iPhone and iPad, from photo inventories and inspection reports to maintenance, paint colours and spare parts. Designed and built by glabCompute.
metric_value: "0"
metric_label: Accounts or servers
# TODO: add once the listing is live: app_store_url: https://apps.apple.com/app/id6841176152
tags: [Swift, SwiftUI, CloudKit, StoreKit 2, Vision, PDFKit]
---

## The problem

Anyone who looks after a home, let alone several rentals, ends up with the
important details scattered across photos, emails, receipts and memory. Which
paint was used in the hallway? Where is the water stopcock? When is the gas
safety certificate due? What state was the spare room in when the last tenant
moved in? House Angel brings all of it into one place that works without
signal, in a basement next to the boiler.

## What we built

Each property gets its own handbook:

- **Paint, parts and appliances.** Colours, spare parts, appliance details,
  measurements and documents, with photos and on-device text recognition for
  labels and receipts.
- **Essential controls.** Where to find the water shutoff, electrical panel and
  other controls, ready for an emergency or a new tenant.
- **Inventories and inspections.** Rooms and items with condition notes and
  photo evidence. Drafts survive interruptions and relaunches, finalised reports
  are read-only, and both export as paginated PDFs.
- **Maintenance.** Tasks with due dates, repeating schedules, optional reminders
  and a work history, using each property's own time zone.
- **Handover documents.** A PDF of the information you choose to pass on, with
  private notes left out by default.

## Working with partners

Individual properties can be shared through iCloud with partners on their own
Apple Accounts, as editors or view-only. Private notes and the contacts
directory never leave the owner's device, and there is no House Angel server in
between: data goes from the user's iCloud to the people they invite.

## Business model

Free for one property, with **House Angel Premium** as a one-off purchase for
unlimited properties. There is no subscription. Losing Premium, for example
after a refund, never deletes or locks existing properties; it only stops new
ones from being added.

## Result

A native iPhone and iPad app that works fully offline, with optional iCloud
sync and sharing, validated backups with attachments, and recovery copies that
protect against mistakes. It is backed by more than 140 core, integration and
interface tests.

Read the [House Angel privacy policy](/house-angel/privacy/).
