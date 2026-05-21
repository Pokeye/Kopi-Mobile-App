import { Pressable, Text, View } from "react-native";
import Animated, { FadeInDown, Layout } from "react-native-reanimated";

import { EmptyState } from "@/components/EmptyState";
import { GlassCard } from "@/components/GlassCard";
import { Screen } from "@/components/Screen";
import Colors from "@/constants/Colors";
import { useKopiTheme } from "@/hooks/useKopiTheme";
import { formatShortDateTime } from "@/services/format";
import { useAppStore } from "@/store/useAppStore";

export default function Notifications() {
  const { colorScheme } = useKopiTheme();
  const c = Colors[colorScheme];

  const notifications = useAppStore((s) => s.notifications);
  const markRead = useAppStore((s) => s.markNotificationRead);

  return (
    <Screen petals scroll padded bottomOffset={110}>
      <Animated.View entering={FadeInDown.duration(420)}>
        <Text style={{ color: c.text, fontSize: 26, fontWeight: "900" }}>
          Notifications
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
          Delivery updates, promos, and seasonal announcements.
        </Text>
      </Animated.View>

      <View style={{ height: 16 }} />

      {notifications.length === 0 ? (
        <EmptyState title="All caught up" subtitle="No updates right now." />
      ) : (
        <View style={{ gap: 12 }}>
          {notifications.map((n) => (
            <Animated.View key={n.id} layout={Layout.springify()}>
              <Pressable
                onPress={() => markRead(n.id)}
                style={({ pressed }) => ({ opacity: pressed ? 0.75 : 1 })}
              >
                <GlassCard className="p-5">
                  <View
                    style={{
                      flexDirection: "row",
                      gap: 10,
                      alignItems: "flex-start",
                    }}
                  >
                    <View
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: 99,
                        marginTop: 6,
                        backgroundColor: n.read
                          ? "rgba(204,136,153,0.20)"
                          : c.tint,
                      }}
                    />
                    <View style={{ flex: 1 }}>
                      <Text
                        style={{
                          color: c.text,
                          fontWeight: "900",
                          fontSize: 15,
                        }}
                      >
                        {n.title}
                      </Text>
                      <Text
                        style={{
                          marginTop: 8,
                          color:
                            colorScheme === "dark"
                              ? "rgba(246,243,241,0.72)"
                              : "rgba(27,26,26,0.65)",
                          fontWeight: "600",
                          lineHeight: 20,
                        }}
                      >
                        {n.body}
                      </Text>
                      <Text
                        style={{
                          marginTop: 10,
                          color:
                            colorScheme === "dark"
                              ? "rgba(246,243,241,0.55)"
                              : "rgba(27,26,26,0.45)",
                          fontWeight: "700",
                          fontSize: 12,
                        }}
                      >
                        {formatShortDateTime(n.createdAtISO)}
                      </Text>
                    </View>
                  </View>
                </GlassCard>
              </Pressable>
            </Animated.View>
          ))}
        </View>
      )}
    </Screen>
  );
}
