import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { Input } from "@/components/Input";

describe("Input", () => {
  it("renders the label", () => {
    render(<Input label="Callsign" />);
    expect(screen.getByText("Callsign")).toBeInTheDocument();
  });

  it("renders the placeholder", () => {
    render(<Input label="Callsign" placeholder="W1AW" />);
    expect(screen.getByPlaceholderText("W1AW")).toBeInTheDocument();
  });

  it("renders a hint when provided", () => {
    render(<Input label="Grid" hint="Maidenhead grid square" />);
    expect(screen.getByText("Maidenhead grid square")).toBeInTheDocument();
  });

  it("renders an error message instead of hint when error is set", () => {
    render(<Input label="Grid" hint="Maidenhead grid square" error="Required" />);
    expect(screen.getByText("Required")).toBeInTheDocument();
    expect(screen.queryByText("Maidenhead grid square")).not.toBeInTheDocument();
  });

  it("calls onChange when user types", async () => {
    const handleChange = vi.fn();
    render(<Input label="Name" onChange={handleChange} />);
    await userEvent.type(screen.getByRole("textbox"), "Alice");
    expect(handleChange).toHaveBeenCalled();
  });

  it("applies error border class when error is present", () => {
    render(<Input label="Test" error="Bad input" />);
    const input = screen.getByRole("textbox");
    expect(input.className).toContain("border-red");
  });
});
