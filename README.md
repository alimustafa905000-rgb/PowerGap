# ⚡ PowerGap

**Plan your study and work day around load-shedding.**

You enter when the power will be off and what you need to do. PowerGap builds a timetable that takes electricity, laptop battery, internet and deadlines into account.

Built with HTML, CSS and plain JavaScript. No libraries and no build step.

## Contents

- [Features](#features)
- [Getting started](#getting-started)
- [How to use](#how-to-use)
- [Example](#example)
- [How it works](#how-it-works)
- [Project structure](#project-structure)
- [Tests](#tests)
- [Limitations](#limitations)
- [Ideas for later](#ideas-for-later)

## Features

- Keeps tasks that need electricity out of power cuts
- Lets laptop tasks run on battery during a cut
- Tracks battery drain and recharging
- Holds internet tasks until power returns, unless the router has backup
- Respects deadlines and priorities
- Lists tasks that could not fit
- Remembers your task list in the browser

## Getting started

You need a modern browser and Python 3 (only to serve the files). Node.js is needed only for tests.

```bash
git clone https://github.com/alimustafa905000-rgb/PowerGap.git
cd PowerGap
python3 -m http.server 8000
```

Open <http://localhost:8000>. On Windows, use `python` in place of `python3`.

Opening `index.html` by double-clicking will not work, because browsers block JavaScript modules loaded from local files.

## How to use

1. **Power cuts:** type one per line in 24-hour time, such as `13:00-15:00`.
2. **Day and battery:** set when your day starts and ends, and how many minutes your laptop battery lasts.
3. **Router:** tick the box if your internet stays on during a cut.
4. **Add tasks:** fill in the fields below, then press **Add**.
5. **Read your plan:** the timetable updates automatically.

| Field | Meaning |
|---|---|
| Name | What the task is |
| Minutes | How long it takes, in steps of 5 |
| Needs | **Laptop** (can run on battery), **Electricity** (power must be on) or **Nothing** |
| Priority | high, medium or low |
| Deadline | Optional time it must be finished by, such as `18:00` |
| Internet | Tick if the task needs a connection |

## Example

Day from 08:00 to 22:00, one power cut from 08:00 to 10:00, no router backup:

| Task | Minutes | Needs | Internet |
|---|---|---|---|
| Revise notes | 60 | Nothing | No |
| Submit assignment | 30 | Laptop | Yes |

Result: **Revise notes** runs 08:00 to 09:00 during the cut. **Submit assignment** waits until 10:00, when the internet is back.

## How it works

1. Overlapping power cuts are merged.
2. Tasks are sorted by earliest deadline, then priority, then longest first.
3. Each task takes the earliest start time (checked every 5 minutes) where:
   - it does not overlap another task
   - the power is on, if it needs electricity
   - the internet is available, if it needs it
   - the battery never runs out
4. A task with no valid time before its deadline or the end of the day is listed as not fitting.

**Battery model:** the battery starts full. It loses 1 minute of charge for each minute of laptop work during a cut, and regains half a minute for each minute the power is on.

## Project structure

```text
PowerGap/
├── index.html          Page layout
├── styles.css          Dark theme
├── src/
│   ├── app.js          Connects the page to the logic
│   ├── scheduler.js    Orders tasks and finds time slots
│   ├── battery.js      Battery simulation
│   ├── outages.js      Merges and checks power cuts
│   ├── input.js        Reads the power cut text box
│   ├── time.js         Converts "HH:MM" to minutes and back
│   └── storage.js      Saves tasks in the browser
├── test/               Tests for the logic
└── package.json
```

## Tests

```bash
npm test
```

This uses the test runner built into Node.js, so there is nothing to install. The tests cover the time, power cut, input, battery and scheduling logic, but not the page itself.

## Limitations

- The scheduler is greedy: it may miss an arrangement that fits more tasks.
- It plans one day at a time. A power cut crossing midnight must be split.
- Only tasks are saved. Power cuts and settings reset when you reload.
- Battery use is an estimate and does not account for how heavy the work is.

## Ideas for later

- Save power cuts and settings
- Edit existing tasks
- Show the plan as a visual timeline
- Plan a whole week
