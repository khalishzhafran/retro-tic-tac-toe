import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import Game from "./game";

afterEach(cleanup);

const winningMoves = [0, 3, 1, 4, 2];
const drawMoves = [0, 1, 2, 4, 3, 5, 7, 6, 8];

async function playMoves(moves: number[]) {
  const user = userEvent.setup();
  render(<Game />);

  for (const index of moves) {
    const row = Math.floor(index / 3) + 1;
    const column = (index % 3) + 1;
    await user.click(
      screen.getByRole("button", {
        name: `Row ${row}, column ${column}, empty`,
      }),
    );
  }

  return user;
}

describe("Tic-Tac-Toe interface", () => {
  it("announces turns and disables a played square", async () => {
    const user = userEvent.setup();
    render(<Game />);

    expect(screen.getByRole("status")).toHaveTextContent("X to move.");
    expect(
      screen.getByRole("button", { name: "Reset scores" }),
    ).toBeDisabled();

    await user.click(
      screen.getByRole("button", {
        name: "Row 1, column 1, empty",
      }),
    );

    expect(screen.getByRole("status")).toHaveTextContent("O to move.");
    expect(
      screen.getByRole("button", { name: "Row 1, column 1, X" }),
    ).toBeDisabled();
  });

  it("lets a keyboard player make a move", async () => {
    const user = userEvent.setup();
    render(<Game />);

    await user.tab();
    expect(screen.getByRole("link", { name: "Skip to game" })).toHaveFocus();
    await user.tab();
    expect(
      screen.getByRole("button", {
        name: "Row 1, column 1, empty",
      }),
    ).toHaveFocus();
    await user.keyboard("{Enter}");

    expect(screen.getByRole("status")).toHaveTextContent("O to move.");
  });

  it("ends a winning round and starts a fresh round without losing scores", async () => {
    const user = await playMoves(winningMoves);
    const board = screen.getByRole("group", { name: "Tic-Tac-Toe board" });

    expect(screen.getByRole("status")).toHaveTextContent("X wins this round.");
    within(board)
      .getAllByRole("button")
      .forEach((cell) => expect(cell).toBeDisabled());
    expect(screen.getByText("X wins").parentElement).toHaveTextContent("1");

    await user.click(screen.getByRole("button", { name: "New Game" }));

    expect(screen.getByRole("status")).toHaveTextContent("X to move.");
    expect(
      screen.getByRole("button", {
        name: "Row 1, column 1, empty",
      }),
    ).toBeEnabled();
    expect(screen.getByText("X wins").parentElement).toHaveTextContent("1");
  });

  it("resets scores without changing the current round", async () => {
    const user = await playMoves(winningMoves);

    await user.click(screen.getByRole("button", { name: "Reset scores" }));

    expect(screen.getByRole("status")).toHaveTextContent("X wins this round.");
    expect(
      screen.getByRole("button", { name: "Row 1, column 1, X" }),
    ).toBeDisabled();
    expect(screen.getByText("X wins").parentElement).toHaveTextContent("0");
    expect(
      screen.getByRole("button", { name: "Reset scores" }),
    ).toBeDisabled();
  });

  it("announces a draw and credits the draw score", async () => {
    await playMoves(drawMoves);

    expect(screen.getByRole("status")).toHaveTextContent("Draw game.");
    expect(screen.getByText("Draws").parentElement).toHaveTextContent("1");
  });
});
