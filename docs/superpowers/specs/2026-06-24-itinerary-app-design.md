# Itinerary Web App — Design Spec
**Date:** 2026-06-24

## Overview
A cute, timeline-based itinerary web app for sharing a planned date with one person. The owner edits a JSON file and pushes to GitHub; the recipient views it via GitHub Pages.

## Stack
- React + Vite
- Leaflet + OpenStreetMap (no API key needed)
- Deployed to GitHub Pages via GitHub Actions

## Data Model
Single `src/data/itinerary.json` file:

```json
{
  "title": "Our Day Out",
  "date": "Saturday, June 28",
  "stops": [
    {
      "id": "1",
      "time": "10:00 AM",
      "place": "Brunch at Sunny Side Café",
      "coordinates": [3.1390, 101.6869],
      "photo": "photos/brunch.jpg",
      "note": "They have the best eggs benedict here.",
      "links": [
        { "label": "TikTok", "url": "https://tiktok.com/..." },
        { "label": "Maps", "url": "https://maps.google.com/..." }
      ]
    }
  ]
}
```

All fields except `id`, `time`, and `place` are required. Everything else is optional.

## Views
Three views, switchable via a tab bar at the top:

1. **Timeline** — vertical spine, cards alternating left/right (single column on mobile)
2. **Map** — full-height Leaflet map, cute circle markers, click pin to see stop details
3. **Grid** — 2-column card grid (1-column on mobile)

## Component Structure
```
src/
  data/itinerary.json
  components/
    Header.jsx         — trip title, date, view switcher
    TimelineView.jsx   — vertical timeline
    MapView.jsx        — Leaflet map
    GridView.jsx       — card grid
    StopCard.jsx       — shared card component
  App.jsx
  index.css
```

## Design
- **Palette:** Warm cream background (#FDF8F2), blush pink (#F4A7B9) and sage green (#A8C5A0) accents, charcoal (#333) text
- **Typography:** Nunito (Google Fonts) — rounded, friendly, not over-the-top
- **Cards:** Rounded corners, soft shadow, time as a colored pill badge
- **Links:** Small chip buttons with icon + label, open in new tab
- **Mobile:** Responsive, single column, touch-friendly

## Deployment
- GitHub Actions workflow builds `dist/` on push to `main`
- `vite.config.js` sets `base` to repo name for correct asset paths
