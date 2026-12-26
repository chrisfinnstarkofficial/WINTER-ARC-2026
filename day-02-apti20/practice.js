"use strict";

// The three topics rotate in the same order throughout Winter Arc.
const topics = ["Quantitative", "Logical reasoning", "Verbal"];
const questionCount = 20;
const duration = 20 * 60;

function topicFor(day) {
  return topics[(day - 1) % topics.length];
}

function dayInIndia(now) {
  const start = Date.parse("2026-12-25T00:00:00+05:30");
  const day = Math.floor((now - start) / 86400000) + 1;
  return day >= 1 && day <= 10 ? day : 2;
}

function remaining(deadline, now) {
  return Math.max(0, Math.ceil((deadline - now) / 1000));
}

function clock(seconds) {
  const minutes = Math.floor(seconds / 60);
  return [minutes, seconds % 60].map(n => String(n).padStart(2, "0")).join(":");
}

// A blank is unmarked. It must never count as a correct answer.
function score(marks) {
  const correct = marks.filter(mark => mark === "correct").length;
  const wrong = marks.filter(mark => mark === "wrong").length;
  const skipped = marks.filter(mark => mark === "skipped").length;
  const marked = correct + wrong + skipped;
  return { correct, wrong, skipped, marked, percent: Math.round(correct * 100 / marks.length) };
}

if (typeof module !== "undefined") {
  module.exports = { topicFor, dayInIndia, remaining, clock, score };
}
