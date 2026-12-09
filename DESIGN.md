---
name: Retro Tic-Tac-Toe
description: A shared-screen classic, framed like an after-school arcade scorecard.
colors:
  paper: "#F4EAD6"
  paper-light: "#FFF9EF"
  ink: "#252820"
  muted: "#54584E"
  forest: "#214737"
  forest-deep: "#183629"
  paprika: "#BD4A34"
typography:
  display:
    fontFamily: "Press Start 2P, monospace"
    fontSize: "clamp(1.25rem, 4vw, 2rem)"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  headline:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "normal"
  body:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
  label:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
rounded:
  sm: "8px"
  md: "12px"
  lg: "18px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  xxl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.paper-light}"
    textColor: "{colors.forest-deep}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
    height: "48px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.paper-light}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
    height: "48px"
  board-cell:
    backgroundColor: "{colors.paper-light}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    size: "100%"
  score-row:
    textColor: "{colors.paper-light}"
    padding: "14px 0"
  skip-link:
    backgroundColor: "{colors.forest-deep}"
    textColor: "{colors.paper-light}"
    rounded: "{rounded.sm}"
    padding: "10px 14px"
---

## Overview

**Creative North Star: "The After-School Scorecard"**

Reading this as: a two-player browser game experience for people sharing one screen, in a tactile arcade scorecard language, with ENERGY 2 / RHYTHM 2 / MOTION 1.

The board is the game, not a preview of it. Warm paper and a deep green cabinet frame give the classic a familiar, hands-on feel, while the nine square controls remain the first thing players can use.

Pixel lettering belongs only to the game name and X/O marks. Clear sans-serif text carries instructions, results, and scores so the retro character never gets in the way of play.

**Key Characteristics:**
- One playable board leads the page.
- The session score stays visible without competing with the current turn.
- The interface is calm between moves and responds only when players act.

## Colors

Paper and ink establish the scorecard. Forest green gives the game frame its arcade identity and keeps the board legible. Paprika marks X and the winning line, making the one active accent easy to follow; O uses forest green and is also identified by its letter.

The fixed light palette preserves the paper scorecard metaphor and keeps a shared-screen game easy to read.

## Typography

Press Start 2P is reserved for the title and player marks because its pixel construction connects the interface to arcade lettering. Arial and Helvetica keep instructions, controls, and score labels comfortable to read at small sizes.

## Layout

On wide screens, the board and a narrow score rail sit inside one cabinet frame. On phones, the score rail moves below the board and becomes a compact row. The board keeps three equal columns and square cells at every width.

Larger gaps separate the turn status, playable board, and score rail; tighter cell gutters keep the board reading as one control.

The first screen contains the title, whose turn it is, the board, the session score, and both game controls. No navigation or promotional sections interrupt a round.

## Elevation & Depth

One soft shadow separates the cabinet frame from the paper page. Cells use a brief pressed movement rather than a stack of floating cards.

## Shapes

The cabinet uses the largest radius, while square cells and rectangular controls use smaller corners. The board gutters expose the dark cabinet beneath, so each move reads as a distinct control.

## Components

- **Board cell:** a native button with a row, column, and current mark in its accessible name. Empty cells accept a move; occupied and terminal cells are disabled.
- **Turn status:** a polite live region that names the active player, winner, or draw in text.
- **Score rail:** three labeled session totals for X wins, O wins, and draws.
- **New Game:** clears the current round while keeping session scores.
- **Reset scores:** clears the totals without changing the current round, and is disabled while all totals are zero.

Focus is always visible. Motion is limited to brief hover and pressed feedback, with reduced-motion preferences respected.

## Do's and Don'ts

- Do keep the board central and playable without setup.
- Do pair every color distinction with a letter or text label.
- Do preserve the score behavior defined in PRODUCT.md.
- Don't add game sounds, external artwork, a logo, or decorative score statistics.
- Don't use glowing gradients, persistent scanlines, nested cards, or motion that runs without a player action.
- Don't use pixel lettering for instructions or long copy.
