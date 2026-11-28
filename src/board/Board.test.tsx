import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Board } from "./Board";
import { cellOf, coordinateAtCell, isDarkSquare } from "./types";

const themesCss = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), "../tokens/themes.css"),
  "utf8",
);

afterEach(cleanup);

describe("Oxeli board geometry", () => {
  it("marks 11 dark (R-02)", () => {
    expect(isDarkSquare(1, 1)).toBe(true);
    expect(isDarkSquare(1, 2)).toBe(false);
  });

  it("maps cells with Positive at the bottom", () => {
    expect(cellOf("11", "positive")).toEqual({ x: 0, y: 7 });
    expect(coordinateAtCell(0, 7, "positive")).toBe("11");
  });

  it("maps cells with Negative at the bottom", () => {
    expect(cellOf("11", "negative")).toEqual({ x: 7, y: 0 });
    expect(coordinateAtCell(7, 0, "negative")).toBe("11");
  });
});

describe("Board", () => {
  it("reports Oxeli coordinates on click", () => {
    const onSquareClick = vi.fn();
    render(<Board label="board" onSquareClick={onSquareClick} />);
    fireEvent.click(screen.getByRole("button", { name: "11" }));
    expect(onSquareClick).toHaveBeenCalledWith("11");
  });

  it("flips 11 when Negative is at the bottom", () => {
    const onSquareClick = vi.fn();
    const { container } = render(
      <Board label="board" bottomSide="negative" onSquareClick={onSquareClick} />,
    );
    const buttons = container.querySelectorAll("button.oxeli-square");
    // top-right cell with Negative at bottom is 11
    fireEvent.click(buttons[7]!);
    expect(onSquareClick).toHaveBeenCalledWith("11");
  });

  it("stacks selected, last-move, and check markers on one square", () => {
    render(
      <Board
        label="board"
        selected="45"
        lastMove={{ from: "44", to: "45" }}
        checkSquare="45"
      />,
    );
    const square = screen.getByRole("button", { name: "45" });
    expect(square.querySelector(".oxeli-marker--last-move")).not.toBeNull();
    expect(square.querySelector(".oxeli-marker--selected")).not.toBeNull();
    expect(square.querySelector(".oxeli-marker--check")).not.toBeNull();
    expect(square.querySelectorAll(".oxeli-marker")).toHaveLength(3);
  });

  it("uses squareLabel when provided", () => {
    render(
      <Board
        label="board"
        pieces={[{ coordinate: "45", kind: "e", side: "positive" }]}
        squareLabel={(coordinate, piece) =>
          piece ? `${coordinate} ${piece.kind}` : coordinate
        }
      />,
    );
    expect(screen.getByRole("button", { name: "45 e" })).toBeTruthy();
  });

  it("drops the coordinate gutter when showCoordinates is false", () => {
    const { container } = render(<Board label="board" showCoordinates={false} />);
    expect(container.querySelector(".oxeli-board__frame--bare")).not.toBeNull();
    expect(container.querySelector(".oxeli-board__row-labels")).toBeNull();
    expect(container.querySelector(".oxeli-board__col-labels")).toBeNull();
  });
});

describe("theme board tokens", () => {
  it("does not reassign board/piece vars in the dark block", () => {
    const dark = themesCss.split('[data-oxeli-theme="dark"]')[1] ?? "";
    expect(dark).not.toMatch(/--oxeli-piece-ink\s*:/);
    expect(dark).not.toMatch(/--oxeli-piece-face\s*:/);
    expect(dark).not.toMatch(/--oxeli-board-light\s*:/);
    expect(dark).not.toMatch(/--oxeli-board-hatch\s*:/);
    expect(dark).not.toMatch(/--oxeli-marker-/);
  });
});
