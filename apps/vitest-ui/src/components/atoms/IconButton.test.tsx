import { render, screen, fireEvent } from "@testing-library/react";
import IconButton from "@readlr/components/IconButton";

describe("IconButton", () => {
  it("renders icon", () => {
    render(<IconButton icon={<svg data-testid="icon" />} />);
    expect(screen.getByTestId("icon")).toBeInTheDocument();
  });

  it("renders label when provided", () => {
    render(<IconButton icon={<svg />} label="Theme" />);
    expect(screen.getByText("Theme")).toBeInTheDocument();
  });

  it("omits label element when not provided", () => {
    const { container } = render(<IconButton icon={<svg />} />);
    expect(container.querySelector("span.hidden")).toBeNull();
  });

  it("calls onClick when clicked", () => {
    const handleClick = vi.fn();
    render(<IconButton icon={<svg />} label="Test" onClick={handleClick} />);
    fireEvent.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledOnce();
  });
});
