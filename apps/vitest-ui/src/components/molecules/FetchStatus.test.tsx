import { render, screen } from "@testing-library/react";
import FetchStatus from "@readlr/components/FetchStatus";

describe("FetchStatus", () => {
  it("renders last sync time", () => {
    render(<FetchStatus lastSync="11:07" />);
    expect(screen.getByText("Last sync: 11:07")).toBeInTheDocument();
  });

  it("renders Fetched label", () => {
    render(<FetchStatus lastSync="09:30" />);
    expect(screen.getByText("Fetched")).toBeInTheDocument();
  });

  it("has a fetch status aria-label", () => {
    render(<FetchStatus lastSync="11:07" />);
    expect(screen.getByLabelText("Fetch status")).toBeInTheDocument();
  });
});
