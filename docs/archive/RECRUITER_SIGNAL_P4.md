> **Histórico archivado el 31 de diciembre de 2026** durante la limpieza del repo central. Describe el estado en su fecha; no es la fuente vigente.

# P4 · Recruiter signal (10 November 2026)

## Goal

Keep the constellation and three universes intact, but make the primary professional value legible without requiring a recruiter to discover the document archive.

## Changes

- A 60-second, bilingual ES/EN evidence strip directly below the three worlds.
- A small shortcut at the existing recruiter pathway, with a real anchor and native navigation.
- Three honest proof routes: a published Bodytone case, Professional Deck and Systems Lab.
- Canonical professional CV / cover-letter route via `apply.html`.
- High-contrast light and dark surfaces, 320px reflow, keyboard focus, reduced-motion support.
- No new runtime JavaScript, cookies, third-party fonts, metrics or speculative claims.
- Static tests now assert the actual README artwork `docs/profile-showcase.svg` instead of the obsolete `docs/portfolio-banner.svg`.

## Verification

- `node scripts/static-contract.mjs`: main page structure, internal anchors, bilingual keys and existing canonical PDFs.
- `node scripts/browser-smoke.mjs`: visible three-card evidence panel across languages and viewport sizes, functional CV route.
- `GracianB Final Quality` in GitHub Actions: static job first, Chromium only after the static gate passes.

## Deliberate boundaries

Public portfolio evidence is not measured business impact. The role route does not claim unpublished apps are live services, publish private CVs, or change the twelve canonical PDFs.

## CI environment repair

Playwright 1.56.1 does not support Chromium on GitHub's Ubuntu 26.04 runners. Browser-capable workflows are deliberately pinned to `ubuntu-24.04` until a tested Playwright/OS upgrade can replace them. Pure static checks may continue to use `ubuntu-latest`.

## Bilingual deep-link regression

The legacy `[data-application-link]` updater used to replace complete URLs when switching language or theme. It now preserves validated existing `track` and `focus` query values while updating `lang` and `theme`, and the Chromium test asserts these parameters on the recruiter route.
