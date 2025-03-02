import type { Meta, StoryObj } from "@storybook/vue3";
import NKButton from "./NKButton.vue";

const meta = {
  title: "Atoms/NKButton",
  component: NKButton,
} satisfies Meta<typeof NKButton>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
