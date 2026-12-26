# Apti 20

A 20-minute notebook practice timer and self-marking tool for Winter Arc. Day 2 includes 20 logical reasoning questions with worked answers. For other days, bring your own questions. The app selects the topic and keeps each day’s work separate.

## Run it

Download the project, extract the ZIP and open **index.html** from this folder in a modern browser. Keep all the files together. No packages, account or internet connection are needed.

1. Choose **Day 2**, start the timer and select **View 20 questions**. Write your answers in a notebook.
2. When you finish, reveal the answer key. Compare your work with each explanation.
3. Select **Mark answers**. Mark each question correct, wrong or skipped. To fix a mark, choose its number and mark it again.
4. Write a correction for every mistake. **Download log** saves the current day as a text file. Keep the notebook and error log for your own submission.

The timer keeps running when you switch days. Resetting it leaves the marks alone. Progress is stored locally when the browser permits it. Use one tab and download your log before changing devices, moving files or clearing browser data. Nothing is uploaded.

## How it works

- `practice.js` contains the topic schedule, time calculations and score function.
- `questions.js` pairs each Day 2 question with its worked answer.
- `app.js` connects buttons to those functions, updates the screen and stores each day's marks and notes.
- `index.html`, `style.css` and `mountains.svg` provide the layout and artwork.

The timer subtracts the current time from the finish time. This keeps it accurate when the browser slows updates in a background tab. The answer sheet stores 20 marks in an array. Each correct answer earns five percentage points. For example, 16 correct, three wrong and one skipped gives 80%. The percentage appears after all 20 are marked.

## Check the program

Mark question 1 wrong, enter a correction and switch to Day 3. Day 3 should have its own marks. Return to Day 2 and check that your correction is present. Change the mark to correct and check that the score increases while the note stays available.

Optional automated tests with Node.js 18 or newer, run from this folder.

```sh
node --test practice.test.js
```

## Credit

OpenAI Codex generated the initial implementation, artwork, practice questions, tests and documentation for this project. The app contains no prefilled student results.
