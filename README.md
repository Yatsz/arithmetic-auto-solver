# Arithmetic Auto-Solver

A Chrome extension that assists with [Zetamac](https://arithmetic.zetamac.com/) arithmetic games by replacing your keystrokes with the correct answer digits.

## How It Works

When you type in the answer input, each keystroke you press fills in the next correct digit of the answer instead of the key you actually pressed. The number of keystrokes required matches the number of digits in the answer, so it looks like you're genuinely typing.

For example, if the problem is `4 × 98` (answer: `392`):
- Press any key → `3`
- Press any key → `39`
- Press any key → `392` (auto-submits)

Supports all four operations: addition, subtraction, multiplication, and division.

## Installation

1. Clone this repository
2. Open `chrome://extensions` in Chrome
3. Enable **Developer mode** (top right toggle)
4. Click **Load unpacked** and select this folder
5. Navigate to [arithmetic.zetamac.com](https://arithmetic.zetamac.com/) and start a game

## Files

- `manifest.json` — Chrome extension manifest (Manifest V3)
- `content.js` — Content script that intercepts keystrokes and solves problems
