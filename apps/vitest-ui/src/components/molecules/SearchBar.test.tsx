import { render, screen } from "@testing-library/react";
import SearchBar from "@readlr/components/SearchBar";

describe("SearchBar", () => {
  it("renders a search input with placeholder", () => {
    render(<SearchBar placeholder="Search feeds..." />);
    expect(screen.getByPlaceholderText("Search feeds...")).toBeInTheDocument();
  });

  it("renders input of type search", () => {
    render(<SearchBar placeholder="Search" />);
    expect(screen.getByRole("searchbox")).toBeInTheDocument();
  });

  it("wraps input in a search role container", () => {
    render(<SearchBar placeholder="Search" />);
    expect(screen.getByRole("search")).toBeInTheDocument();
  });
});
