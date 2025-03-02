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
export const Default: Story = {};

export const Primary: Story = {
  args: {
    color: "primary"
  }
};

export const Secondary: Story = {
  args: {
    color: "secondary"
  }
};

export const Accent: Story = {
  args: {
    color: "accent"
  }
};

export const Disabled: Story = {
  args: {
    disabled: true
  }
};
