import type { Meta, StoryObj } from "@storybook/react";
import Badge from "@readlr/components/Badge";

const meta: Meta<typeof Badge> = {
  title: "Atoms/Badge",
  component: Badge,
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {
  args: { count: 5 },
};

export const LargeCount: Story = {
  args: { count: 142 },
};
