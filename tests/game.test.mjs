import test from "node:test";
import assert from "node:assert/strict";
import * as g from "../app/static/js/game.js";

const cfg = { names: ["Azul", "Naranja"], target: 5, min: 10, max: 20 };
const play = () => g.startRound(g.newGame(cfg), "A", 1000, () => 0.5);

test("startRound sets word and random deadline in range", () => {
  const s = play();
  assert.equal(s.phase, "playing");
  assert.equal(s.word, "A");
  assert.equal(s.startedAt, 1000);
  assert.equal(s.deadline, 1000 + 15000);
});

test("guessed moves the bomb; confirm reveals the next word", () => {
  let s = g.guessed(play(), "B");
  assert.equal(s.phase, "verify");
  assert.equal(s.holder, 1);
  assert.equal(s.guessedWord, "A");
  s = g.confirm(s);
  assert.equal(s.phase, "playing");
  assert.equal(s.word, "B");
  assert.equal(s.holder, 1);
});

test("dispute bounces back to the guessers, same word", () => {
  const s = g.dispute(g.guessed(play(), "B"));
  assert.equal(s.phase, "playing");
  assert.equal(s.holder, 0);
  assert.equal(s.word, "A");
});

test("timeout while playing: holder loses, opponent scores", () => {
  const s = g.timeout(play());
  assert.equal(s.phase, "extra");
  assert.deepEqual(s.scores, [0, 1]);
  assert.equal(s.word, "A");
});

test("timeout during verify blames the receiver and uses the hidden word", () => {
  const s = g.timeout(g.guessed(play(), "B"));
  assert.deepEqual(s.scores, [1, 0]);
  assert.equal(s.word, "B");
});

test("timeout reaching the target ends the game", () => {
  const s = g.timeout(g.startRound(g.newGame({ ...cfg, target: 1 }), "C", 0, () => 0));
  assert.equal(s.phase, "over");
  assert.equal(s.winner, 1);
});

test("extra point adds a point, records it, and starts with the scorer", () => {
  let s = g.extraPoint(g.timeout(play()), true);
  assert.equal(s.phase, "result");
  assert.deepEqual(s.scores, [0, 2]);
  assert.equal(s.rounds[0].extra, true);
  s = g.nextRound(s);
  assert.equal(s.phase, "ready");
  assert.equal(s.holder, 1);
});

test("extra point can win the game", () => {
  const start = g.startRound(g.newGame({ ...cfg, target: 2 }), "A", 0, () => 0);
  const s = g.extraPoint(g.timeout(start), true);
  assert.equal(s.phase, "over");
  assert.equal(s.winner, 1);
});

test("undo restores the state before the extra-point decision", () => {
  const s = g.undo(g.extraPoint(g.timeout(play()), true));
  assert.equal(s.phase, "extra");
  assert.deepEqual(s.scores, [0, 1]);
  assert.equal(s.rounds[0].extra, null);
});

test("pickWord avoids used words and resets when exhausted", () => {
  assert.deepEqual(g.pickWord(["a", "b"], ["a"], () => 0), { word: "b", used: ["a", "b"] });
  assert.deepEqual(g.pickWord(["a"], ["a"], () => 0), { word: "a", used: ["a"] });
});

test("pure: inputs are never mutated", () => {
  const s = play();
  const copy = structuredClone(s);
  g.timeout(s);
  assert.deepEqual(s, copy);
});
