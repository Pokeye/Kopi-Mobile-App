import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

import { EmptyState } from "@/components/EmptyState";
import { GlassCard } from "@/components/GlassCard";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Screen } from "@/components/Screen";
import { SecondaryButton } from "@/components/SecondaryButton";
import Colors from "@/constants/Colors";
import { BRAND } from "@/constants/brand";
import { useKopiTheme } from "@/hooks/useKopiTheme";
import { formatShortDateTime } from "@/services/format";
import { useAppStore, type ThemePreference } from "@/store/useAppStore";

export default function Profile() {
  const router = useRouter();
  const { colorScheme } = useKopiTheme();
  const c = Colors[colorScheme];

  const user = useAppStore((s) => s.user);
  const logout = useAppStore((s) => s.logout);
  const themePreference = useAppStore((s) => s.themePreference);
  const setThemePreference = useAppStore((s) => s.setThemePreference);

  const orders = useAppStore((s) => s.orders);
  const updateProfileName = useAppStore((s) => s.updateProfileName);

  const [nameDraft, setNameDraft] = useState(user?.name ?? "");

  const initials = useMemo(() => {
    const v = (user?.name ?? "K").trim();
    const parts = v.split(/\s+/);
    return (parts[0]?.[0] ?? "K") + (parts[1]?.[0] ?? "");
  }, [user?.name]);

  return (
    <Screen petals scroll padded bottomOffset={110}>
      <Animated.View entering={FadeInDown.duration(420)}>
        <Text style={{ color: c.text, fontSize: 26, fontWeight: "900" }}>
          Profile
        </Text>
        <Text
          style={{
            marginTop: 10,
            color:
              colorScheme === "dark"
                ? "rgba(246,243,241,0.72)"
                : "rgba(27,26,26,0.65)",
            fontSize: 14,
            fontWeight: "600",
          }}
        >
          Settings, orders, and your cozy details.
        </Text>
      </Animated.View>

      <View style={{ height: 16 }} />

      {!user ? (
        <GlassCard className="p-5">
          <Text style={{ color: c.text, fontWeight: "900", fontSize: 16 }}>
            Not signed in
          </Text>
          <Text
            style={{
              marginTop: 10,
              color:
                colorScheme === "dark"
                  ? "rgba(246,243,241,0.72)"
                  : "rgba(27,26,26,0.65)",
              fontWeight: "600",
              lineHeight: 20,
            }}
          >
            Login to save favorites, track orders, and checkout.
          </Text>
          <View style={{ height: 14 }} />
          <PrimaryButton
            title="Login"
            onPress={() => router.replace("/(auth)/login")}
          />
        </GlassCard>
      ) : (
        <View style={{ gap: 12 }}>
          <GlassCard className="p-5">
            <View
              style={{ flexDirection: "row", gap: 12, alignItems: "center" }}
            >
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{initials.toUpperCase()}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text
                  style={{ color: c.text, fontWeight: "900", fontSize: 16 }}
                >
                  {user.name}
                </Text>
                <Text
                  style={{
                    marginTop: 6,
                    color:
                      colorScheme === "dark"
                        ? "rgba(246,243,241,0.65)"
                        : "rgba(27,26,26,0.60)",
                    fontWeight: "700",
                  }}
                >
                  {user.email}
                </Text>
              </View>
            </View>

            <View style={{ height: 12 }} />

            <Text style={{ color: c.text, fontWeight: "900", marginBottom: 8 }}>
              Edit profile
            </Text>
            <TextInput
              value={nameDraft}
              onChangeText={setNameDraft}
              placeholder="Your name"
              placeholderTextColor={
                colorScheme === "dark"
                  ? "rgba(246,243,241,0.55)"
                  : "rgba(27,26,26,0.45)"
              }
              style={{
                borderRadius: BRAND.radius.button,
                paddingVertical: 10,
                paddingHorizontal: 12,
                borderWidth: StyleSheet.hairlineWidth,
                borderColor: c.border,
                backgroundColor: c.card,
                color: c.text,
                fontWeight: "800",
              }}
            />
            <View style={{ height: 12 }} />
            <SecondaryButton
              title="Save"
              left={<Ionicons name="save-outline" size={18} color={c.text} />}
              onPress={() => updateProfileName(nameDraft)}
            />
          </GlassCard>

          <GlassCard className="p-5">
            <Text style={{ color: c.text, fontWeight: "900", fontSize: 16 }}>
              Order history
            </Text>
            <View style={{ height: 12 }} />

            {orders.length === 0 ? (
              <EmptyState
                title="No orders yet"
                subtitle="Your bouquet history will appear here after checkout."
              />
            ) : (
              <View style={{ gap: 10 }}>
                {orders.slice(0, 3).map((o) => (
                  <Pressable
                    key={o.id}
                    onPress={() => router.push(`/tracking/${o.id}`)}
                    style={({ pressed }) => ({ opacity: pressed ? 0.75 : 1 })}
                  >
                    <View
                      style={[
                        styles.orderRow,
                        { borderColor: c.border, backgroundColor: c.card },
                      ]}
                    >
                      <View style={{ flex: 1 }}>
                        <Text style={{ color: c.text, fontWeight: "900" }}>
                          Order {o.id.toUpperCase()}
                        </Text>
                        <Text
                          style={{
                            marginTop: 6,
                            color:
                              colorScheme === "dark"
                                ? "rgba(246,243,241,0.65)"
                                : "rgba(27,26,26,0.60)",
                            fontWeight: "700",
                            fontSize: 12,
                          }}
                        >
                          {formatShortDateTime(o.createdAtISO)}
                        </Text>
                      </View>
                      <Ionicons
                        name="chevron-forward"
                        size={18}
                        color={c.text}
                      />
                    </View>
                  </Pressable>
                ))}
              </View>
            )}
          </GlassCard>

          <GlassCard className="p-5">
            <Text style={{ color: c.text, fontWeight: "900", fontSize: 16 }}>
              Settings
            </Text>
            <Text
              style={{
                marginTop: 10,
                color:
                  colorScheme === "dark"
                    ? "rgba(246,243,241,0.72)"
                    : "rgba(27,26,26,0.65)",
                fontWeight: "600",
              }}
            >
              Theme
            </Text>

            <View style={{ height: 12 }} />
            <ThemeSegment
              value={themePreference}
              onChange={setThemePreference}
            />

            <View style={{ height: 14 }} />
            <SecondaryButton
              title="Logout"
              left={
                <Ionicons name="log-out-outline" size={18} color={c.text} />
              }
              onPress={logout}
            />
          </GlassCard>
        </View>
      )}
    </Screen>
  );
}

function ThemeSegment({
  value,
  onChange,
}: {
  value: ThemePreference;
  onChange: (v: ThemePreference) => void;
}) {
  const options: ThemePreference[] = ["system", "light", "dark"];
  const { colorScheme } = useKopiTheme();
  const c = Colors[colorScheme];

  return (
    <View
      style={[
        styles.segment,
        { borderColor: c.border, backgroundColor: c.card },
      ]}
    >
      {options.map((opt) => {
        const active = value === opt;
        return (
          <Pressable
            key={opt}
            onPress={() => onChange(opt)}
            style={({ pressed }) => ({ flex: 1, opacity: pressed ? 0.8 : 1 })}
          >
            <View
              style={{
                paddingVertical: 10,
                borderRadius: 14,
                backgroundColor: active
                  ? "rgba(204,136,153,0.22)"
                  : "transparent",
                borderWidth: StyleSheet.hairlineWidth,
                borderColor: active ? "rgba(204,136,153,0.35)" : "transparent",
                alignItems: "center",
              }}
            >
              <Text
                style={{ fontWeight: "900", color: active ? c.tint : c.text }}
              >
                {opt.toUpperCase()}
              </Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(204,136,153,0.22)",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(204,136,153,0.28)",
  },
  avatarText: {
    color: BRAND.palette.ink,
    fontWeight: "900",
    fontSize: 18,
  },
  orderRow: {
    borderRadius: 18,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  segment: {
    borderRadius: 18,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 6,
    flexDirection: "row",
    gap: 6,
  },
});
