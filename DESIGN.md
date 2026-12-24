# Design

How Ines' Sudoku Garden looks and behaves. Follow this for every screen and component.

- Design system (tokens, components, sticker assets): https://claude.ai/artifact/Sp2mrCHjjJReEY8buskyrT
- Screens (canvas, page "Version 1"): https://claude.ai/artifact/AfCDZhW3jgeKykDuDi9Yhn

The design system artifact is the source of truth. If this file and the artifact disagree, the artifact wins; update this file to match.

## Feel

A cozy garden on a phone: cream background, leaf green, pastel flowers, smiling drawings. One bolder touch from sticker books: anything pressable has a 2px dark outline and a solid offset shadow, and moves into that shadow when pressed.

## Tokens

Use these as CSS custom properties (and Tailwind theme values). Never hard-code a colour or size that has a token.

### Colour

| Token | Value | Use |
| --- | --- | --- |
| `surface` | `#FBF5E6` | Page background, bottom sheets |
| `surface-raised` | `#FFFFFF` | Cards, cells, keys, secondary buttons, chips |
| `surface-locked` | `#F4EEDF` | Locked or unearned things |
| `ink` | `#2E3A28` | Text, outlines, hard shadows, given digits |
| `ink-muted` | `#5E6B55` | Secondary text on `surface`/`surface-raised` |
| `ink-soft` | `#4B5843` | Small text on pastels, key sublabels |
| `ink-locked` | `#6E6253` | Text on `surface-locked` |
| `line` | `#EADFC4` | Card and chip borders, empty progress track |
| `line-locked` | `#C9B48F` | Dashed border of locked cards |
| `board-gap` | `#E6DCC3` | 1px gaps between cells |
| `board-frame` | `#9CC47C` | Board frame and gaps between 3x3 boxes |
| `leaf` | `#3F7A3C` | Primary actions |
| `leaf-deep` | `#2E5E2B` | Link hover, Collected pill text |
| `leaf-light` | `#7DB36A` | Progress fills, leaves |
| `leaf-pale` | `#DCEBC9` | Seedling card, Collected pill |
| `on-leaf` | `#FFFFFF` | Text on `leaf` |
| `cell-peer` | `#F1F6E8` | Row, column and box of the selected cell |
| `cell-match` | `#CFE3B4` | Cells with the selected digit |
| `cell-wrong` | `#C93A2B` | Background of a cell holding a wrong digit, whatever else is highlighted |
| `digit-player` | `#2E5E2B` | Digits the player entered (deep green, never a red) |
| `digit-wrong` | `#FFFFFF` | Wrong digits, always on `cell-wrong`; a selected wrong cell adds a 2px inset `ink` ring |
| `petal` / `petal-pale` | `#E07A93` / `#F9D3DC` | Pink flowers / Bud card, Erase key, New badge |
| `sun` / `sun-pale` | `#F4C35B` / `#FCE3A6` | Sun, flower centres / Sprout card, Stickers button |
| `lilac` / `lilac-pale` | `#9C8FE0` / `#DCD6F5` | Lilac flowers / Bloom card, Undo |
| `marigold` | `#F2A65A` | Orange flowers, sticker progress fill |
| `coral` / `coral-soft` | `#EB6F5C` / `#F28B7A` | Sticker art / the one destructive button |
| `soil`, `clay`, `grass` | `#C9A77A`, `#D98B5F`, `#B5D396` | Illustration only |
| `scrim` | `rgba(46, 58, 40, 0.5)` | Behind bottom sheets |

Full-strength flower colours (`petal`, `sun`, `lilac`, `sky`, `marigold`, `coral`) are for drawings only, never behind small text.

### Type

Fredoka (display) and Nunito (body), both from Google Fonts (`next/font/google`). Fredoka 500/600, Nunito 500/700/800. Nunito is always 700 or 800.

| Style | Font | Size / line height | Weight | Use |
| --- | --- | --- | --- | --- |
| `hero` | Fredoka | 56 / 0.95, -1px | 600 | Title screen name only |
| `display` | Fredoka | 36 / 1.05, -0.5px | 600 | Home title only |
| `headline` | Fredoka | 30 / 1.1 | 600 | Celebration titles |
| `title` | Fredoka | 28 / 1.1 | 600 | Screen and sheet titles |
| `section` | Fredoka | 20 / 1.2 | 600 | Card titles, section headings |
| `button-lg` | Fredoka | 19 / 1.2 | 600 | Primary buttons |
| `button` | Fredoka | 18 / 1.2 | 600 | Secondary buttons |
| `label` | Fredoka | 15 / 1.2 | 600 | Sticker names, compact buttons |
| `digit-cell` | Fredoka | 22 / 1 | 600 given, 500 player | Board digits |
| `digit-key` | Fredoka | 24 / 1 | 600 | Number pad |
| `body` | Nunito | 16 / 1.45 | 700 | Descriptions, dialog text |
| `meta` | Nunito | 14 / 1.35 | 700 (800 for link-like counts) | Timers, counts, subtitles, chips |
| `tool` | Nunito | 15 / 1.2 | 800 | Undo |
| `eyebrow` | Nunito | 13 / 1.2, 0.6px, uppercase | 800 | Label above a title |
| `micro` | Nunito | 11 / 1.2 | 800 | Key sublabels, New badge |

### Spacing, radius, shadow

- Spacing: 2, 4, 8, 10, 14, 16, 20px. Screen padding: 54px top, 34px bottom, 20px sides (Home, result screens) or 16px sides (game, lists).
- Radius: 12 (board boxes), 16 (keys, tools), 20 (board frame, sticker cards), 22 (action and difficulty cards), 28 (big cards, sheet tops), 999 (buttons, chips, bars).
- Border: always 2px.
- Shadows (pressable only): `press-sm` 2px 2px 0 `ink`, `press-md` 3px 3px 0 `ink`, `press-lg` 4px 4px 0 `ink`.
- Opacity: 0.45 for a finished number key; 0.4 plus `grayscale(1)` for unearned stickers and locked art.

## Rules

- **Pressable** (buttons, keys, tools, action and difficulty cards, icon buttons): 2px `ink` border and a press shadow (`press-lg` for big actions, `press-md` for the rest). On press, translate by the shadow offset and remove the shadow. On devices with a mouse, hover lifts the element 1px up and left and grows the shadow by 1px. Board cells, which have no shadow, darken slightly on hover and press. Use the `press-md` and `press-lg` utilities in `globals.css` rather than writing these states by hand.
- **Selected cell**: `surface-raised` with a 3px inset `leaf` ring, never pink or red, which read as a mistake. A selected wrong cell keeps its `ink` ring.
- **Not pressable** (content cards, chips, board cells): no shadow; cards use a 2px `line` border.
- **Locked**: `surface-locked`, dashed `line-locked` border, no shadow, faded art, and text saying how to unlock it.
- One primary (`leaf`) button per screen. The destructive `coral-soft` button is never primary; in a confirmation the safe choice is primary and sits on top.
- Each sibling choice gets its own pastel (difficulties, tools).
- Phone first, designed at 390 x 844. Tap targets at least 44 x 44px; board cells can't reach that on a phone, so sliding a finger moves the selection. Inputs at least 16px.
- Desktop from 1024px (`lg:`): Title spans the window with more flowers; Home puts actions and stickers side by side with the garden full width below; difficulty cards in a 2 x 2 grid; Puzzle solved puts the flower beside the results; the sticker book shows 7 columns; bottom sheets become centred cards.
- Focus: 3px `ink` outline, 3px offset (keyboard focus only). Board cells use a 3px inset `ink` ring instead, since their box clips outlines.
- Real `<button>` and `<a>` elements; icon-only controls get `aria-label`; board cells get labels like "Row 5, column 5, 7".
- Motion is only the press and hover translate, plus one mistake moment: the cell shakes, the lost leaf falls and fades, and the wrong number fades out. Under `prefers-reduced-motion` drop everything but that last fade; the red cell and faded leaf still show the mistake.
- Keep text at 4.5:1. Text on `leaf` is `on-leaf`, never `leaf-pale`. The New badge is on `petal-pale`, never `petal`.

## Writing

- Talk to Ines directly and warmly. Sentence case everywhere; uppercase only for `eyebrow`.
- Garden words for game ideas: plant a puzzle, a flower blooms, difficulties Seedling (easy), Sprout (medium), Bud (hard), Bloom (expert).
- Buttons say what happens: "Continue puzzle", "Keep playing", "Yes, start fresh".
- Warnings name what is lost; locked things say how to unlock them.
- No emoji. Join short facts with a middle dot: "Sprout · 04:12 · 38 left".

## Music

- The theme is `public/audio/theme.mp3`, looped. It is the user's own composition; never generate or add music.
- It starts on the first tap or key press (iPhones block sound before that), pauses when the app goes to the background, and resumes when it comes back.
- The round Music switch sits top-left on the title screen and Home. Its on/off choice is saved on the device; music is on by default.
- Sound effects live in `public/sfx/` as `tap` (any button or link; the board, Undo and number pad opt out with `data-no-tap-sound`), `start` (a new puzzle, instead of `tap`), `place`, `mistake`, `erase`, `complete` (a row, column or box finished), `solved`, `lost` (the third mistake, instead of `mistake`) and `sticker`, all `.m4a`. The current ones are generated placeholders the owner may replace. The same switch turns them off. A missing file is skipped silently.

## Icons and illustration

- UI icons: inline stroke SVG, 24px viewBox, 2.2 to 2.6px stroke, round caps and joins, `currentColor`.
- Illustrations: flat shapes with `ink` outlines in the flower colours; faces are two dots and a small smile.
- Stickers: 14, in `public/stickers`. The owner draws them; their drawings are WebP, the rest are placeholder SVGs from the design system. Unearned ones are shown faded, never as a question mark.

## Components

Built in the design system with live previews: Button, IconButton, ActionCard, DifficultyCard, SudokuBoard, NumberPad, ToolButton, GameStatus, Sticker, StickerCard, BottomSheet, Chip. Read each component's guidelines there before building it.

## Screens and flow (Version 1)

0. **Title screen** (`/`): Ines waving, the name, the sun, a row of flowers and one Start button. Any key also starts on desktop, where "or press any key" shows. Home lives at `/garden`.
1. **Home, no puzzle in progress**: "Start a new game" action card, "Statistics" button, garden card, sticker strip. Start goes straight to difficulty.
2. **Home, puzzle in progress**: "Continue puzzle" action card, "Start a new game" and "Statistics" secondary buttons, each on its own line, garden card, sticker strip.
3. **Start a new game?**: bottom sheet over Home, only when a puzzle is in progress. "Keep playing" (primary) or "Yes, start fresh" (destructive).
4. **What will you plant?**: Seedling, Sprout, Bud, Bloom. Bloom is locked until the player wins a Bud game.
5. **Playing**: header (back, difficulty and timer, Stickers shortcut), status row (leaves, growth bar, squares left), board, Undo, number pad. On touch, sliding a finger over the board moves the selection until it lifts, with a small magnifier above the finger (hidden for the first 150ms, so quick taps don't flash it). Three mistakes allowed, shown as leaves. A wrong number shakes, stays red for 1 second, then fades out over 0.4 seconds, leaving a normal empty cell; the lost leaf stays lost, and the third mistake stays on the board. From 1024px wide the back button and leaves sit in the window's top-left corner, Stickers and the sound toggle in the top-right, the board on the left and everything else in a 340px column on the right, with the number pad as 3 x 3 plus a full-width erase. On computers the keyboard plays too: arrows move, 1-9 place, Delete or 0 erases, Z undo.
6. **Puzzle solved**: flower in a pot, "New sticker" card when one was earned, stat chips, "Plant it in my garden" and "Play another".
7. **Sticker book**: progress, three-column grid of all 14 stickers (unearned faded), and a detail sheet on tap with how it was earned or how to earn it.
8. **Statistics** (`/statistics`): opened from its button on Home. Puzzles played (counted from the first move) and solved, fastest, slowest and average time, puzzles without a mistake, current and longest streak, and wins with best time per level. Never show losses or a win rate. "Keep my garden safe" at the bottom saves all progress to a text file and brings it back, asking first because it replaces the garden on the device.
9. **Garden shop** (`/shop`): opened from the garden card on Home. The garden on top, then a grid of decorations by price. A tap opens a sheet to swap flowers for it or, once owned, to put it away or back in the garden.

## Garden and shop

- Every win is one flower to spend. Spending lowers only the flower count: wins, streaks, stickers and statistics never change.
- Nothing in the shop expires, is random or can be lost.
- Decorations, prices and positions are in `lib/shop.ts`. The owner draws the art; the SVGs in `public/decorations` are placeholders, and the cat and cow reuse the owner's sticker drawings.
- The garden shows up to 14 flowers, fewer where a decoration stands.
