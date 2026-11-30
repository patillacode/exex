# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Friends and family playing at a table or party, often in the evening in dim rooms. One phone is passed between two teams; hands are busy and eyes are mostly on each other, not the screen. Spanish speakers.

## Product Purpose
A web version of the party game Expresión Exprés: teams describe a word to their partner while a hidden random-length timer beeps faster and faster. A team that guesses passes the phone on; the team holding it when the buzzer sounds loses the round. First to the target score wins. Success: a game that runs smoothly with no explaining, and nobody can cheat or be unfairly blamed.

## Positioning
Zero-setup, offline-capable, single-device party game with the rules enforced by the interface (verified handoffs, bomb ownership moves on tap).

## Operating Context
One shared phone, handed over mid-round under time pressure. The word must be readable at arm's length. The verify handoff must be glanceable in about 2 seconds. Played with sound on, but the screen must also carry the tension for silent play.

## Capabilities and Constraints
- Mobile web / installable PWA, works offline after first load. Spanish UI only.
- No accounts and no data leaves the device; state lives in localStorage.
- Flask serves the shell on totoro (exex.patilla.es); all game logic runs client-side.
- Timer duration is random and hidden by design: no countdown is shown.
- No skip button; no pause; one-level undo on the round-result screen only.
- The missed word stays visible at the extra-point step (house rule: the phone holder does not guess).

## Brand Commitments
Name: "ExEx" / Expresión Exprés. Logo asset: app/static/images/exex.png. Visual direction chosen by the owner: bold party-game, dark only, a fixed colourblind-safe pair of team colours.

## Evidence on Hand
Word list of ~1,600 Spanish words and expressions at app/static/words.json. Original rules in rules.txt. No testimonials or usage data.

## Product Principles
1. The rules are enforced by the interface, not by trust.
2. Glanceable under pressure: one primary action per screen.
3. Fairness over cleverness: a team is never blamed for the handoff.
4. The screen carries the tension even with the sound off.

## Accessibility & Inclusion
Team identity must never rely on colour alone (always show the team name). Colourblind-safe team pair, large tap targets, respect reduced motion.
