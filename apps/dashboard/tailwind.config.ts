import type { Config } from "tailwindcss";
import preset from "@sensegrid/config/tailwind/preset";

export default {
  presets: [preset],
  content: [
    "./src/**/*.{ts,tsx}",
    // Scan the design system so its utility classes are generated here too.
    "../../packages/ui/src/**/*.{ts,tsx}",
  ],
} satisfies Config;
