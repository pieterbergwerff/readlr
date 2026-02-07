import type { Meta, StoryObj } from "@storybook/react";
import Chip from "@readlr/components/Chip";

const ClockIcon = (
  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
    <path d="M12 21a9 9 0 1 0-9-9 9 9 0 0 0 9 9Z" stroke="currentColor" strokeWidth="2" />
    <path d="M12 7v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const meta: Meta<typeof Chip> = {
  title: "Atoms/Chip",
  component: Chip,
};

export default meta;
type Story = StoryObj<typeof Chip>;

export const TextOnly: Story = {
  args: { children: "Source: All" },
};

export const WithIcon: Story = {
  args: { icon: ClockIcon, children: "Today \u2022 09:14" },
};
