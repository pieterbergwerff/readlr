import type { Preview } from "@storybook/react";
import "./preview.css";

const preview: Preview = {
  globalTypes: {
    theme: {
      description: "Toggle light / dark mode",
      toolbar: {
        title: "Theme",
        icon: "moon",
        items: [
          { value: "light", title: "Light", icon: "sun" },
          { value: "dark", title: "Dark", icon: "moon" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: "light",
  },
  decorators: [
    (Story, context) => {
      const theme = context.globals["theme"] as string;
      document.documentElement.setAttribute("data-theme", theme);
      return Story();
    },
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
