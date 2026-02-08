import { render, screen } from "@testing-library/react";
import Label from "@readlr/components/Label";

describe("Label", () => {
  it("renders children", () => {
    render(<Label>Username</Label>);
    expect(screen.getByText("Username")).toBeInTheDocument();
  });

  it("renders as a label element", () => {
    render(<Label>Username</Label>);
    expect(screen.getByText("Username").tagName).toBe("LABEL");
  });

  it("passes htmlFor through", () => {
    render(<Label htmlFor="userName">Username</Label>);
    expect(screen.getByText("Username")).toHaveAttribute("for", "userName");
  });
});
