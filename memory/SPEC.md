# Kairos Product Spec

## Purpose

Kairos is a local-first personal productivity operating system for turning commitments into visible priorities, time blocks, and reflective weekly improvements.

## Data model

IndexedDB stores one versioned `AppState` document containing tasks, daily blocks, weekly outcomes, time entries, distractions, weekly reviews, and appearance settings. IDs are UUIDs and imports merge records instead of overwriting them. Legacy process fields from older local backups are ignored by the current UI.

## Key flows

- Dashboard calculates today/week metrics from actual local records.
- Tasks infer Q1–Q4 from importance and urgency.
- Daily planner calculates block duration and warns on overlaps.
- Time Audit supports live timers and manual time entries.
- Focus Mode opens a distraction-free full-screen deep-work timer, exits with Escape, and logs the active interval through the same timer flow.
- Settings exports JSON/CSV and restores backups safely.

## Auth and roles

No authentication or roles. The app is single-user and browser-local by design.
