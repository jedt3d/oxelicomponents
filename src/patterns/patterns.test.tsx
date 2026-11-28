import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LessonRow } from "./LessonRow";
import { SelectableCard } from "./SelectableCard";

afterEach(cleanup);

describe("LessonRow", () => {
  it("locks interaction when state is locked", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <LessonRow state="locked" label="3 · Check" trailing="Locked" onClick={onClick} />,
    );
    const row = screen.getByRole("button", { name: /3 · Check/i });
    expect((row as HTMLButtonElement).disabled).toBe(true);
    await user.click(row);
    expect(onClick).not.toHaveBeenCalled();
  });
});

describe("SelectableCard", () => {
  it("exposes radio checked state", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <div role="radiogroup" aria-label="mode">
        <SelectableCard
          selected
          title="Two Players"
          description="Local"
          onClick={onSelect}
        />
        <SelectableCard title="Versus AI" description="Computer" onClick={onSelect} />
      </div>,
    );
    expect(
      screen.getByRole("radio", { name: /Two Players/i }).getAttribute("aria-checked"),
    ).toBe("true");
    expect(
      screen.getByRole("radio", { name: /Versus AI/i }).getAttribute("aria-checked"),
    ).toBe("false");
    await user.click(screen.getByRole("radio", { name: /Versus AI/i }));
    expect(onSelect).toHaveBeenCalled();
  });
});
