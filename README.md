<p align="center">
  <img src="landing/public/app-icon.png" width="96" height="96" alt="Daily logo">
</p>

<h1 align="center">Daily — habits, goals and a quiet garden in Telegram</h1>

<p align="center">
  <b>Small steps, clear goals and a garden that grows with you.<br>All inside Telegram.</b>
</p>

<p align="center">
  <a href="https://t.me/theAiDailyBot"><b>Open in Telegram</b></a>
  &nbsp;·&nbsp;
  <a href="https://ivanburenin.github.io/daily-ai/">Landing page</a>
</p>

<p align="center">
  <img src="docs/screens.png" alt="Daily screens: today, habits, garden, goals and progress" width="100%">
</p>

## What is Daily

Daily is a Telegram bot with a Mini App for people who want to keep small
habits, finish goals and plan their day without another noisy app. It opens
right inside Telegram: no installs and no separate account.

You check in habits, set goals, keep tasks and notes, and earn coins for the
things you actually finish. Coins buy trees, flowers, paths, lights and pets
for a small isometric garden. The AI assistant can do the routine work in plain
words, while purchases and deletions always wait for your confirmation.

## What it does

### Habits
- Daily or selected weekdays, with a start date and an optional end date.
- Boolean, counter and duration habits.
- Streaks, best streaks and adherence.
- Check-ins for today and yesterday, with coin rewards and a streak bonus.

### Goals
- Manual check goals and numeric goals with a counter.
- Goals can be scheduled for selected weekdays; the daily plan shows only
  today's goals.
- Goals linked to a habit: progress by completed days or by the current streak.
- Deadlines, difficulty and a fixed reward for completion.
- Active, completed and archived goals.

### Tasks and notes
- Tasks for today or any chosen date, with time and priority.
- Notes are not tied to a date and stay visible every day.
- Complete, edit, move and delete with confirmation.

### Garden and shop
- A 12×12 isometric garden with ground and object layers.
- 52 shop items: trees, bushes, flowers, houses, decor, paths, water, lights,
  fences and pets.
- 12 garden themes and 6 tile textures.
- Inventory, placement, moving, rotation, replacement and selling.
- Coins are earned only on the server and stored in an append-only ledger.

### AI assistant
- Creates and edits habits, goals, tasks and notes.
- Checks in habits and completes tasks.
- Searches the shop, buys and sells items, moves and removes garden objects.
- Works in the bot and in the Mini App with one shared chat history.
- Purchases, deletions and other sensitive actions use a confirmation card.
- Habit, goal, task, note and garden changes can be undone.

### Progress
- Adherence for 7, 30 or 90 days.
- A month calendar with a detail popup for every day.
- Weekday breakdown, perfect days, streaks and best day.
- Completed goals, tasks and habits.
- Economy: earned, spent, balance and breakdown by category.

## Interface

The product interface is in Russian. The landing page is available in Russian
and English.

## Get started

1. Open the bot: **[t.me/theAiDailyBot](https://t.me/theAiDailyBot)**.
2. Tap **Start**. Daily asks your name and suggests the first habits.
3. Pick a rhythm, check in today and watch the garden grow.

Everything else stays in one place: the bot sends reminders, and the Mini App
opens from the bot menu button.

## FAQ

**Do I need to install anything?**
No. Everything runs in Telegram. The app opens from the bot.

**Where is my data stored?**
On Daily's servers. Habits, goals, notes and garden are visible only to you.

**Can I use it without the Mini App?**
Yes. The bot covers the core flow: today, habits, goals, tasks, notes,
progress, garden and the AI assistant.

**Is this open source?**
No. The product source code is private; this repository contains the public
landing page.

## Landing page

The landing page lives in [`landing/`](landing/). It is a standalone Vite +
React + TypeScript app and does not call the product API.

```bash
cd landing
npm install
npm run dev
```

Open `http://127.0.0.1:5174/`.

```bash
npm run build
```

Every push to `main` builds the landing and publishes it to GitHub Pages via
`.github/workflows/pages.yml`.

Live site: **https://ivanburenin.github.io/daily-ai/**

---

<p align="center">
  <a href="https://t.me/theAiDailyBot"><b>Open Daily in Telegram →</b></a>
</p>
