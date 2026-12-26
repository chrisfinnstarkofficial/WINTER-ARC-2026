"use strict";
const get = id => document.getElementById(id);
const days = Array.from({length: 10}, () => ({
  marks: Array(questionCount).fill(""), seconds: duration, deadline: null
}));
let current;
let selected = 0;

for (let day = 1; day <= 10; day++) {
  get("day").add(new Option("Day " + day, day));
}
get("day").value = dayInIndia(Date.now());

function showDay() {
  const day = Number(get("day").value);
  current = days[day - 1];
  get("practice").hidden = get("jump").hidden = day !== 2;
  showAnswers(false);
  selected = Math.max(0, current.marks.indexOf(""));
  get("topic").textContent = topicFor(day);
  get("date").textContent = day <= 7 ? (24 + day) + " DEC 2026" : (day - 7) + " JAN 2027";
  updateTimer();
  drawSheet();
}

// A deadline keeps the timer accurate even in a background tab.
function updateTimer() {
  if (current.deadline) {
    current.seconds = remaining(current.deadline, Date.now());
    if (!current.seconds) current.deadline = null;
  }
  get("clock").textContent = clock(current.seconds);
  get("start").disabled = !current.seconds;
  get("start").textContent = current.deadline ? "Pause" :
    current.seconds < duration && current.seconds ? "Resume" : "Start timer";
  const status = !current.seconds ? "Time’s up! Check your answers." :
    current.deadline ? "Practice in progress" : current.seconds === duration ? "Ready to begin" : "Paused";
  if (get("status").textContent !== status) get("status").textContent = status;
}

get("start").onclick = () => {
  updateTimer();
  if (current.seconds) current.deadline = current.deadline ? null : Date.now() + current.seconds * 1000;
  updateTimer();
};
get("reset").onclick = () => {
  current.deadline = null;
  current.seconds = duration;
  updateTimer();
};
setInterval(() => { if (current.deadline) updateTimer(); }, 250);

for (let i = 0; i < questionCount; i++) {
  const button = document.createElement("button");
  button.onclick = () => { selected = i; drawSheet(); };
  get("grid").append(button);
}

function drawSheet() {
  const { marks } = current;
  const symbols = {correct: "✓", wrong: "×", skipped: "–", "": ""};
  marks.forEach((mark, i) => {
    const button = get("grid").children[i];
    button.textContent = (i + 1) + " " + symbols[mark];
    button.className = mark;
    button.setAttribute("aria-pressed", i === selected);
    button.setAttribute("aria-label", "Question " + (i + 1) + ", " + (mark || "unmarked"));
  });
  const s = score(marks);
  get("total").textContent = s.marked + " / 20 marked";
  get("active").textContent = "Question " + (selected + 1);
  get("clear").disabled = !marks[selected];
  get("result").textContent = s.correct + " / 20" + (s.marked === 20 ? "  ·  " + s.percent + "%" : "");
  document.querySelector("progress").value = s.correct;
  get("counts").textContent = s.correct + " correct   ·   " + s.wrong + " wrong   ·   " +
    s.skipped + " skipped   ·   " + (20 - s.marked) + " unmarked";
}

function markAnswer(value) {
  const { marks } = current;
  marks[selected] = value;
  if (value) {
    const next = marks.indexOf("", selected + 1);
    const firstBlank = marks.indexOf("");
    if (firstBlank !== -1) selected = next === -1 ? firstBlank : next;
  }
  drawSheet();
}

for (const button of get("choices").children) {
  button.onclick = () => markAnswer(button.value);
}
get("clear").onclick = () => markAnswer("");
get("day").onchange = showDay;
showDay();

function showAnswers(visible) {
  get("questions").classList.toggle("revealed", visible);
  get("key").textContent = visible ? "Hide answer key" : "Reveal answer key";
  get("key").setAttribute("aria-pressed", visible);
}

for (const [prompt, solution] of questions) {
  const item = document.createElement("li");
  item.textContent = prompt;
  const answer = document.createElement("p");
  answer.textContent = solution;
  item.append(answer);
  get("questions").append(item);
}
get("key").onclick = () => showAnswers(!get("questions").classList.contains("revealed"));
