import type { Config } from "tailwindcss";
import preset from "@sensegrid/config/tailwind/preset";

/**
 * Tailwind config for the design system itself (used by Storybook and tests).
 * Apps consume the same tokens via the shared preset — they do not import this.
 */
export default {
  presets: [preset],
  content: ["./src/**/*.{ts,tsx}", "./.storybook/**/*.{ts,tsx}"],
} satisfies Config;
