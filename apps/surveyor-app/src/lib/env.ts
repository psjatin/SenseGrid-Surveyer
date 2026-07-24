import { z } from "zod";

/**
 * Environment configuration, validated at startup.
 *
 * On React Native there is no `process.env` at runtime — values are inlined at
 * build time by Expo. Only variables prefixed `EXPO_PUBLIC_` are inlined, and
 * everything inlined is **shipped inside the app bundle and readable by anyone
 * who unzips it**.
 *
 * That is a hard constraint, not a caveat: a service-role key, a signing
 * secret, or any credential that grants privileges beyond the signed-in user
 * must never appear here. The Supabase anon key is safe precisely because it
 * grants nothing on its own — Row Level Security decides what a request can
 * see, and RLS is enforced server-side.
 *
 * Parsing happens once at module load so a misconfigured build fails
 * immediately and loudly, rather than as a confusing network error on the first
 * screen a surveyor opens in the field.
 */
const envSchema = z.object({
  EXPO_PUBLIC_SUPABASE_URL: z.string().url("EXPO_PUBLIC_SUPABASE_URL must be a valid URL"),
  EXPO_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1, "EXPO_PUBLIC_SUPABASE_ANON_KEY is required"),
  EXPO_PUBLIC_API_URL: z.string().url("EXPO_PUBLIC_API_URL must be a valid URL"),
});

const parsed = envSchema.safeParse({
  // Referenced as full static property accesses — Expo's Babel transform
  // substitutes these literally and cannot see a dynamic `process.env[key]`.
  EXPO_PUBLIC_SUPABASE_URL: process.env.EXPO_PUBLIC_SUPABASE_URL,
  EXPO_PUBLIC_SUPABASE_ANON_KEY: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
  EXPO_PUBLIC_API_URL: process.env.EXPO_PUBLIC_API_URL,
});

if (!parsed.success) {
  const issues = parsed.error.issues.map((i) => `  • ${i.path.join(".")}: ${i.message}`).join("\n");
  throw new Error(
    `Invalid environment configuration for @sensegrid/surveyor-app:\n${issues}\n\n` +
      `Copy .env.example to .env and fill it in, then restart the bundler with ` +
      `\`pnpm --filter @sensegrid/surveyor-app dev --clear\` — Expo caches inlined ` +
      `env values, so a plain restart will not pick up changes.`,
  );
}

export const env = {
  supabaseUrl: parsed.data.EXPO_PUBLIC_SUPABASE_URL,
  supabaseAnonKey: parsed.data.EXPO_PUBLIC_SUPABASE_ANON_KEY,
  apiUrl: parsed.data.EXPO_PUBLIC_API_URL,
} as const;
