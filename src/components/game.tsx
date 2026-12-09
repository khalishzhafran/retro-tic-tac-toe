"use client";

import { useState } from "react";
import {
  createInitialState,
  playMove,
  resetScores,
  startNewRound,
} from "../game/game";

export default function Game() {
  const [game, setGame] = useState(createInitialState);
  const hasScores =
    game.scoreboard.xWins > 0 ||
    game.scoreboard.oWins > 0 ||
    game.scoreboard.draws > 0;
  const statusMessage =
    game.result === "draw"
      ? "Draw game."
      : game.result
        ? `${game.result} wins this round.`
        : `${game.nextPlayer} to move.`;
  const statusDetail =
    game.result === null
      ? "Choose an empty square."
      : "Start a new game when you are ready.";
  const statusMark = game.result === "draw" ? null : game.result ?? game.nextPlayer;

  return (
    <>
      <nav aria-label="Skip navigation" className="skip-navigation">
        <a className="skip-link" href="#main-content">
          Skip to game
        </a>
      </nav>
      <div className="page-shell">
        <header className="page-top">
          <h1 className="game-title" id="page-title">
            Tic-Tac-Toe
          </h1>
          <p className="page-intro">Pass the screen after every move.</p>
        </header>

        <main id="main-content" tabIndex={-1}>
          <section aria-label="Tic-Tac-Toe game" className="game-console">
            <div className="play-area">
              <div className="turn-status">
                {statusMark && (
                  <span aria-hidden="true" className="turn-mark">
                    {statusMark}
                  </span>
                )}
                <div className="turn-copy">
                  <p
                    aria-atomic="true"
                    aria-live="polite"
                    className="turn-message"
                    role="status"
                  >
                    {statusMessage}
                  </p>
                  <p className="turn-detail">{statusDetail}</p>
                </div>
              </div>

              <div
                aria-label="Tic-Tac-Toe board"
                className="game-board"
                id="game-board"
                role="group"
              >
                {game.board.map((cell, index) => {
                  const row = Math.floor(index / 3) + 1;
                  const column = (index % 3) + 1;
                  const isWinningCell = game.winningLine.includes(index);
                  const cellClass = [
                    "board-cell",
                    cell
                      ? `board-cell--${cell.toLowerCase()}`
                      : "board-cell--empty",
                    isWinningCell ? "board-cell--winning" : "",
                  ]
                    .filter(Boolean)
                    .join(" ");

                  return (
                    <button
                      aria-label={`Row ${row}, column ${column}, ${cell ?? "empty"}`}
                      className={cellClass}
                      disabled={cell !== null || game.result !== null}
                      key={index}
                      onClick={() =>
                        setGame((current) => playMove(current, index))
                      }
                      type="button"
                    >
                      {cell && <span aria-hidden="true">{cell}</span>}
                    </button>
                  );
                })}
              </div>
            </div>

            <aside aria-labelledby="score-heading" className="score-panel">
              <div>
                <h2 className="score-heading" id="score-heading">
                  Session score
                </h2>
                <dl className="score-list">
                  <div className="score-row">
                    <dt className="score-label">X wins</dt>
                    <dd className="score-value">{game.scoreboard.xWins}</dd>
                  </div>
                  <div className="score-row">
                    <dt className="score-label">Draws</dt>
                    <dd className="score-value">{game.scoreboard.draws}</dd>
                  </div>
                  <div className="score-row">
                    <dt className="score-label">O wins</dt>
                    <dd className="score-value">{game.scoreboard.oWins}</dd>
                  </div>
                </dl>
              </div>

              <div className="game-actions">
                <button
                  className="game-action game-action--primary"
                  onClick={() => setGame((current) => startNewRound(current))}
                  type="button"
                >
                  New Game
                </button>
                <button
                  className="game-action game-action--secondary"
                  disabled={!hasScores}
                  onClick={() => setGame((current) => resetScores(current))}
                  type="button"
                >
                  Reset scores
                </button>
              </div>

              <p className="score-note">
                Scores clear when this page refreshes.
              </p>
            </aside>
          </section>
        </main>

        <footer className="page-footer">
          Two players, one shared screen.
        </footer>
      </div>
    </>
  );
}
