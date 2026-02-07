import type { StorybookConfig } from "@storybook/react-vite";
import tailwindcss from "@tailwindcss/vite";

const config: StorybookConfig = {
  stories: ["../stories/**/*.stories.@(ts|tsx)"],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  addons: ["@storybook/addon-essentials"],
  viteFinal: async (config) => {
    config.plugins = config.plugins ?? [];
    config.plugins.push(tailwindcss());
    config.esbuild = {
      ...config.esbuild,
      jsx: "automatic",
    };
    config.optimizeDeps = config.optimizeDeps ?? {};
    config.optimizeDeps.include = [
      ...(config.optimizeDeps.include ?? []),
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
    ];
    config.optimizeDeps.exclude = [
      ...(config.optimizeDeps.exclude ?? []),
      "@readlr/components",
      "@readlr/common-utils",
    ];
    return config;
  },
};

export default config;
