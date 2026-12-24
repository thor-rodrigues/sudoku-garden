# Design

How Ines' Sudoku Garden looks and behaves. Follow this for every screen and component.

- The flat style follows the DuoThor project. The older design system and screens artifacts show the previous outlined style; where they disagree, this file wins.

## Feel

A sunny garden cut out of paper: big flat shapes, solid blocks of colour, chunky round headings. No outlines, hairlines or shadows. Each screen has a colour of its own, and white cards sit on top of it.

## Tokens

Use these as CSS custom properties (and Tailwind theme values). Never hard-code a colour or size that has a token.

### Colour

| Token | Value | Use |
| --- | --- | --- |
| `surface` | `#dde6ff` | Page background: sky by default, set per screen with `data-tone`. Bottom sheets take the colour of their screen |
| `surface-raised` | `#ffffff` | Cards, cells, keys, secondary buttons, chips |
| `surface-locked` | `rgb(255 255 255 / 0.5)` | Locked or unearned things |
| `ink` | `#0f2a80` | Text, given digits, focus ring (navy) |
| `ink-muted` | `#43528f` | Secondary text |
| `ink-soft` | `#33437f` | Small text on pastels, key sublabels |
| `ink-locked` | `#43528f` | Text on `surface-locked` |
| `line` | `#ffffff` | Empty progress track, neutral pill |
| `line-locked` | `#9fb0ea` | Sheet handle |
| `board-gap` | `#cad6ff` | 1px gaps between cells |
| `board-frame` | `#3da873` | Board frame and gaps between 3x3 boxes |
| `leaf` | `#1b7a4c` | Primary actions, links on white cards |
| `leaf-deep` | `#17633e` | Green text on screen colours, Yours and Collected pills |
| `leaf-light` | `#3da873` | Progress fills |
| `leaf-pale` | `#cfefdb` | Seedling card, Yours and Collected pills |
| `on-leaf` | `#ffffff` | Text on `leaf` |
| `cell-peer` | `#eef2ff` | Row, column and box of the selected cell |
| `cell-match` | `#ffe08a` | Cells with the selected digit |
| `cell-wrong` | `#b2381a` | Background of a cell holding a wrong digit, whatever else is highlighted |
| `digit-player` | `#17633e` | Digits the player entered (green, never a red) |
| `digit-wrong` | `#ffffff` | Wrong digits, always on `cell-wrong`; a selected wrong cell adds a 2px inset `ink` ring |
| `petal-pale` | `#ffdcd0` | Bud card, Erase key |
| `sun` | `#ffc83d` | New badge, sticker progress fill |
| `sun-pale` | `#ffe08a` | Sprout card, Stickers and Statistics buttons, prices |
| `lilac-pale` | `#b9c9ff` | Bloom card (light blue) |
| `coral-soft` | `#ff8a6b` | The one destructive button |
| `sky-pale` | `#dde6ff` | Sky in the garden |
| `scrim` | `rgb(15 42 128 / 0.55)` | Behind bottom sheets |

Screen colours, set with `data-tone` on the screen's `<main>`: `sky` (title, Home, game), `sun` (shop), `blush` (sticker book), `cream` (difficulty, statistics), `leaf` (solved).

Illustration palette: blue `#245BFF`, navy `#0F2A80`, sky `#CAD6FF`, white, coral `#FF8A6B`, red `#D9512F`, yellow `#FFC83D`, green `#3DA873`, forest `#1B7A4C`, mint `#7CCB9D`, peach `#FFC9B8`, brown `#A85B32`.

### Type

Gabarito (display) and Figtree (body), both from Google Fonts (`next/font/google`). Gabarito is 800, or 500 for player digits. Figtree is 500, or 800 for emphasis.

| Style | Font | Size / line height | Weight | Use |
| --- | --- | --- | --- | --- |
| `hero` | Gabarito | 68 / 0.95, -2px | 800 | Title screen name only |
| `display` | Gabarito | 40 / 1, -1px | 800 | Home title only |
| `headline` | Gabarito | 30 / 1.1 | 800 | Celebration titles |
| `title` | Gabarito | 28 / 1.1 | 800 | Screen and sheet titles |
| `section` | Gabarito | 20 / 1.2 | 800 | Card titles, section headings |
| `button-lg` | Gabarito | 19 / 1.2 | 800 | Primary buttons |
| `button` | Gabarito | 18 / 1.2 | 800 | Secondary buttons |
| `label` | Gabarito | 15 / 1.2 | 800 | Sticker names, compact buttons |
| `digit-cell` | Gabarito | 22 / 1 | 800 given, 500 player | Board digits |
| `digit-key` | Gabarito | 24 / 1 | 800 | Number pad |
| `body` | Figtree | 16 / 1.45 | 500 | Descriptions, dialog text |
| `meta` | Figtree | 14 / 1.35 | 500 (800 for link-like counts) | Timers, counts, subtitles, chips |
| `tool` | Figtree | 15 / 1.2 | 800 | Undo |
| `eyebrow` | Figtree | 13 / 1.2, 0.6px, uppercase | 800 | Label above a title |
| `micro` | Figtree | 11 / 1.2 | 800 | Key sublabels, New badge |

### Spacing, radius, shadow

- Spacing: 2, 4, 8, 10, 14, 16, 20px. Screen padding: 54px top, 34px bottom, 20px sides (Home, result screens) or 16px sides (game, lists).
- Radius: 10 (board boxes), 16 (keys, tools, board frame), 24 (cards), 36 (big cards, sheet tops), 999 (buttons, chips, bars).
- Opacity: 0.45 for a finished number key; 0.4 plus `grayscale(1)` for unearned stickers and locked art.

## Rules

- **Pressable** (buttons, keys, tools, action and difficulty cards, icon buttons, the garden and sticker cards on Home): a solid fill and the `press` utility from `globals.css`, which darkens on hover and shrinks slightly on press. Board cells, stickers and shop items only darken.
- **Selected cell**: `surface-raised` with a 3px inset `leaf` ring, never pink or red, which read as a mistake. A selected wrong cell keeps its `ink` ring.
- **Locked**: `surface-locked`, faded art, and text saying how to unlock it.
- One primary (`leaf`) button per screen. The destructive `coral-soft` button is never primary; in a confirmation the safe choice is primary and sits on top.
- Each sibling choice gets its own pastel (difficulties, tools).
- Phone first, designed at 390 x 844. Tap targets at least 44 x 44px; board cells can't reach that on a phone, so sliding a finger moves the selection. Inputs at least 16px.
- Desktop from 1024px (`lg:`): Title spans the window with more flowers; Home puts actions and stickers side by side with the garden full width below; difficulty cards in a 2 x 2 grid; Puzzle solved puts the flower beside the results; the sticker book shows 7 columns; bottom sheets become centred cards.
- Focus: 3px `ink` outline, 3px offset (keyboard focus only). Board cells use a 3px inset `ink` ring instead, since their box clips outlines.
- Real `<button>` and `<a>` elements; icon-only controls get `aria-label`; board cells get labels like "Row 5, column 5, 7".
- Motion is only the press, plus one mistake moment: the cell shakes, the lost leaf falls and fades, and the wrong number fades out. Under `prefers-reduced-motion` drop everything but that last fade; the red cell and faded leaf still show the mistake.
- Keep text at 4.5:1. Text on `leaf` is `on-leaf`, never `leaf-pale`. 

## Writing

- Talk to Ines directly and warmly. Sentence case everywhere; uppercase only for `eyebrow`.
- Garden words for game ideas: plant a puzzle, a flower blooms, difficulties Seedling (easy), Sprout (medium), Bud (hard), Bloom (expert).
- Buttons say what happens: "Continue puzzle", "Keep playing", "Yes, start fresh".
- Warnings name what is lost; locked things say how to unlock them.
- No emoji. Join short facts with a middle dot: "Sprout · 04:12 · 38 left".

## Music

- The theme is `public/audio/theme.mp3`, looped. It is the user's own composition; never generate or add music.
- It starts on the first tap or key press (iPhones block sound before that), pauses when the app goes to the background, and resumes when it comes back.
- The round Music switch sits top-left on the title screen and top-right on Home. Its on/off choice is saved on the device; music is on by default.
- Sound effects live in `public/sfx/` as `tap` (any button or link; the board, Undo and number pad opt out with `data-no-tap-sound`), `start` (a new puzzle, instead of `tap`), `place`, `mistake`, `erase`, `complete` (a row, column or box finished), `solved`, `lost` (the third mistake, instead of `mistake`) and `sticker`, all `.m4a`. The current ones are generated placeholders the owner may replace. The same switch turns them off. A missing file is skipped silently.

## Icons and illustration

- UI icons: inline stroke SVG, 24px viewBox, 2.2 to 2.6px stroke, round caps and joins, `currentColor`.
- Illustrations: flat geometric SVGs in the illustration palette, no outlines. Faces are two dots and a small smile, on people and animals only. Avoid white at the edge of a shape that can sit on a white card.
- Stickers: 14 SVGs in `public/stickers`. Unearned ones are shown faded, never as a question mark. "With love" is Thor (curly hair, glasses, blue bow tie); Ines has long brown hair and a green top with a pink collar.

## Components

Built in the design system with live previews: Button, IconButton, ActionCard, DifficultyCard, SudokuBoard, NumberPad, ToolButton, GameStatus, Sticker, StickerCard, BottomSheet, Chip. Read each component's guidelines there before building it.

## Screens and flow (Version 1)

0. **Title screen** (`/`): Ines waving, the name, one Start button, and hills with the sun and flowers along the bottom. Any key also starts on desktop, where "or press any key" shows. Home lives at `/garden`.
1. **Home, no puzzle in progress**: "Start a new game" action card, "Statistics" button, garden card, sticker strip. Start goes straight to difficulty.
2. **Home, puzzle in progress**: "Continue puzzle" action card, "Start a new game" and "Statistics" secondary buttons, each on its own line, garden card, sticker strip.
3. **Start a new game?**: bottom sheet over Home, only when a puzzle is in progress. "Keep playing" (primary) or "Yes, start fresh" (destructive).
4. **What will you plant?**: Seedling, Sprout, Bud, Bloom. Bloom is locked until the player wins a Bud game.
5. **Playing**: header (back, difficulty and timer, Stickers shortcut), status row (leaves, growth bar, squares left), board, Undo, number pad. On touch, sliding a finger over the board moves the selection until it lifts, with a small magnifier above the finger (hidden for the first 150ms, so quick taps don't flash it). Three mistakes allowed, shown as leaves. A wrong number shakes, stays red for 1 second, then fades out over 0.4 seconds, leaving a normal empty cell; the lost leaf stays lost, and the third mistake stays on the board. From 1024px wide the back button and leaves sit in the window's top-left corner, Stickers and the sound toggle in the top-right, the board on the left and everything else in a 340px column on the right, with the number pad as 3 x 3 plus a full-width erase. On computers the keyboard plays too: arrows move, 1-9 place, Delete or 0 erases, Z undo.
6. **Puzzle solved**: flower in a pot, "New sticker" card when one was earned, stat chips, "Plant it in my garden" and "Play another".
7. **Sticker book**: progress, three-column grid of all 14 stickers (unearned faded), and a detail sheet on tap with how it was earned or how to earn it.
8. **Statistics** (`/statistics`): opened from its button on Home. Puzzles played (counted from the first move) and solved, fastest, slowest and average time, puzzles without a mistake, current and longest streak, and wins with best time per level. Never show losses or a win rate. "Keep my garden safe" at the bottom saves all progress to a text file and brings it back, asking first because it replaces the garden on the device.
9. **Garden shop** (`/shop`): opened from the garden card on Home. A market awning, the garden, then a grid of decorations by price. A tap opens a sheet to swap flowers for it or, once owned, to put it away or back in the garden.

## Garden and shop

- Every win is one flower to spend. Spending lowers only the flower count: wins, streaks, stickers and statistics never change.
- Nothing in the shop expires, is random or can be lost.
- Decorations, prices and positions are in `lib/shop.ts`. The art is in `public/decorations`; the cat and cow reuse the stickers.
- The garden shows up to 14 flowers, fewer where a decoration stands.
