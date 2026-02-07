import type { Meta, StoryObj } from "@storybook/react";
import EntryItem from "@readlr/components/EntryItem";

const meta: Meta<typeof EntryItem> = {
  title: "Molecules/EntryItem",
  component: EntryItem,
  argTypes: {
    read: { control: "boolean" },
    selected: { control: "boolean" },
    compact: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof EntryItem>;

export const Default: Story = {
  args: {
    feed: "Design Team",
    time: "09:14",
    title: "Design review \u2014 feedback & next steps",
    excerpt: "Updated spacing, toolbar states, and empty view\u2026",
  },
};

export const Selected: Story = {
  args: {
    ...Default.args,
    selected: true,
  },
};

export const Read: Story = {
  args: {
    ...Default.args,
    read: true,
  },
};

export const Compact: Story = {
  args: {
    ...Default.args,
    compact: true,
  },
};
