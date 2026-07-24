import "react-native-url-polyfill/auto";
import * as SecureStore from "expo-secure-store";
import { createClient, type SupportedStorage } from "@supabase/supabase-js";
import { Platform } from "react-native";
import { env } from "./env";

/**
 * Supabase client for the surveyor app.
 *
 * ## Why tokens go in SecureStore, not AsyncStorage
 *
 * Supabase defaults to AsyncStorage on React Native. AsyncStorage is plain,
 * unencrypted storage — on a rooted or jailbroken device, or from any backup,
 * the refresh token is readable. A surveyor's device is a shared, field-carried
 * asset, and that token is a long-lived credential, so it belongs in the
 * platform keystore (Keychain on iOS, EncryptedSharedPreferences on Android).
 *
 * SecureStore has a ~2 KB per-value limit. Supabase sessions are comfortably
 * under it today, but the adapter below fails loudly rather than silently
 * truncating a session and producing an auth bug that only reproduces for users
 * with long-lived sessions.
 */
const secureStorage: SupportedStorage = {
  getItem: (key) => SecureStore.getItemAsync(key),
  setItem: async (key, value) => {
    if (value.length > 2048) {
      throw new Error(
        `Supabase session for "${key}" is ${value.length} bytes, over SecureStore's ~2 KB limit. ` +
          `Storing it would truncate the refresh token and break silent re-auth.`,
      );
    }
    await SecureStore.setItemAsync(key, value);
  },
  removeItem: (key) => SecureStore.deleteItemAsync(key),
};

export const supabase = createClient(env.supabaseUrl, env.supabaseAnonKey, {
  auth: {
    // SecureStore is unavailable on web (Expo's web target has no keystore).
    // Falling back to the default keeps `expo start --web` usable for
    // development; production targets are iOS and Android only.
    storage: Platform.OS === "web" ? undefined : secureStorage,
    autoRefreshToken: true,
    persistSession: true,
    // No URL to parse on native — there is no address bar for an OAuth
    // redirect to land in. Leaving this on causes a spurious parse at boot.
    detectSessionInUrl: false,
  },
});
