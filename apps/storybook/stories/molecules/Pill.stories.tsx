import type { Meta, StoryObj } from "@storybook/react";
import Pill from "@readlr/components/Pill";

const ClockIcon = (
  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
    <path d="M12 21a9 9 0 1 0-9-9 9 9 0 0 0 9 9Z" stroke="currentColor" strokeWidth="2" />
    <path d="M12 7v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const meta: Meta<typeof Pill> = {
  title: "Molecules/Pill",
  component: Pill,
  argTypes: {
    active: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof Pill>;

export const Default: Story = {
  args: { children: "Unread", icon: ClockIcon },
};

export const Active: Story = {
  args: { children: "Unread", icon: ClockIcon, active: true },
};

export const TextOnly: Story = {
  args: { children: "Date" },
};
