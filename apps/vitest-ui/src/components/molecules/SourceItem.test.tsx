import { render, screen, fireEvent } from "@testing-library/react";
import SourceItem from "@readlr/components/SourceItem";

describe("SourceItem", () => {
  it("renders label and count", () => {
    render(<SourceItem count={7}>Tech</SourceItem>);
    expect(screen.getByText("Tech")).toBeInTheDocument();
    expect(screen.getByText("7")).toBeInTheDocument();
  });

  it("marks as current page when selected", () => {
    render(<SourceItem count={20} selected>All</SourceItem>);
    expect(screen.getByRole("button")).toHaveAttribute("aria-current", "page");
  });

  it("does not set aria-current when not selected", () => {
    render(<SourceItem count={3}>Design</SourceItem>);
    expect(screen.getByRole("button")).not.toHaveAttribute("aria-current");
  });

  it("calls onClick when clicked", () => {
    const handleClick = vi.fn();
    render(<SourceItem count={5} onClick={handleClick}>Saved</SourceItem>);
    fireEvent.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledOnce();
  });
});
