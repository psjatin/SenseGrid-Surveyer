import * as React from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, type ViewStyle } from "react-native";
import { colors, fontSize, radius, TAP_TARGET } from "@/lib/theme";

/**
 * Button — the surveyor app's primitive.
 *
 * A deliberate parallel to `@sensegrid/ui`'s `Button` (same variant names, same
 * tokens) but a separate implementation: React Native has no DOM, no CSS
 * classes, and different accessibility primitives, so sharing the *component*
 * is not possible. What is shared — and what actually matters — is the token
 * layer and the variant vocabulary.
 *
 * Field-specific choices that differ from the web button:
 * - Minimum height is `TAP_TARGET` (48dp), not 36px. One-handed outdoor use.
 * - Pressed feedback is an opacity change rather than a hover color; there is
 *   no hover on a touch device, and `:active` needs to be unmistakable in
 *   sunlight.
 */
export type ButtonVariant = "primary" | "outline" | "ghost";

export interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
}

export function Button({
  label,
  onPress,
  variant = "primary",
  loading = false,
  disabled = false,
  style,
}: ButtonProps) {
  const isInert = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isInert}
      accessibilityRole="button"
      accessibilityLabel={label}
      // Communicates both states to TalkBack/VoiceOver. `busy` is what stops a
      // screen-reader user from tapping again during an in-flight submit.
      accessibilityState={{ disabled: isInert, busy: loading }}
      style={({ pressed }) => [
        styles.base,
        variantStyles[variant],
        pressed && !isInert && styles.pressed,
        isInert && styles.inert,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === "primary" ? colors.primaryForeground : colors.primary}
        />
      ) : (
        <Text style={[styles.label, labelStyles[variant]]}>{label}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: TAP_TARGET,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    borderRadius: radius.control,
    borderWidth: 1,
  },
  pressed: { opacity: 0.85 },
  inert: { opacity: 0.5 },
  label: { fontSize: fontSize.base, fontWeight: "600" },
});

const variantStyles = StyleSheet.create({
  primary: { backgroundColor: colors.primary, borderColor: colors.primary },
  outline: { backgroundColor: colors.card, borderColor: colors.border },
  ghost: { backgroundColor: "transparent", borderColor: "transparent" },
});

const labelStyles = StyleSheet.create({
  primary: { color: colors.primaryForeground },
  outline: { color: colors.mutedForeground },
  ghost: { color: colors.primary },
});
