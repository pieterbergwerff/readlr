// import libs
import type { Meta, StoryObj } from "@storybook/react";

// import components
import Box from "@readlr/components/Box";
import EntryCard from "@readlr/components/EntryCard";
import Text from "@readlr/components/Text";

const meta: Meta<typeof EntryCard> = {
  title: "Organisms/EntryCard",
  component: EntryCard,
  decorators: [
    (Story) => (
      <Box style={{ height: 400, display: "flex" }}>
        <Story />
      </Box>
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
        <Text>This pane is scrollable. The content here demonstrates the reader view.</Text>
        <Text>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer at lectus vel nunc aliquet egestas.</Text>
        <Text>More content to demonstrate scrolling behavior within the card.</Text>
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
    children: <Text>Short entry.</Text>,
  },
};
