import type { Meta, StoryObj } from "@storybook/react";
import EntryCard from "@readlr/components/EntryCard";

const meta: Meta<typeof EntryCard> = {
  title: "Organisms/EntryCard",
  component: EntryCard,
  decorators: [
    (Story) => (
      <div style={{ height: 400, display: "flex" }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof EntryCard>;

export const Default: Story = {
  args: {
    source: "Design Team",
    type: "RSS",
    published: "Today \u2022 09:14",
    title: "Design review \u2014 feedback & next steps",
    children: (
      <>
        <p>This pane is scrollable. The content here demonstrates the reader view.</p>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer at lectus vel nunc aliquet egestas.</p>
        <p>More content to demonstrate scrolling behavior within the card.</p>
      </>
    ),
  },
};

export const ShortContent: Story = {
  args: {
    source: "Billing",
    type: "JSON",
    published: "Yesterday \u2022 16:02",
    title: "Your invoice is ready",
    children: <p>Short entry.</p>,
  },
};
