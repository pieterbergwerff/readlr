import { render, screen } from "@testing-library/react";
import Text from "@readlr/components/Text";

describe("Text", () => {
  it("renders a paragraph element", () => {
    render(<Text>Hello</Text>);
    const el = screen.getByText("Hello");
    expect(el.tagName).toBe("P");
  });

  it("passes className", () => {
    render(<Text className="custom">Styled</Text>);
    expect(screen.getByText("Styled")).toHaveClass("custom");
  });

  it("forwards additional HTML attributes", () => {
    render(<Text data-testid="my-text" id="txt">Content</Text>);
    const el = screen.getByTestId("my-text");
    expect(el).toHaveAttribute("id", "txt");
  });
});
