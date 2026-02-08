import { render, screen } from "@testing-library/react";
import Text from "@readlr/components/Text";
import EntryCard from "@readlr/components/EntryCard";

describe("EntryCard", () => {
  const defaultProps = {
    source: "Design Team",
    type: "RSS",
    published: "Today \u2022 09:14",
    title: "Design review",
  };

  it("renders all metadata fields", () => {
    render(<EntryCard {...defaultProps}><Text>Content</Text></EntryCard>);
    expect(screen.getByText("Design Team")).toBeInTheDocument();
    expect(screen.getByText("RSS")).toBeInTheDocument();
    expect(screen.getByText("Today \u2022 09:14")).toBeInTheDocument();
    expect(screen.getByText("Design review")).toBeInTheDocument();
  });

  it("renders field labels", () => {
    render(<EntryCard {...defaultProps}><Text>Content</Text></EntryCard>);
    expect(screen.getByText("Source")).toBeInTheDocument();
    expect(screen.getByText("Type")).toBeInTheDocument();
    expect(screen.getByText("Published")).toBeInTheDocument();
    expect(screen.getByText("Title")).toBeInTheDocument();
  });

  it("renders children content", () => {
    render(<EntryCard {...defaultProps}><Text>Test content</Text></EntryCard>);
    expect(screen.getByText("Test content")).toBeInTheDocument();
  });
});
