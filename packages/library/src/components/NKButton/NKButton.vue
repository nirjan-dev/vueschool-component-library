<template>
  <button :disabled="disabled" class="btn" :class="colorClass">
    <slot></slot>
  </button>
</template>

<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
  color?: "primary" | "secondary" | "accent";
  disabled?: boolean;
}>();

const colorClass = computed(() => {
  return {
    primary: "btn-primary",
    secondary: "btn-secondary",
    accent: "btn-accent",
    neutral: "btn-neutral",
  }[props.color ?? "neutral"];
});
</script>

<style scoped></style>
