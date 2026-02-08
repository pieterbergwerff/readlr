import { render, screen } from "@testing-library/react";
import Form from "@readlr/components/Form";

describe("Form", () => {
  it("renders children", () => {
    render(<Form><span>content</span></Form>);
    expect(screen.getByText("content")).toBeInTheDocument();
  });

  it("renders as a form element", () => {
    render(<Form data-testid="form" />);
    expect(screen.getByTestId("form").tagName).toBe("FORM");
  });

  it("passes className and props through", () => {
    render(<Form className="custom" data-testid="form" />);
    expect(screen.getByTestId("form")).toHaveClass("custom");
  });
});
