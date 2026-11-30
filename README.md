# ExEx · Expresión Exprés

Spanish party word game for one shared phone, two teams. A hidden random timer beeps faster and faster; whoever holds the phone when the buzzer goes loses the round.

## How a round works

1. The holder sees a word and describes it. On **¡Adivinada!** the phone passes to the other team, who sees the guessed word and taps **Correcto** (they get their own word) or **No vale** (it goes back).
2. The bomb changes hands on the first tap, so a buzzer during the handoff blames the receiving team.
3. On the buzzer the rival scores 1 and gets one guess at the missed word for an extra point. First to the target wins.

Everything runs in the browser (state in `localStorage`, so a refresh resumes the game; installable and offline via a service worker). Flask only serves the page.

## Develop

```sh
uv sync
just dev      # http://localhost:5054
just test     # pytest + node --test
just lint
```

## Deploy

```sh
docker compose up -d --build   # PORT in .env, default 5054; /health for monitoring
```

Rules reference: `rules.txt`. Word list: `app/static/words.json`.
