"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { topicFor, dayInIndia, remaining, clock, score } = require("./practice.js");

test("the three subjects rotate across ten days", () => {
  const schedule = Array.from({length: 10}, (_, i) => topicFor(i + 1));
  assert.deepEqual(schedule, ["Quantitative", "Logical reasoning", "Verbal",
    "Quantitative", "Logical reasoning", "Verbal", "Quantitative",
    "Logical reasoning", "Verbal", "Quantitative"]);
});

test("the practice day changes at midnight in India", () => {
  assert.equal(dayInIndia(Date.parse("2026-12-25T18:29:59Z")), 1);
  assert.equal(dayInIndia(Date.parse("2026-12-25T18:30:00Z")), 2);
  assert.equal(dayInIndia(Date.parse("2027-01-03T18:29:59Z")), 10);
  assert.equal(dayInIndia(Date.parse("2027-01-03T18:30:00Z")), 2);
});

test("a countdown rounds up and never becomes negative", () => {
  assert.equal(clock(1200), "20:00");
  assert.equal(clock(remaining(9000, 8999)), "00:01");
  assert.equal(clock(remaining(9000, 12000)), "00:00");
});

test("unmarked questions stay separate from skipped ones", () => {
  const marks = Array(20).fill("");
  marks[0] = "skipped";
  marks[1] = "wrong";
  assert.deepEqual(score(marks), {correct: 0, wrong: 1, skipped: 1, marked: 2, percent: 0});
  marks.fill("correct", 2);
  assert.equal(score(marks).percent, 90);
  marks[1] = "correct";
  assert.equal(score(marks).percent, 95);
});
