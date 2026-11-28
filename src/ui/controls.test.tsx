import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Button } from "./Button";
import { Input } from "./Input";
import { NavigationItem } from "./NavigationItem";
import { Toggle } from "./Toggle";

afterEach(cleanup);

describe("Button", () => {
  it("is activatable with Enter and Space", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Go</Button>);
    const btn = screen.getByRole("button", { name: "Go" });
    btn.focus();
    await user.keyboard("{Enter}");
    await user.keyboard(" ");
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it("does not fire when disabled", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Go
      </Button>,
    );
    await user.click(screen.getByRole("button", { name: "Go" }));
    expect(onClick).not.toHaveBeenCalled();
  });
});

describe("Toggle", () => {
  it("toggles with click and keeps app onClick", async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    const onClick = vi.fn();
    render(
      <Toggle
        checked={false}
        onCheckedChange={onCheckedChange}
        onClick={onClick}
        aria-label="hints"
      />,
    );
    await user.click(screen.getByRole("switch", { name: "hints" }));
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("does not toggle when disabled", async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(
      <Toggle
        checked={false}
        disabled
        onCheckedChange={onCheckedChange}
        aria-label="hints"
      />,
    );
    await user.click(screen.getByRole("switch", { name: "hints" }));
    expect(onCheckedChange).not.toHaveBeenCalled();
  });
});

describe("Input", () => {
  it("links label to the control", async () => {
    const user = userEvent.setup();
    render(<Input label="Name" />);
    const input = screen.getByLabelText("Name");
    await user.type(input, "Oxeli");
    expect((input as HTMLInputElement).value).toBe("Oxeli");
  });
});

describe("NavigationItem", () => {
  it("marks the selected item as current page", () => {
    render(
      <>
        <NavigationItem>Play</NavigationItem>
        <NavigationItem selected>Learn</NavigationItem>
      </>,
    );
    expect(screen.getByRole("button", { name: "Learn" }).getAttribute("aria-current")).toBe(
      "page",
    );
    expect(screen.getByRole("button", { name: "Play" }).getAttribute("aria-current")).toBeNull();
  });
});
