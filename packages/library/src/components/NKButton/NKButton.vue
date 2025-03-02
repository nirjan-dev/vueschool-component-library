<template>
  <button :disabled="disabled" class="btn" :class="[colorClass, sizeClass]">
    <span class="loading loading-spinner" v-if="isLoading"></span>
    <slot></slot>
  </button>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { type ColorsBrand, type ColorState } from "../../globals/colors";
import type { Sizes } from "../../globals/sizes";

const props = withDefaults(
  defineProps<{
    color?: ColorState | ColorsBrand | "ghost" | "link";
    disabled?: boolean;
    isLoading?: boolean;
    size?: Sizes;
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

const sizeClass = computed(() => {
  const sizeMap: Record<Sizes, `btn-${Sizes}`> = {
    sm: "btn-sm",
    lg: "btn-lg",
    xl: "btn-xl",
    xs: "btn-xs",
  };

  if (props.size) {
    return sizeMap[props.size];
  }
});
</script>

<style scoped></style>
