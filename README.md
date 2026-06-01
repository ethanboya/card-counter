# Card Counter — Blackjack Counting Trainer

A web app that teaches you how to count cards using the Hi-Lo system. Built as a learning tool with a tutorial, multiple levels, a full blackjack simulator to test your skills.

## Features

- **Tutorial** — A sort of powerpoint esque walkthrough covering blackjack basics, the Hi-Lo system, running count, true count, and bet sizing
- **Learn Mode** — cards dealt one at a time with live count updates, giving the user familiarity with the count of each group of cards
- **Card Drill** — A quick test on the count of each card learned just beforehand, pick +1/0/−1 for each card with instant feedback and accuracy tracking
- **6 Levels** — structured progression that unlocks as you beat the previous level. (Feedback ranges from 1 to 3 stars)
  - Level 1: Single card identification
  - Level 2: Burst mode: count 5 cards in a row
  - Level 3: Full blackjack hand then guess the count
  - Level 4: Multi-hand: 3 hands then guess the running count
  - Level 5: Speed mode: cards auto-flip on an accelerating timer
  - Level 6: True count:convert running count using decks remaining
- **Live Play** — full blackjack simulator with $1000 bankroll, betting, hit, stand, double down, and split. Persistent running count across the whole shoe with a tap-to-reveal button

## Tech Stack

- React + Vite
- Tailwind CSS
- localStorage for progress and star persistence

## Run Locally

```bash
git clone https://github.com/YOURUSERNAME/card-counter.git
cd card-counter
npm install
npm run dev
```

## What I Learned

- Built a complete multi-screen React app from scratch with state management across levels
- Implemented real blackjack logic including split, double down, and dealer rules
- Designed a progression system with localStorage persistence
- Practiced component architecture by separating game engine logic from UI
