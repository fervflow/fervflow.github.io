---
translationKey: ascii-cam
locale: en
slug: ascii-cam
title: ASCII Cam
summary: Browser toy that turns your webcam into live ASCII art, with a CRT mode and a shareable snapshot.
year: 2025
status: wip
stack: [Svelte, Canvas, WebRTC]
links: {}
order: 3
---

**Placeholder case study.** A front-end experiment, included to show how a
lighter project reads in this layout.

## What it is

Point a webcam at something and get characters back, mapped by luminance. Every
frame is drawn on a canvas; fonts are chosen so the character grid stays square.

## What I did

Wrote the luminance-to-glyph pipeline, added a CRT mode with scanlines and
chromatic offset, and a snapshot button that exports a PNG you can post.

## Outcome

Runs at 30fps on a laptop and degrades to 12fps on old phones. Still unfinished:
the palette picker is half built and there is no offline mode.

## Notes

Replace with the real motivation and what you learned.
