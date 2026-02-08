import { render, screen, fireEvent } from "@testing-library/react";
import EntryItem from "@readlr/components/EntryItem";

describe("EntryItem", () => {
  const defaultProps = {
    feed: "Design Team",
    time: "09:14",
    title: "Design review",
    excerpt: "Updated spacing...",
  };

  it("renders feed, time, title, and excerpt", () => {
    render(<EntryItem {...defaultProps} />);
    expect(screen.getByText("Design Team")).toBeInTheDocument();
    expect(screen.getByText("09:14")).toBeInTheDocument();
    expect(screen.getByText("Design review")).toBeInTheDocument();
    expect(screen.getByText("Updated spacing...")).toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const handleClick = vi.fn();
    render(<EntryItem {...defaultProps} onClick={handleClick} />);
    fireEvent.click(screen.getByRole("listitem"));
    expect(handleClick).toHaveBeenCalledOnce();
  });

  it("renders as a listitem", () => {
    render(<EntryItem {...defaultProps} />);
    expect(screen.getByRole("listitem")).toBeInTheDocument();
  });
});
