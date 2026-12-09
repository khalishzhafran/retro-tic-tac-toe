export type Player = "X" | "O";
export type Cell = Player | null;
export type GameResult = Player | "draw" | null;

export type Scoreboard = {
  xWins: number;
  oWins: number;
  draws: number;
};

export type GameState = {
  board: Cell[];
  nextPlayer: Player;
  result: GameResult;
  winningLine: number[];
  scoreboard: Scoreboard;
};

const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
] as const;

function emptyScoreboard(): Scoreboard {
  return { xWins: 0, oWins: 0, draws: 0 };
}

export function createInitialState(): GameState {
  return {
    board: Array<Cell>(9).fill(null),
    nextPlayer: "X",
    result: null,
    winningLine: [],
    scoreboard: emptyScoreboard(),
  };
}

export function playMove(state: GameState, index: number): GameState {
  if (
    !Number.isInteger(index) ||
    index < 0 ||
    index >= state.board.length ||
    state.result !== null ||
    state.board[index] !== null
  ) {
    return state;
  }

  const board = [...state.board];
  const player = state.nextPlayer;
  board[index] = player;

  const winningLine =
    WINNING_LINES.find((line) => line.every((cell) => board[cell] === player)) ??
    null;
  const result: GameResult = winningLine
    ? player
    : board.every((cell) => cell !== null)
      ? "draw"
      : null;

  let scoreboard = state.scoreboard;
  if (result === "X") {
    scoreboard = { ...scoreboard, xWins: scoreboard.xWins + 1 };
  } else if (result === "O") {
    scoreboard = { ...scoreboard, oWins: scoreboard.oWins + 1 };
  } else if (result === "draw") {
    scoreboard = { ...scoreboard, draws: scoreboard.draws + 1 };
  }

  return {
    board,
    nextPlayer: result === null ? (player === "X" ? "O" : "X") : player,
    result,
    winningLine: winningLine ? [...winningLine] : [],
    scoreboard,
  };
}

export function startNewRound(state: GameState): GameState {
  return {
    ...state,
    board: Array<Cell>(9).fill(null),
    nextPlayer: "X",
    result: null,
    winningLine: [],
  };
}

export function resetScores(state: GameState): GameState {
  return {
    ...state,
    scoreboard: emptyScoreboard(),
  };
}
