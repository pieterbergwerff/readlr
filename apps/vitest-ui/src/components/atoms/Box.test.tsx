import { render, screen } from "@testing-library/react";
import Box from "@readlr/components/Box";

describe("Box", () => {
  it("renders a div by default", () => {
    render(<Box data-testid="box">Content</Box>);
    const el = screen.getByTestId("box");
    expect(el.tagName).toBe("DIV");
    expect(el).toHaveTextContent("Content");
  });

  it("renders a custom HTML element via component prop", () => {
    render(<Box component="span" data-testid="box">Span content</Box>);
    const el = screen.getByTestId("box");
    expect(el.tagName).toBe("SPAN");
  });

  it("passes className", () => {
    render(<Box className="custom" data-testid="box">Styled</Box>);
    expect(screen.getByTestId("box")).toHaveClass("custom");
  });

  it("forwards additional HTML attributes", () => {
    render(<Box role="banner" aria-label="test" data-testid="box">Accessible</Box>);
    const el = screen.getByTestId("box");
    expect(el).toHaveAttribute("role", "banner");
    expect(el).toHaveAttribute("aria-label", "test");
  });
});
