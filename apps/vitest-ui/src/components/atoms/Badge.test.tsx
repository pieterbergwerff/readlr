import { render, screen } from "@testing-library/react";
import Badge from "@readlr/components/Badge";

describe("Badge", () => {
  it("renders the count", () => {
    render(<Badge count={42} />);
    expect(screen.getByText("42")).toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(<Badge count={5} className="custom" />);
    expect(container.firstChild).toHaveClass("custom");
  });
});
