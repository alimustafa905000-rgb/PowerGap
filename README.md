# ⚡ PowerGap

Plan study and work tasks around load-shedding.

Tell PowerGap when the power will be off and what you need to do. It builds a timetable that:

- keeps tasks needing electricity out of power cuts
- uses laptop battery during cuts, and tracks recharging
- waits for power before internet tasks, unless your router has backup
- respects deadlines and priorities, and lists what does not fit

## Run it

```bash
python3 -m http.server 8000
```

Open http://localhost:8000. No installation or build step is needed.

## Test it

```bash
npm test
```

## How it works

Tasks are sorted by deadline, priority and length. Each one gets the earliest free slot (checked every 5 minutes) where its needs are met and a minute-by-minute battery simulation never drops below zero.

## Limits

The scheduler is greedy, so it may miss an arrangement that fits more tasks. It plans one day at a time and assumes the battery starts full.
