<template>
  <button :disabled="disabled" class="btn" :class="colorClass">
    <slot></slot>
  </button>
</template>

<script setup lang="ts">
import { computed } from "vue";
import {
  colorsBrand,
  colorState,
  type ColorsBrand,
  type ColorState,
} from "../../globals/colors";

const props = withDefaults(
  defineProps<{
    color?: ColorState | ColorsBrand | "ghost" | "link";
    disabled?: boolean;
  }>(),
  {
    color: "neutral",
  }
);

const colorClass = computed(() => {
  const colorsMap: Record<typeof props.color, `btn-${typeof props.color}`> = {
    accent: "btn-accent",
    error: "btn-error",
    info: "btn-info",
    neutral: "btn-neutral",
    primary: "btn-primary",
    secondary: "btn-secondary",
    success: "btn-success",
    warning: "btn-warning",
    ghost: "btn-ghost",
    link: "btn-link",
  };

  return colorsMap[props.color];
});
</script>

<style scoped></style>
