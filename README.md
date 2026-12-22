# Huawei ICT Competition · Computing Track – Mock Exam

A timed practice exam for the Huawei ICT Competition (Computing Track), laid out like an online quiz.

**Status:** the question bank is empty. The home page says so and the Start button stays off until questions are added.

| Part | Type | Questions | Points |
|---|---|---|---|
| I | Multiple choice | 10 × 2 | 20 |
| II | Fill in the blanks | 10 × 3 | 30 |
| III | Matching | 10 × 2 | 20 |
| IV | Error debugging: a listing with 10 errors | 10 × 3 | 30 |

The parts, topics, points, time limit and exam rules are set in `bank/exam.js`.

- **Mock exam**: all parts, timer, flags, autosave, auto-submit at 0:00. A part with no questions yet is left out.
- **Practice**: one part at a time, no timer, check each answer and read why.
- Every attempt draws new questions from the bank and shuffles the options.
- Part IV: the line number and the corrected code are marked automatically. After you submit, you compare your explanation with the model answer and mark it yourself.
- Scores are saved in the browser only. Nothing is sent anywhere.

## How typed answers are marked

- **Same command, different spelling.** For a blank inside code, quotes and spacing that the shell ignores don't matter: `'{}'` = `{}`, `2> x` = `2>x`.
- **Extra words.** Typing the whole command, or the words next to the blank, is fine.
- **Numbers.** `3`, `three`, `3 times` and `once` are all read as numbers (questions with `count`).
- **Options.** For questions with `opts`, command options can come in any order: `-sh`, `-hs`, `-s -h`.
- **Other correct answers** are listed in the bank (`alts`), and answers that look right but aren't are listed too (`wrong`).
- **Part IV pieces.** Writing only the corrected part of a line counts if it covers everything that changed.
- **Disputes.** If you think an answer marked wrong is right, press **I think my answer is also right**. The official score doesn't change. The results page shows what the score would be, and **Copy** gives you a list of the disputed answers to get checked.

## Run it

Open `index.html` in a browser. No server or build step is needed.

## Add or change questions

1. `bank/exam.js`: the exam's name, time limits, permitted materials, rules, and for each part its name, topics, number of questions, points and topic quota.
2. `bank/part1.js` … `bank/part4.js`: the questions, one file per part. The comment at the top of each file shows the format. In Part I the first option is always the correct one; the app shuffles them.

After editing, run:

```bash
node tools/check-bank.js
```

It checks the format of every question, that the marking accepts every answer and alternative in the bank and rejects every answer listed as wrong, and builds 500 exams to check the topic quotas.

## Host it on GitHub Pages

1. Push this folder to a GitHub repository (it must be public on a free account).
2. In the repository, go to **Settings → Pages**, pick **Deploy from a branch**, and choose `main` and `/ (root)`.
3. The site appears at `https://<username>.github.io/<repository>/`.
