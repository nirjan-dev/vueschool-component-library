import type { Meta, StoryObj } from "@storybook/vue3";
import NKButton from "./NKButton.vue";

const meta = {
  title: "Atoms/NKButton",
  component: NKButton,
  render: (args) => ({
    components: { NKButton },
    setup() {
      return { args };
    },
    tags: ["autodocs"],
    template: `<NKButton v-bind="args">Button</NKButton>`,
  }),
} satisfies Meta<typeof NKButton>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Neutral: Story = {
  args: {
    color: "neutral",
  },
};

export const Primary: Story = {
  args: {
    color: "primary",
  },
};

export const Secondary: Story = {
  args: {
    color: "secondary",
  },
};

export const Accent: Story = {
  args: {
    color: "accent",
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

export const Error: Story = {
  args: {
    color: "error",
  },
};

export const Warning: Story = {
  args: {
    color: "warning"
  }
};

export const Info: Story = {
  args: {
    color: "info"
  }
};

export const Success: Story = {
  args: {
    color: "success"
  }
};

export const Ghost: Story = {
  args: {
    color: "ghost"
  }
};

export const Link: Story = {
  args: {
    color: "link"
  }
};

export const ExtraSmall: Story = {
  args: {
    color: "neutral",
    size: "xs"
  }
};

export const Small: Story = {
  args: {
    color: "neutral",
    size: "sm"
  }
};

export const Large: Story = {
  args: {
    color: "neutral",
    size: "lg"
  }
};

export const ExtraLarge: Story = {
  args: {
    color: "neutral",
    size: "xl"
  }
};

export const Loading: Story = {
  args: {
    color: "neutral",
    isLoading: true
  }
};
