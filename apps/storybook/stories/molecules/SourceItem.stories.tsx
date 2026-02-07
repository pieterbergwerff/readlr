import type { Meta, StoryObj } from "@storybook/react";
import SourceItem from "@readlr/components/SourceItem";

const meta: Meta<typeof SourceItem> = {
  title: "Molecules/SourceItem",
  component: SourceItem,
  argTypes: {
    selected: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof SourceItem>;

export const Default: Story = {
  args: { children: "Tech", count: 7 },
};

export const Selected: Story = {
  args: { children: "All", count: 20, selected: true },
};
