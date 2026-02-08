import { render, screen } from "@testing-library/react";
import Icon from "@readlr/components/Icon";

describe("Icon", () => {
  it("renders an svg element", () => {
    render(<Icon type="search" data-testid="icon" />);
    const el = screen.getByTestId("icon");
    expect(el.tagName).toBe("svg");
  });

  it("applies default size classes", () => {
    render(<Icon type="moon" data-testid="icon" />);
    const el = screen.getByTestId("icon");
    expect(el).toHaveClass("w-4", "h-4");
  });

  it("passes className", () => {
    render(<Icon type="clock" className="custom" data-testid="icon" />);
    expect(screen.getByTestId("icon")).toHaveClass("custom");
  });

  it("renders different icon types without error", () => {
    const types = ["compact", "moon", "clock", "sort", "share", "logout", "search"] as const;
    types.forEach((type) => {
      const { unmount } = render(<Icon type={type} data-testid="icon" />);
      expect(screen.getByTestId("icon")).toBeInTheDocument();
      unmount();
    });
  });
});
