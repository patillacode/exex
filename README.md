# ExEx · Expresión Exprés

Spanish party word game for one shared phone, two teams. A hidden random timer beeps faster and faster; whoever holds the phone when the buzzer goes loses the round.

## How a round works

1. The holder sees a word and describes it. On **¡Adivinada!** the phone passes to the other team, who sees the guessed word and taps **Correcto** (they get their own word) or **No vale** (it goes back).
2. The bomb changes hands on the first tap, so a buzzer during the handoff blames the receiving team.
3. On the buzzer the rival scores 1 and gets one guess at the missed word for an extra point (the phone holder doesn't guess). First to the target wins.

Setup: two team names, points to win (3–20), and a round length (Corta 20–45 s, Normal 30–75 s, Larga 45–110 s). The last setup is remembered. There is no visible countdown: a fixed-pitch beep speeds up as time runs out and the screen edge pulses with it.

## How it's built

- Game logic runs entirely in the browser: a pure state machine in `app/static/js/game.js`, synthesized beeps in `audio.js`, UI in `main.js`. State lives in `localStorage`, so a refresh resumes the game and words aren't repeated across games until the list is exhausted.
- Flask (`app/__init__.py`) only serves `/`, `/health` and `/sw.js`.
- Installable PWA: `manifest.webmanifest` plus an offline service worker (`app/static/sw.js`) that revalidates on every load.
- Dark-only UI, Spanish only. Product context is in `PRODUCT.md`, the design system in `DESIGN.md`.

## Develop

```sh
uv sync
just dev      # http://localhost:5054
just test     # pytest + node --test
just lint
```

Python 3.13, deps via uv (`pyproject.toml`, `uv.lock`). No build step for the frontend.

## Deploy

```sh
docker compose up -d --build
```

`.env` only needs `PORT` (default 5054); compose requires the file to exist. Health check at `/health`. Compose labels register the service with Uptime Kuma and Homepage.

Rules reference: `rules.txt`. Word list: `app/static/words.json` (uppercase, deduplicated).

Source: https://forgejo.patilla.es/patillacode/exex (mirrored to GitHub).
