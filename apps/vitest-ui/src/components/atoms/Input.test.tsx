import { render, screen } from "@testing-library/react";
import Input from "@readlr/components/Input";

describe("Input", () => {
  it("renders an input element", () => {
    render(<Input placeholder="Enter text" />);
    expect(screen.getByPlaceholderText("Enter text")).toBeInTheDocument();
  });

  it("passes type through", () => {
    render(<Input type="password" placeholder="Password" />);
    expect(screen.getByPlaceholderText("Password")).toHaveAttribute("type", "password");
  });

  it("passes className and props through", () => {
    render(<Input className="custom" data-testid="input" />);
    expect(screen.getByTestId("input")).toHaveClass("custom");
  });
});
