import type { Meta, StoryObj } from "@storybook/react";
import SearchBar from "@readlr/components/SearchBar";

const meta: Meta<typeof SearchBar> = {
  title: "Molecules/SearchBar",
  component: SearchBar,
};

export default meta;
type Story = StoryObj<typeof SearchBar>;

export const Default: Story = {
  args: { placeholder: "Search feeds / entries" },
};
