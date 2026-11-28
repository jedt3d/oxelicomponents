import type { ComponentProps, ReactNode } from "react";
import { Piece } from "../pieces";
import type { PieceSide } from "../pieces";
import { cx } from "../utils/cx";
import {
  coordinateAtCell,
  isDarkSquare,
  parseCoordinate,
  type BoardPiece,
  type Coordinate,
  type LastMove,
} from "./types";
import "./Board.css";

const CELLS = [0, 1, 2, 3, 4, 5, 6, 7] as const;

export type BoardProps = Omit<ComponentProps<"div">, "children"> & {
  pieces?: BoardPiece[];
  selected?: Coordinate | null;
  lastMove?: LastMove | null;
  moveTargets?: Coordinate[];
  captureTargets?: Coordinate[];
  checkSquare?: Coordinate | null;
  showCoordinates?: boolean;
  bottomSide?: PieceSide;
  /** Accessible name from the app (no baked-in English). */
  label?: string;
  /** Accessible name for a square; defaults to the coordinate digits. */
  squareLabel?: (coordinate: Coordinate, piece: BoardPiece | undefined) => string;
  overlay?: ReactNode;
  onSquareClick?: (coordinate: Coordinate) => void;
};

export function Board({
  pieces = [],
  selected = null,
  lastMove = null,
  moveTargets = [],
  captureTargets = [],
  checkSquare = null,
  showCoordinates = true,
  bottomSide = "positive",
  label,
  squareLabel,
  overlay,
  onSquareClick,
  className,
  ...rest
}: BoardProps) {
  const byCoord = new Map(pieces.map((p) => [p.coordinate, p]));
  const moves = new Set(moveTargets);
  const captures = new Set(captureTargets);

  const columnLabels = CELLS.map((x) => {
    const coord = coordinateAtCell(x, 7, bottomSide);
    return parseCoordinate(coord).column;
  });
  const rowLabels = CELLS.map((y) => {
    const coord = coordinateAtCell(0, y, bottomSide);
    return parseCoordinate(coord).row;
  });

  return (
    <div className={cx("oxeli-board", className)} {...rest}>
      <div
        className={cx(
          "oxeli-board__frame",
          !showCoordinates && "oxeli-board__frame--bare",
        )}
      >
        {showCoordinates ? (
          <div className="oxeli-board__row-labels" aria-hidden="true">
            {rowLabels.map((row, i) => (
              <span key={`r-${i}`} className="oxeli-board__coord oxeli-text-caption">
                {row}
              </span>
            ))}
          </div>
        ) : null}

        <div className="oxeli-board__main">
          <div className="oxeli-board__grid" role="group" aria-label={label}>
            {CELLS.map((y) => (
              <div key={y} className="oxeli-board__row">
                {CELLS.map((x) => {
                  const coordinate = coordinateAtCell(x, y, bottomSide);
                  const { column, row } = parseCoordinate(coordinate);
                  const piece = byCoord.get(coordinate);
                  const dark = isDarkSquare(column, row);
                  const isSelected = selected === coordinate;
                  const isLast =
                    lastMove?.from === coordinate || lastMove?.to === coordinate;
                  const isCheck = checkSquare === coordinate;
                  const isMove = moves.has(coordinate);
                  const isCapture = captures.has(coordinate);

                  return (
                    <button
                      key={coordinate}
                      type="button"
                      className={cx(
                        "oxeli-square",
                        dark ? "oxeli-square--dark" : "oxeli-square--light",
                      )}
                      aria-label={squareLabel?.(coordinate, piece) ?? coordinate}
                      onClick={() => onSquareClick?.(coordinate)}
                    >
                      {isLast ? <span className="oxeli-marker oxeli-marker--last-move" /> : null}
                      {isSelected ? (
                        <span className="oxeli-marker oxeli-marker--selected" />
                      ) : null}
                      {piece ? (
                        <Piece kind={piece.kind} side={piece.side} size="72%" />
                      ) : null}
                      {isCheck ? <span className="oxeli-marker oxeli-marker--check" /> : null}
                      {isMove ? <span className="oxeli-marker oxeli-marker--move" /> : null}
                      {isCapture ? (
                        <span className="oxeli-marker oxeli-marker--capture" />
                      ) : null}
                    </button>
                  );
                })}
              </div>
            ))}
            {overlay ? <div className="oxeli-board__overlay">{overlay}</div> : null}
          </div>

          {showCoordinates ? (
            <div className="oxeli-board__col-labels" aria-hidden="true">
              {columnLabels.map((column, i) => (
                <span key={`c-${i}`} className="oxeli-board__coord oxeli-text-caption">
                  {column}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
