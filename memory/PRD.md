# Lando Norris — Swipe to Reveal Hero Section

## Problem Statement
Reconstruct the "Swipe to Reveal" Hero Section from landonorris.com using production-grade Rive/WebGL code components. Refactored to pure hover/mousemove interaction for desktop company website.

## Architecture
- **Standalone static page** in `public/` directory (bypasses React build step)
- Files: `lando.html`, `lando.css`, `lando.js`, `reef.riv`
- Rive runtime `@rive-app/canvas@2.7.0` via jsDelivr CDN ESM
- CSS `clip-path` with `cubic-bezier(0.65, 0.05, 0, 1)` easing
- Also available as React component at `/` (App.js implementation)

## What's Been Implemented

### Iteration 1 — React-based implementation (`/`)
- Rive reef animation via `@rive-app/canvas` npm package
- State machine fix: `3d-helmet-reef_play`
- Testing: 13/13 passed

### Iteration 2 — Standalone static page (`/lando.html`)
- Pure HTML/CSS/JS files in `public/`
- CDN ESM import (jsdelivr) with default export destructuring fix
- Testing: 14/14 passed

### Iteration 3 — Hover/mousemove interaction refactor
- **Removed click-drag requirement** — pure mousemove triggers reveal
- Mouse right of center (>50% viewport width) → reveal
- Mouse left of center → hide
- Lock toggle resets reveal state when locking
- Cursor changed from `grab` to `crosshair`
- Touch swipe preserved for mobile
- Both `/lando.html` and `/` updated
- Testing: 18/18 passed

## Key Discoveries
1. `.riv` state machine names prefixed with `3d-` (`3d-helmet-reef_play`)
2. `@rive-app/canvas@2.7.0` CDN only has default export
3. WASM streaming falls back to ArrayBuffer seamlessly

## Backlog
- P1: Content inside white reveal layer (Lando portrait/stats)
- P1: Scroll-driven animation (`3d-helmet-reef_scroll`)
- P2: Haptic feedback for mobile
- P3: Host WASM locally vs CDN
