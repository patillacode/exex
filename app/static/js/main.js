import * as g from "./game.js";
import * as audio from "./audio.js";

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

const store = {
  get(k, d) {
    try { return JSON.parse(localStorage.getItem("exex." + k)) ?? d; } catch { return d; }
  },
  set: (k, v) => localStorage.setItem("exex." + k, JSON.stringify(v)),
  del: (k) => localStorage.removeItem("exex." + k),
};

const DURATIONS = { short: [20, 45], normal: [30, 75], long: [45, 110] };
const DEFAULTS = { names: ["Violeta", "Naranja"], target: 7, dur: "normal", sound: true };
const COLORS = ["var(--violet)", "var(--orange)"];

let cfg = { ...DEFAULTS, ...store.get("config", {}) };
let words = [];
let used = store.get("used", []);
let s = null;
let watcher = null;
let wake = null;
let lastPulse = 0;
let lastPhase = null;

audio.setMuted(!cfg.sound);

// ---------- helpers ----------
const vibrate = (p) => navigator.vibrate?.(p);
const name = (i) => s.config.names[i];

function nextWord() {
  const r = g.pickWord(words, used);
  used = r.used;
  store.set("used", used);
  return r.word;
}

function fit(el, text) {
  el.textContent = text;
  el.classList.toggle("long", text.length > 8);
  el.classList.toggle("xl", text.length > 14);
  el.classList.toggle("xxl", text.length > 20);
}

function showView(v) {
  $$("[data-view]").forEach((el) => { el.hidden = el.dataset.view !== v; });
  $("#hud").hidden = v === "setup";
}

function pulse(p) {
  const now = performance.now();
  if (now - lastPulse < 340) return; // keep the flash under 3 Hz
  lastPulse = now;
  const peak = reduced ? 0.05 : 0.06 + 0.14 * p;
  $("#pulse").animate([{ opacity: peak }, { opacity: 0 }], { duration: 420, easing: "ease-out" });
}

async function holdScreenAwake(on) {
  try {
    if (on && !wake) wake = await navigator.wakeLock?.request("screen");
    else if (!on && wake) { await wake.release(); wake = null; }
  } catch { wake = null; }
}

// ---------- round timer ----------
function inRound() { return s && (s.phase === "playing" || s.phase === "verify"); }

function startRoundClock() {
  stopRoundClock();
  holdScreenAwake(true);
  audio.startBeeps(() => (Date.now() - s.startedAt) / (s.deadline - s.startedAt), pulse);
  watcher = setInterval(checkDeadline, 100);
}

function stopRoundClock() {
  clearInterval(watcher);
  watcher = null;
  audio.stopBeeps();
  holdScreenAwake(false);
}

function checkDeadline() {
  if (inRound() && Date.now() >= s.deadline) {
    stopRoundClock();
    audio.buzzer();
    vibrate([300, 100, 300]);
    $("#menu").close();
    set(g.timeout(s));
  }
}

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "visible" || !inRound()) return;
  checkDeadline();
  if (inRound()) holdScreenAwake(true);
});

// ---------- state ----------
function set(next) {
  s = next;
  store.set("game", s);
  render();
}

function render() {
  const { phase } = s;
  const holder = s.holder;
  const scorer = 1 - holder;

  document.body.dataset.team = phase === "over" ? s.winner : phase === "result" ? scorer : holder;
  showView(phase);

  $$("#hud .score").forEach((el) => {
    const t = +el.dataset.t;
    el.querySelector(".name").textContent = name(t);
    el.querySelector("b").textContent = s.scores[t];
    el.classList.toggle("holds", t === holder && ["ready", "playing", "verify", "extra"].includes(phase));
  });
  $("#goal").textContent = s.config.target;
  $$("[data-undo]").forEach((b) => { b.hidden = !s.prev; });

  if (phase === "ready") {
    $("#ready-title").textContent = `Empieza ${name(holder)}`;
  } else if (phase === "playing") {
    $("#play-holder").textContent = `Describe ${name(holder)}`;
    fit($("#word"), s.word);
  } else if (phase === "verify") {
    $("#ver-holder").textContent = `${name(holder)}, comprobad la palabra`;
    $("#ver-label").textContent = `¿Adivinó ${name(scorer)}?`;
    fit($("#ver-word"), s.guessedWord);
  } else if (phase === "extra") {
    $("#boom").textContent = `¡Tiempo! +1 ${name(scorer)}`;
    $("#ex-label").textContent = `${name(holder)} no adivinó:`;
    fit($("#ex-word"), s.word);
    $("#ex-hint").textContent = `${name(scorer)} tiene un intento para acertarla. Quien tiene el móvil no juega.`;
  } else if (phase === "result") {
    const last = s.rounds[s.rounds.length - 1];
    $("#res-title").textContent = `Explotó ${name(last.loser)}`;
    $("#res-next").textContent = `+1 ${name(scorer)}${last.extra ? " y +1 de punto extra" : ", sin punto extra"}. La siguiente ronda la empieza ${name(scorer)}.`;
  } else if (phase === "over") {
    $("#winner").textContent = `¡Gana ${name(s.winner)}!`;
    renderRecap();
    if (lastPhase !== "over") confetti();
  }
  lastPhase = phase;
}

function renderRecap() {
  const ol = $("#recap");
  ol.replaceChildren(
    ...s.rounds.map((r) => {
      const li = document.createElement("li");
      const dot = document.createElement("i");
      dot.className = "dot";
      dot.style.setProperty("--c", COLORS[r.loser]);
      const what = document.createElement("span");
      const b = document.createElement("b");
      b.textContent = r.word;
      what.append(b, ` · explotó ${name(r.loser)}`);
      const ex = document.createElement("span");
      ex.className = "ex";
      if (r.extra !== null) ex.append("extra", icon(r.extra ? "i-check" : "i-x"));
      li.append(dot, what, ex);
      return li;
    })
  );
}

function icon(id) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", "16");
  svg.setAttribute("height", "16");
  const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
  use.setAttribute("href", "#" + id);
  svg.append(use);
  return svg;
}

function confetti() {
  if (reduced) return;
  const box = $("#confetti");
  const colors = [...COLORS, "var(--paper)"];
  for (let i = 0; i < 70; i++) {
    const el = document.createElement("i");
    el.style.cssText = `left:${Math.random() * 100}%;--c:${colors[i % 3]};--d:${2.5 + Math.random() * 2}s;--delay:${Math.random() * 1.2}s;--r:${Math.random() * 900 - 450}deg`;
    box.append(el);
  }
  setTimeout(() => box.replaceChildren(), 6500);
}

// ---------- setup ----------
function showSetup() {
  stopRoundClock();
  document.body.dataset.team = "";
  $("#n0").value = cfg.names[0];
  $("#n1").value = cfg.names[1];
  $("#target").textContent = cfg.target;
  $(`input[name=dur][value=${cfg.dur}]`).checked = true;
  const saved = store.get("game", null);
  $("#continue").hidden = !saved || saved.phase === "over";
  showView("setup");
  s = null;
  lastPhase = null;
}

$$("[data-step]").forEach((b) =>
  b.addEventListener("click", () => {
    cfg.target = Math.min(20, Math.max(3, cfg.target + +b.dataset.step));
    $("#target").textContent = cfg.target;
  })
);

$("#setup-form").addEventListener("submit", (e) => {
  e.preventDefault();
  audio.unlock();
  cfg.names = [$("#n0").value.trim() || DEFAULTS.names[0], $("#n1").value.trim() || DEFAULTS.names[1]];
  cfg.dur = $("input[name=dur]:checked").value;
  store.set("config", cfg);
  const [min, max] = DURATIONS[cfg.dur];
  set(g.newGame({ names: cfg.names, target: cfg.target, min, max }));
});

$("#continue").addEventListener("click", () => {
  audio.unlock();
  s = store.get("game", null);
  if (!s) return showSetup();
  render();
  if (inRound()) {
    if (Date.now() >= s.deadline) checkDeadline();
    else startRoundClock();
  }
});

$("#howto").addEventListener("click", () => $("#rules").showModal());

// ---------- game actions ----------
$("#go").addEventListener("click", () => {
  audio.unlock();
  set(g.startRound(s, nextWord(), Date.now()));
  startRoundClock();
});

$("#guessed").addEventListener("click", () => {
  vibrate(40);
  set(g.guessed(s, nextWord()));
});
$("#ok").addEventListener("click", () => set(g.confirm(s)));
$("#nope").addEventListener("click", () => set(g.dispute(s)));
$("#ex-yes").addEventListener("click", () => set(g.extraPoint(s, true)));
$("#ex-no").addEventListener("click", () => set(g.extraPoint(s, false)));
$("#next").addEventListener("click", () => set(g.nextRound(s)));
$$("[data-undo]").forEach((b) => b.addEventListener("click", () => set(g.undo(s))));
$("#rematch").addEventListener("click", () => set(g.newGame(s.config)));
$("#new-config").addEventListener("click", () => { store.del("game"); showSetup(); });

// ---------- menu ----------
const menu = $("#menu");
const sndLabel = () => { $("#snd").textContent = cfg.sound ? "Sonido: activado" : "Sonido: silenciado"; };

$("#menu-btn").addEventListener("click", () => {
  sndLabel();
  $("#restart").textContent = "Reiniciar partida";
  $("#leave").textContent = "Nueva configuración";
  menu.showModal();
});
$("#snd").addEventListener("click", () => {
  cfg.sound = !cfg.sound;
  audio.setMuted(!cfg.sound);
  store.set("config", cfg);
  sndLabel();
});

// Destructive items need a second tap.
function confirmTap(btn, label, action) {
  btn.addEventListener("click", () => {
    if (btn.textContent !== "¿Seguro? Toca otra vez") { btn.textContent = "¿Seguro? Toca otra vez"; return; }
    btn.textContent = label;
    menu.close();
    action();
  });
}
confirmTap($("#restart"), "Reiniciar partida", () => { stopRoundClock(); set(g.newGame(s.config)); });
confirmTap($("#leave"), "Nueva configuración", () => { store.del("game"); showSetup(); });

// ---------- boot ----------
fetch(new URL("../words.json", import.meta.url))
  .then((r) => r.json())
  .then((d) => { words = d.words; });

showSetup();
