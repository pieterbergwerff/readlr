import { render, screen } from "@testing-library/react";
import Chip from "@readlr/components/Chip";

describe("Chip", () => {
  it("renders children", () => {
    render(<Chip>Source: All</Chip>);
    expect(screen.getByText("Source: All")).toBeInTheDocument();
  });

  it("renders with icon", () => {
    render(<Chip icon={<svg data-testid="icon" />}>With icon</Chip>);
    expect(screen.getByTestId("icon")).toBeInTheDocument();
    expect(screen.getByText("With icon")).toBeInTheDocument();
  });

  it("renders without icon", () => {
    const { container } = render(<Chip>No icon</Chip>);
    expect(container.querySelectorAll("svg")).toHaveLength(0);
  });
});
