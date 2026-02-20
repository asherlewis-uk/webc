# Lando Norris — Swipe to Reveal Hero Section

## Problem Statement
Reconstruct the "Swipe to Reveal" Hero Section from landonorris.com using production-grade Rive/WebGL code components provided by the user. A 3D reef/wreath animation renders on a canvas with a swipe gesture triggering a CSS mask reveal (clip-path ellipse transition).

## Architecture
- **Frontend-only** standalone static page served through React CRA framework
- Rive runtime `@rive-app/canvas@2.7.0` for WebGL animation
- CSS `clip-path` with `cubic-bezier(0.65, 0.05, 0, 1)` for the reveal transition
- No backend dependency for this feature

## User Personas
- Senior Creative Developer validating animation fidelity
- Production team verifying interaction logic before React component refactor

## Core Requirements (Static)
1. Rive `.riv` file renders without stretching (Fit.Contain, Alignment.Center)
2. Swipe right reveals white mask, swipe left hides it
3. Lock/unlock toggle prevents/allows swipe gestures
4. Specific cubic-bezier easing curve preserved
5. Canvas resizes cleanly on viewport changes

## What's Been Implemented (Jan 2026)
- [x] Rive reef animation loading and rendering on full-viewport canvas
- [x] Correct state machine binding (`3d-helmet-reef_play` — discovered mismatch from user's HTML)
- [x] Swipe-to-reveal with ellipse clip-path transition (0.75s, Lando easing)
- [x] Swipe-left-to-hide reverse animation
- [x] TAP TO LOCK / LOCKED toggle with swipe blocking
- [x] Touch + mouse event support
- [x] Canvas resize handling (devicePixelRatio aware)
- [x] Dark green (#101400) background with lime (#d2ff00) UI accents
- [x] MCLAREN F1 / SINCE 2019 eyebrow text
- [x] All data-testid attributes for automation
- [x] Testing: 100% pass rate (13/13 tests)

## Key Discovery
The `.riv` file's state machine names are prefixed with `3d-` (e.g., `3d-helmet-reef_play`) while the original HTML specified `helmet-reef_play`. This was the critical fix.

## Prioritized Backlog
- P1: Refactor into reusable React component (user mentioned future intent)
- P1: Add content to the white reveal layer (currently blank white)
- P2: Add haptic feedback for mobile swipe
- P2: Add scroll-driven animation using `3d-helmet-reef_scroll` state machine
- P3: Optimize WASM loading (currently falls back to ArrayBuffer from streaming)

## Next Tasks
1. Add visual content to the reveal layer (Lando portrait, stats, etc.)
2. React component extraction with props for customization
3. Scroll-based animation integration
