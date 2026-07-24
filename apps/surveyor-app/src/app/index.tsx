import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSession } from "@/lib/session";
import { colors, fontSize, radius, spacing } from "@/lib/theme";
import { SignOutButton } from "@/components/sign-out-button";

/**
 * Foundation status screen.
 *
 * Intentionally contains no survey features — it exists to prove the app boots,
 * that the auth gate resolves, and that the session reaches a screen. Real
 * surveyor flows (assignments, capture, offline queue) land in later sprints.
 */
export default function HomeScreen() {
  const { session } = useSession();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.eyebrow}>SenseGrid Surveyor</Text>
        <Text style={styles.heading}>Field app foundation is live</Text>
        <Text style={styles.body}>
          Auth, navigation, and the shared contracts package are wired. Survey capture plugs in from
          here.
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Signed in as</Text>
          <Text style={styles.cardValue}>{session?.user.email ?? "—"}</Text>
        </View>

        <SignOutButton />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, padding: spacing.xl, gap: spacing.md },
  eyebrow: {
    fontSize: fontSize.xs,
    fontWeight: "500",
    color: colors.mutedForeground,
  },
  heading: {
    fontSize: fontSize["3xl"],
    fontWeight: "600",
    letterSpacing: -0.4,
    color: colors.foreground,
  },
  body: {
    fontSize: fontSize.base,
    lineHeight: 21,
    color: colors.mutedForeground,
  },
  card: {
    marginTop: spacing.md,
    padding: spacing.lg,
    gap: spacing.xs,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
  },
  cardLabel: {
    fontSize: fontSize["2xs"],
    fontWeight: "500",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    color: colors.subtleForeground,
  },
  cardValue: { fontSize: fontSize.base, color: colors.foreground },
});
