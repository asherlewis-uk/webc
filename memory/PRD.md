# Lando Norris — Swipe to Reveal Hero Section

## Problem Statement
Reconstruct the "Swipe to Reveal" Hero Section from landonorris.com using production-grade Rive/WebGL code components. A 3D reef/wreath animation renders on a canvas with a swipe gesture triggering a CSS mask reveal (clip-path ellipse transition).

## Architecture
- **Standalone static page** in `public/` directory (bypasses React build step)
- Files: `lando.html`, `lando.css`, `lando.js`, `reef.riv`
- Rive runtime `@rive-app/canvas@2.7.0` via jsDelivr CDN ESM
- CSS `clip-path` with `cubic-bezier(0.65, 0.05, 0, 1)` easing
- Also available as React component at `/` (App.js implementation)

## Core Requirements (Static)
1. Rive `.riv` file renders without stretching (Fit.Contain, Alignment.Center)
2. Swipe right reveals white mask, swipe left hides it
3. Lock/unlock toggle prevents/allows swipe gestures
4. Specific cubic-bezier easing curve preserved
5. Canvas resizes cleanly on viewport changes
6. CDN-only import — no node_modules dependency for standalone page

## What's Been Implemented (Jan 2026)

### Iteration 1 — React-based implementation (`/`)
- [x] Rive reef animation via `@rive-app/canvas` npm package
- [x] State machine fix: `3d-helmet-reef_play` (discovered prefix mismatch)
- [x] All swipe + lock interactions working
- [x] Testing: 13/13 passed (100%)

### Iteration 2 — Standalone static page (`/lando.html`)
- [x] `public/lando.html` — exact HTML structure with data-rive-* attributes
- [x] `public/lando.css` — production CSS with Lando easing variables
- [x] `public/lando.js` — CDN ESM import (jsdelivr), corrected default export destructuring
- [x] CDN import fix: v2.7.0 only exports default, not named exports
- [x] Swipe-to-reveal, swipe-to-hide, lock/unlock all working
- [x] Testing: 14/14 passed (100%)

## Key Discoveries
1. The `.riv` file's state machine names are prefixed with `3d-` (`3d-helmet-reef_play`)
2. `@rive-app/canvas@2.7.0` CDN build only has default export — must destructure: `import rive from '...'; const { Rive, Layout, Fit, Alignment } = rive;`
3. WASM streaming fails in some environments but ArrayBuffer fallback works seamlessly

## Prioritized Backlog
- P1: Add content to the white reveal layer (Lando portrait/stats)
- P1: React component extraction with props
- P2: Scroll-driven animation (`3d-helmet-reef_scroll` state machine)
- P2: Haptic feedback for mobile swipe
- P3: Optimize WASM loading (host locally vs CDN)
