import type { Meta, StoryObj } from "@storybook/react";
import IconButton from "@readlr/components/IconButton";

const MoonIcon = (
  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
    <path d="M21 14.5A7.5 7.5 0 0 1 9.5 3a6.8 6.8 0 0 0 0 11.5A7.5 7.5 0 0 0 21 14.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

const ShareIcon = (
  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
    <path d="M12 3v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M8 7l4-4 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M5 13v6h14v-6" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

const meta: Meta<typeof IconButton> = {
  title: "Atoms/IconButton",
  component: IconButton,
};

export default meta;
type Story = StoryObj<typeof IconButton>;

export const WithLabel: Story = {
  args: { icon: MoonIcon, label: "Theme" },
};

export const IconOnly: Story = {
  args: { icon: ShareIcon },
};
