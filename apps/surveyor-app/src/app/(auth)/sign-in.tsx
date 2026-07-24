import * as React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Controller, useForm } from "react-hook-form";
import { supabase } from "@/lib/supabase";
import { colors, fontSize, radius, spacing, TAP_TARGET } from "@/lib/theme";
import { Button } from "@/components/button";

interface SignInForm {
  email: string;
  password: string;
}

/**
 * Sign-in screen.
 *
 * On success nothing navigates here — `onAuthStateChange` fires, `AuthGate`
 * sees `authenticated`, and the redirect happens in one place.
 *
 * Errors are shown verbatim from Supabase only for genuinely actionable cases;
 * a failed credential check is reported generically so the screen cannot be
 * used to probe which email addresses exist.
 */
export default function SignInScreen() {
  const [formError, setFormError] = React.useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInForm>({ defaultValues: { email: "", password: "" } });

  const onSubmit = React.useCallback(async ({ email, password }: SignInForm) => {
    setFormError(null);
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error) {
      setFormError(
        error.message === "Invalid login credentials"
          ? "That email and password combination is not recognised."
          : error.message,
      );
    }
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        // iOS needs "padding"; on Android the OS already resizes the window and
        // "padding" double-counts the inset, pushing the form off-screen.
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
        >
          <View style={styles.header}>
            <Text style={styles.title}>SenseGrid Surveyor</Text>
            <Text style={styles.subtitle}>Sign in to start your shift</Text>
          </View>

          <View style={styles.card}>
            <Field
              label="Work email"
              error={errors.email?.message}
              control={control}
              name="email"
              rules={{
                required: "Enter your work email.",
                pattern: { value: /^\S+@\S+\.\S+$/, message: "That does not look like an email." },
              }}
              inputProps={{
                autoCapitalize: "none",
                autoComplete: "email",
                keyboardType: "email-address",
                textContentType: "username",
                placeholder: "you@sensegrid.io",
              }}
            />

            <Field
              label="Password"
              error={errors.password?.message}
              control={control}
              name="password"
              rules={{ required: "Enter your password." }}
              inputProps={{
                secureTextEntry: true,
                autoComplete: "current-password",
                textContentType: "password",
                placeholder: "••••••••",
              }}
            />

            {formError ? (
              // `role="alert"` so the failure is announced rather than silently
              // appearing above a button the user is about to press again.
              <Text accessibilityRole="alert" style={styles.formError}>
                {formError}
              </Text>
            ) : null}

            <Button
              label="Sign in"
              onPress={() => void handleSubmit(onSubmit)()}
              loading={isSubmitting}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

/**
 * A labelled, validated text field.
 *
 * Extracted rather than repeated because the label/error/`accessibilityLabel`
 * wiring is exactly the part that gets copy-pasted and then diverges.
 */
function Field({
  label,
  error,
  control,
  name,
  rules,
  inputProps,
}: {
  label: string;
  error?: string;
  control: ReturnType<typeof useForm<SignInForm>>["control"];
  name: keyof SignInForm;
  rules?: Parameters<typeof Controller<SignInForm>>[0]["rules"];
  inputProps?: React.ComponentProps<typeof TextInput>;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <Controller
        control={control}
        name={name}
        rules={rules}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            accessibilityLabel={label}
            placeholderTextColor={colors.faint}
            style={[styles.input, error ? styles.inputInvalid : null]}
            {...inputProps}
          />
        )}
      />
      {error ? <Text style={styles.fieldError}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  scroll: { flexGrow: 1, justifyContent: "center", padding: spacing.xl, gap: spacing.xl },
  header: { alignItems: "center", gap: spacing.xs },
  title: {
    fontSize: fontSize["2xl"],
    fontWeight: "600",
    letterSpacing: -0.4,
    color: colors.foreground,
  },
  subtitle: { fontSize: fontSize.base, color: colors.mutedForeground },
  card: {
    padding: spacing.xl,
    gap: spacing.lg,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.panel,
  },
  field: { gap: spacing.sm },
  label: { fontSize: fontSize.xs, fontWeight: "500", color: colors.mutedForeground },
  input: {
    minHeight: TAP_TARGET,
    paddingHorizontal: spacing.md,
    fontSize: fontSize.base,
    color: colors.foreground,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.input,
    borderRadius: radius.control,
  },
  inputInvalid: { borderColor: colors.statusCritical },
  fieldError: { fontSize: fontSize.xs, color: colors.statusCritical },
  formError: {
    padding: spacing.md,
    fontSize: fontSize.xs,
    color: colors.statusCritical,
    backgroundColor: "#FBEAEA",
    borderRadius: radius.control,
  },
});
