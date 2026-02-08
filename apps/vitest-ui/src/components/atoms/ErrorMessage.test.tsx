import { render, screen } from "@testing-library/react";
import ErrorMessage from "@readlr/components/ErrorMessage";

describe("ErrorMessage", () => {
  it("renders a paragraph with role alert", () => {
    render(<ErrorMessage>Something went wrong</ErrorMessage>);
    const el = screen.getByRole("alert");
    expect(el.tagName).toBe("P");
    expect(el).toHaveTextContent("Something went wrong");
  });

  it("passes className", () => {
    render(<ErrorMessage className="error-style">Error</ErrorMessage>);
    expect(screen.getByRole("alert")).toHaveClass("error-style");
  });

  it("forwards additional HTML attributes", () => {
    render(<ErrorMessage data-testid="err" id="e1">Oops</ErrorMessage>);
    const el = screen.getByTestId("err");
    expect(el).toHaveAttribute("id", "e1");
  });
});
