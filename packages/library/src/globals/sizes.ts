export const sizes = ["xs", "sm", "lg", "xl"] as const;
export type Sizes = (typeof sizes)[number];
