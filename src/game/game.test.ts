import { describe, expect, it } from "vitest";
import {
  createInitialState,
  playMove,
  resetScores,
  startNewRound,
  type GameState,
} from "./game";

const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function playXWinningLine(line: number[]): GameState {
  const outsideCells = Array.from({ length: 9 }, (_, index) => index).filter(
    (index) => !line.includes(index),
  );
  let state = createInitialState();

  line.forEach((cell, move) => {
    state = playMove(state, cell);
    if (move < line.length - 1) {
      state = playMove(state, outsideCells[move]);
    }
  });

  return state;
}

describe("playMove", () => {
  it.each(winningLines.map((line) => ({ line })))(
    "detects a win across $line",
    ({ line }) => {
      const state = playXWinningLine(line);

      expect(state.result).toBe("X");
      expect(state.winningLine).toEqual(line);
      expect(state.scoreboard.xWins).toBe(1);
    },
  );

  it("detects an O win and credits O", () => {
    let state = createInitialState();
    for (const cell of [0, 3, 1, 4, 8, 5]) {
      state = playMove(state, cell);
    }

    expect(state.result).toBe("O");
    expect(state.winningLine).toEqual([3, 4, 5]);
    expect(state.scoreboard.oWins).toBe(1);
  });

  it("detects a draw when the final square is filled without a winner", () => {
    let state = createInitialState();
    for (const cell of [0, 1, 2, 4, 3, 5, 7, 6, 8]) {
      state = playMove(state, cell);
    }

    expect(state.result).toBe("draw");
    expect(state.winningLine).toEqual([]);
    expect(state.scoreboard.draws).toBe(1);
  });

  it("alternates turns only after valid moves", () => {
    const firstMove = playMove(createInitialState(), 0);

    expect(firstMove.board[0]).toBe("X");
    expect(firstMove.nextPlayer).toBe("O");
  });

  it.each([-1, 9, 1.5, Number.NaN])(
    "ignores invalid board index %s",
    (index) => {
      const state = createInitialState();

      expect(playMove(state, index)).toBe(state);
    },
  );

  it("ignores occupied cells and moves after a game ends", () => {
    let state = createInitialState();
    state = playMove(state, 0);
    const occupiedCellState = state;
    state = playMove(state, 0);
    expect(state).toBe(occupiedCellState);

    state = createInitialState();
    for (const cell of [0, 3, 1, 4, 2]) {
      state = playMove(state, cell);
    }
    const finishedState = state;

    expect(playMove(state, 5)).toBe(finishedState);
    expect(state.scoreboard.xWins).toBe(1);
  });

  it("does not mutate the previous state", () => {
    const initial = createInitialState();
    const next = playMove(initial, 0);

    expect(initial.board).toEqual(Array(9).fill(null));
    expect(initial.scoreboard.xWins).toBe(0);
    expect(next.board).not.toBe(initial.board);
  });
});

describe("round and scoreboard controls", () => {
  it("starts a fresh round while retaining session scores", () => {
    const wonRound = [0, 3, 1, 4, 2].reduce(
      playMove,
      createInitialState(),
    );
    const nextRound = startNewRound(wonRound);

    expect(nextRound.board).toEqual(Array(9).fill(null));
    expect(nextRound.nextPlayer).toBe("X");
    expect(nextRound.result).toBeNull();
    expect(nextRound.scoreboard).toEqual({
      xWins: 1,
      oWins: 0,
      draws: 0,
    });
  });

  it("resets scores without changing the current round", () => {
    const state = playMove(createInitialState(), 4);
    const reset = resetScores(state);

    expect(reset.board).toEqual(state.board);
    expect(reset.nextPlayer).toBe(state.nextPlayer);
    expect(reset.scoreboard).toEqual({ xWins: 0, oWins: 0, draws: 0 });
    expect(state.scoreboard.xWins).toBe(0);
  });
});
