import { render, screen, fireEvent } from "@testing-library/react";
import Pill from "@readlr/components/Pill";

describe("Pill", () => {
  it("renders children", () => {
    render(<Pill>Unread</Pill>);
    expect(screen.getByText("Unread")).toBeInTheDocument();
  });

  it("renders with icon", () => {
    render(<Pill icon={<svg data-testid="icon" />}>Filter</Pill>);
    expect(screen.getByTestId("icon")).toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const handleClick = vi.fn();
    render(<Pill onClick={handleClick}>Click me</Pill>);
    fireEvent.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledOnce();
  });

  it("renders as a button element", () => {
    render(<Pill>Test</Pill>);
    expect(screen.getByRole("button")).toHaveAttribute("type", "button");
  });
});
