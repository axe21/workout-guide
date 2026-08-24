# Workout Guide

**Current version: v1.3**

A mobile-friendly Progressive Web App for flexible strength and general-fitness workout guidance.

## V1.3 highlights
- Push / Lower / Pull / Full Body rotation
- 30 / 45 / 60 minute sessions
- Rotating core, abdominal, anti-rotation, lateral-core and lower-back finishers on 45/60 minute workouts
- Exercise Details with description, setup reminder, muscles worked and form cue
- Explicit load tracking: barbell total, dumbbell each, single dumbbell, EZ-bar total and cable-stack setting
- Adjustable dumbbells constrained to the available 10–60 lb range
- Per-side rep labels for unilateral exercises
- Exercise library limited to a single overhead cable and single floor-level cable; no dual-cable/crossover exercises
- Automatic set/repetition prefilling from recent performance
- First-set copy-forward
- Accessory supersets
- Automatic configurable rest timer
- Screen Wake Lock when supported
- IndexedDB local storage and JSON backup/restore

## Loading conventions
- **Barbell total:** total weight including bar.
- **Dumbbell each:** weight of each dumbbell.
- **Single dumbbell:** weight of the one dumbbell used.
- **EZ-bar total:** bar plus plates.
- **Cable stack:** selected cable setting.
- **Bodyweight:** no load entry.

## GitHub Pages
Publish `main` from `/(root)` in Settings → Pages. Relative paths are project-page safe.

## Data
Existing V1.1/V1.2 IndexedDB data is retained because the database name and store are unchanged. Export JSON periodically as a backup.

## Disclaimer
This is a personal fitness planning/logging tool, not medical or rehabilitation advice.
