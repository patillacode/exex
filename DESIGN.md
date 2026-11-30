---
name: ExEx
description: Bold dark party game where the phone is the bomb and the holding team's colour floods the screen.
colors:
  ink: "#120e24"
  paper: "#f6f2ff"
  muted: "#b8b0d6"
  violeta: "#8e73ff"
  violeta-deep: "#3a2a9a"
  naranja: "#ff9a2e"
  naranja-deep: "#5c2a08"
  on-bright: "#0f0a24"
  setup-deep: "#1d1640"
typography:
  word:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(3.5rem, 29vw, 7.25rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.02em"
  wordmark:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(5rem, 26vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(2rem, 9vw, 2.75rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.4
  body:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.4
  label:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  chip: "16px"
  field: "20px"
  dialog: "28px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  gutter: "20px"
components:
  button-primary:
    backgroundColor: "{colors.violeta}"
    textColor: "{colors.on-bright}"
    typography: "{typography.title}"
    rounded: "{rounded.pill}"
    height: "72px"
    padding: "12px 24px"
  button-ghost:
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    height: "72px"
    padding: "12px 24px"
  team-field:
    textColor: "{colors.paper}"
    rounded: "{rounded.field}"
    padding: "8px 16px"
  chip-selected:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.on-bright}"
    rounded: "{rounded.chip}"
    padding: "12px 4px"
  dialog:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.dialog}"
    padding: "24px"
---

# Design System: ExEx

## Overview

**Creative North Star: "The Phone Is the Bomb"**

One phone, passed round a table in a dim room. The whole screen belongs to the team holding it: the ground is a deep ink tinted toward that team's colour, the word is read at arm's length in near-white capitals, and a soft edge pulse in the team colour throbs faster as time runs out. There is no visible countdown; the colour and the beeps carry the pressure.

The system is dark only and Operate-mode: glanceable, thumb-first, one giant action pinned at the bottom. Type is a single fat grotesque. Shapes are thick, round and friendly (pills, 3px strokes), so a loud game stays playful rather than tense chrome.

**Key Characteristics:**
- Active team's colour floods the ground and pulse; setup uses a neutral violet-ink ground.
- Colourblind-safe fixed pair, Violeta and Naranja, taken from the logo (`app/static/images/exex.png`).
- Huge uppercase word at 29vw max 7.25rem, stepped down by length class.
- Pill buttons at 72px minimum height, 3px strokes, no cards.
- Single family, Bricolage Grotesque, weights 800 and 600.

## Colors

Two saturated team colours on deep, desaturated grounds, with a cool near-white for text.

### Primary
- **Violeta** (#8e73ff): Team 0. Primary button fill, pulse, score numerals, wordmark "Ex", team-field stroke. Ground is Violeta Deep.
- **Naranja** (#ff9a2e): Team 1. Same roles; wordmark second "Ex". Ground is Naranja Deep.

### Neutral
- **Violeta Deep** (#3a2a9a) and **Naranja Deep** (#5c2a08): the active team's ground, mixed 45% ink into the deep value.
- **Night Ink** (#120e24): base ground mix, dialog surface, dim fill under team fields.
- **Setup Violet-Ink** (#1d1640): neutral team-deep used before a team is active.
- **Moon Paper** (#f6f2ff): text, outlines, selected chip, setup primary button.
- **Lavender Mute** (#b8b0d6): secondary text, hints, inactive team names.
- **On-Bright Ink** (#0f0a24): text on any bright fill.

### Named Rules
**The Team Flood Rule.** Colour belongs to the team holding the phone: set `data-team` on body and everything (ground, pulse, primary button) follows via `--t` and `--t-deep`. Never hard-code a team colour on a surface that changes hands; only score numerals and setup fields are pinned to their own team.

**The Bright-Fill Ink Rule.** Text on a bright fill is On-Bright Ink, never Moon Paper.

## Typography

**Display and Body Font:** Bricolage Grotesque (variable 200-800, self-hosted latin and latin-ext woff2, fallback system-ui, sans-serif)

**Character:** a chunky, slightly quirky grotesque that stays legible at huge size and tight tracking; weight does all the hierarchy work.

### Hierarchy
- **Word** (800, clamp(3.5rem, 29vw, 7.25rem), 1, -0.02em, uppercase): the word to act out. Steps down through `.long`, `.xl`, `.xxl` classes by length, down to 1.9rem min.
- **Wordmark** (800, clamp(5rem, 26vw, 6rem), 0.9, -0.04em): setup only.
- **Headline** (800, clamp(2rem, 9vw, 2.75rem), 1.05, -0.02em): view headings; result goes up to 4rem and the winner to 3.75rem.
- **Title** (800, 1.5rem): action labels, the goal label, `.label`. Buttons use 1.4rem, 1.2rem in two-up rows.
- **Body** (600, 1.0625rem, 1.4): hints, capped at 30ch.
- **Label** (600, 0.8-0.95rem, Lavender Mute): field labels, team names in the HUD, chip subtext.

### Named Rules
**The Arm's-Length Rule.** The word is the largest thing on screen at every state; nothing else exceeds it, and scale steps down only for long words, never for decoration.

## Layout

Single column, max-width 34rem centred, 20px side gutters, safe-area padding top and bottom, `min-height: 100dvh`. Each view is a flex column: content centred in the middle, `.actions` pinned to the bottom thumb zone (grid gap 12px, optional 1fr / 1.25fr two-up). The HUD is a slim four-column strip (score, goal, score, menu) shown in every view except setup. Rhythm uses 0.5, 0.75, 1, 1.5rem steps. No grids of cards.

## Elevation & Depth

Flat. Depth is conveyed by tonal ground shifts and the edge pulse, not shadows.

### Shadow Vocabulary
- **Button lift** (`box-shadow: 0 10px 24px -8px color-mix(in oklab, var(--t) 60%, black)`): primary button only, a soft team-coloured glow.
- **Focus** (`0 0 0 3px paper` on team fields, `outline: 3px solid paper` offset 3px elsewhere).

### Named Rules
**The Heartbeat Rule.** The `#pulse` layer is a fixed radial gradient (transparent at 35%, team colour at 135%) animated opacity peak to 0 over 420ms, peak 0.06 + 0.14 x progress, flashes spaced at least 340ms apart (under 3 Hz); reduced motion pins the peak at 0.05. Ground colour transitions in 0.45s.

## Shapes

Round and thick. Pills (999px) for buttons; 28px dialogs; 20px team fields; 16px chips; 14px recap rows; circles for the 48px icon buttons and dots. Strokes are 3px (2px on icon buttons) in team colour, Moon Paper at 30-35% alpha, or solid Moon Paper when selected.

## Components

### Buttons
- **Shape:** pill, 72px min-height, 12px x 24px padding, 3px transparent border, 1.4rem / 800.
- **Primary:** team colour fill (`--t`), On-Bright Ink text, soft glow; in setup `--t` is Moon Paper.
- **Ghost:** 3px Moon Paper 35% stroke on a 6% Moon Paper wash.
- **Active:** scale 0.97 in 150ms. Disabled: 50% opacity.
- **Link:** unstyled, Lavender Mute, underlined, for tertiary actions.

### Chips (duration)
Three-up grid, 16px radius, 3px Moon Paper 30% stroke; checked inverts to a solid Moon Paper fill with On-Bright Ink text. Native radio hidden under the label.

### Inputs / Team fields
Tinted card (14% team colour over Night Ink), 3px team-colour stroke, 20px radius, borderless 1.6rem / 800 input inside, small label above. Focus adds a 3px Moon Paper ring.

### Stepper
Large tabular-numeral output (2rem / 800) between icon buttons.

### Icon button
48px circle, 2px Moon Paper 25% stroke, transparent; pressed gets 15% wash.

### Dialogs
Night Ink surface, 28px radius, 3px Moon Paper 30% stroke, 80% ink backdrop; buttons shrink to 60px.

### Recap row
Grid of dot, uppercase word, result mark; 8% Moon Paper wash, 14px radius, drawn SVG icons (no glyphs).

### Confetti
Fixed layer of small rounded rectangles in team colours falling linearly; result view only.

## Do's and Don'ts

### Do:
- **Do** keep the app dark only; `color-scheme: dark`.
- **Do** drive every team-dependent surface from `--t` / `--t-deep` via `body[data-team]`.
- **Do** keep each tap target at 48px or more, primary actions at 72px, and the main action in the bottom thumb zone.
- **Do** use drawn SVG icons, never glyph characters.
- **Do** keep the pulse under 3 Hz and honour `prefers-reduced-motion`.

### Don't:
- **Don't** show a visible countdown; pressure is colour and sound only.
- **Don't** use card grids, dashboard chrome or hard offset shadows.
- **Don't** use a light theme or a third team colour; the Violeta and Naranja pair is fixed for colourblind safety.
- **Don't** set text on a bright fill in light text.
