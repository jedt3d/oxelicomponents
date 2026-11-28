import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Board } from "./Board";
import { cellOf, coordinateAtCell, isDarkSquare } from "./types";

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
});
