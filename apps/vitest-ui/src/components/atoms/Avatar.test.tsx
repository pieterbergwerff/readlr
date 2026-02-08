import { render } from "@testing-library/react";
import Avatar from "@readlr/components/Avatar";

describe("Avatar", () => {
  it("renders with aria-hidden", () => {
    const { container } = render(<Avatar />);
    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
  });

  it("applies custom className", () => {
    const { container } = render(<Avatar className="custom" />);
    expect(container.firstChild).toHaveClass("custom");
  });
});
