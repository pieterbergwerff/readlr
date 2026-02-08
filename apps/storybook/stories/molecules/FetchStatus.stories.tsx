// import libs
import type { Meta, StoryObj } from "@storybook/react";

// import components
import Box from "@readlr/components/Box";
import FetchStatus from "@readlr/components/FetchStatus";

const meta: Meta<typeof FetchStatus> = {
  title: "Molecules/FetchStatus",
  component: FetchStatus,
  decorators: [
    (Story) => (
      <Box style={{ position: "relative", height: 60, width: 280 }}>
        <Story />
      </Box>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof FetchStatus>;

export const Default: Story = {
  args: { lastSync: "11:07" },
};
