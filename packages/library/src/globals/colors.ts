export const colorsBrand = [
  "primary",
  "secondary",
  "accent",
  "neutral",
] as const;
export type ColorsBrand = (typeof colorsBrand)[number];

export const colorState = ["success", "warning", "error", "info"] as const;
export type ColorState = (typeof colorState)[number];
