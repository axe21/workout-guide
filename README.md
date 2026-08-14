# Workout Guide

A lightweight, mobile-friendly Progressive Web App (PWA) for generating and tracking flexible strength and general-fitness workouts.

## Live app

After GitHub Pages is enabled, the app will be available at:

`https://YOUR-USERNAME.github.io/workout-guide/`

## Why I built it

The goal is to provide enough structure to make workout decisions easy without requiring a subscription or a complicated training platform. The app rotates through balanced workout types, adapts sessions to available time and equipment, and keeps training history locally on the device.

## Features

- Rotating **Push / Lower / Pull / Full Body** training structure
- 30, 45, or 60 minute workout generation
- Exercise selection based on available home-gym equipment
- Set, rep, and weight logging
- Exercise swapping
- Simple double-progression suggestions based on prior performance
- Seven-day muscle-group volume status
- Body-weight tracking with a configurable goal
- Local-first IndexedDB storage
- JSON backup and restore
- Installable PWA with offline caching
- No account or server-side database required

## Home gym equipment supported

- Squat rack
- Adjustable bench
- Barbell
- Dumbbells
- EZ bar
- Pull-up bar
- High cable
- Low cable
- Resistance bands
- Leg extension attachment
- Leg curl attachment
- Treadmill

## Tech stack

- HTML
- CSS
- Vanilla JavaScript
- IndexedDB
- Service Worker
- Web App Manifest

No framework or backend is required.

## Workout rotation

The default rotation is:

1. Push — chest, shoulders, triceps
2. Lower — quads, hamstrings, glutes, core
3. Pull — back, rear shoulders, biceps
4. Full Body — balanced training and catch-up volume

The sequence continues from the last completed workout instead of resetting each week.

## Progressive overload

The app uses a simple double-progression model. If the top of the target rep range is reached across all completed sets, the next workout recommends a small weight increase. Otherwise, the current load is generally repeated while the user works toward more reps.

## Data and privacy

Workout history and body-weight entries are stored in the browser using IndexedDB.

Data does **not** automatically synchronize between devices.

Use **Export JSON** in Settings to create a backup and **Import JSON** to restore it.

## Running locally

Service workers require HTTP or HTTPS, so for full PWA behavior do not open `index.html` directly from the filesystem.

From the project folder:

```bash
python -m http.server 8000
```

Then open:

`http://localhost:8000`

## GitHub Pages deployment

1. Push this repository to GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and `/ (root)`.
5. Save.

The relative URLs in v1.1 are designed to work when the app is published under a GitHub Pages project path such as `/workout-guide/`.

## Roadmap

Potential future improvements include:

- Rest timer
- Warm-up set generation
- Exercise preference and exclusion controls
- Better automatic exercise variety
- Cardio recommendations
- Training readiness / recent-volume explanation
- Charts for strength and body-weight trends
- Optional cross-device synchronization

## Disclaimer

Workout Guide is a personal fitness planning and logging tool. It is not medical, rehabilitation, or individualized professional training advice.

## License

MIT License. See [LICENSE](LICENSE).
