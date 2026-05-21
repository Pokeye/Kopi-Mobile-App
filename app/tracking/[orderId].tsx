import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
    FadeInDown,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
} from "react-native-reanimated";

import { EmptyState } from "@/components/EmptyState";
import { GlassCard } from "@/components/GlassCard";
import { Screen } from "@/components/Screen";
import Colors from "@/constants/Colors";
import { BRAND } from "@/constants/brand";
import { useKopiTheme } from "@/hooks/useKopiTheme";
import { useAppStore } from "@/store/useAppStore";

const STEPS: Array<{
  key: "preparing" | "out_for_delivery" | "delivered";
  title: string;
  sub: string;
}> = [
  {
    key: "preparing",
    title: "Preparing",
    sub: "Our florist is arranging your bouquet",
  },
  {
    key: "out_for_delivery",
    title: "Out for delivery",
    sub: "Your flowers are on the way",
  },
  { key: "delivered", title: "Delivered", sub: "Delivered to your doorstep" },
];

export default function Tracking() {
  const router = useRouter();
  const { orderId } = useLocalSearchParams<{ orderId: string }>();

  const { colorScheme } = useKopiTheme();
  const c = Colors[colorScheme];

  const order = useAppStore((s) => s.orders.find((o) => o.id === orderId));

  const pulse = useSharedValue(0.5);
  useEffect(() => {
    pulse.value = withRepeat(withTiming(1, { duration: 900 }), -1, true);
  }, [pulse]);

  const glow = useAnimatedStyle(() => ({ opacity: pulse.value }));

  if (!order) {
    return (
      <Screen petals scroll padded>
        <EmptyState
          title="Order not found"
          subtitle="This tracking link is unavailable."
        />
        <View style={{ height: 12 }} />
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
        >
          <Text
            style={{ color: c.tint, fontWeight: "900", textAlign: "center" }}
          >
            Go back
          </Text>
        </Pressable>
      </Screen>
    );
  }

  const stepIndex = STEPS.findIndex((s) => s.key === order.status);

  return (
    <Screen petals scroll padded>
      <Animated.View entering={FadeInDown.duration(420)}>
        <Text style={{ color: c.text, fontSize: 26, fontWeight: "900" }}>
          Order Tracking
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
          Order {order.id.toUpperCase()} · ETA {order.etaMinutes} min
        </Text>
      </Animated.View>

      <View style={{ height: 16 }} />

      <GlassCard className="p-5">
        <Text style={{ color: c.text, fontWeight: "900", fontSize: 16 }}>
          Delivery progress
        </Text>
        <View style={{ height: 14 }} />

        <View style={{ gap: 14 }}>
          {STEPS.map((s, i) => {
            const active = i <= stepIndex;
            const current = i === stepIndex;
            return (
              <View
                key={s.key}
                style={{
                  flexDirection: "row",
                  gap: 12,
                  alignItems: "flex-start",
                }}
              >
                <View style={{ width: 22, alignItems: "center" }}>
                  <View
                    style={[
                      styles.dot,
                      {
                        backgroundColor: active
                          ? c.tint
                          : "rgba(204,136,153,0.18)",
                        borderColor: active
                          ? "rgba(204,136,153,0.40)"
                          : "rgba(204,136,153,0.22)",
                      },
                    ]}
                  />
                  {i !== STEPS.length - 1 ? (
                    <View
                      style={{
                        width: 2,
                        height: 34,
                        backgroundColor: active
                          ? "rgba(204,136,153,0.45)"
                          : "rgba(204,136,153,0.18)",
                        borderRadius: 9,
                        marginTop: 6,
                      }}
                    />
                  ) : null}
                </View>

                <View style={{ flex: 1, paddingTop: 1 }}>
                  <Text style={{ color: c.text, fontWeight: "900" }}>
                    {s.title}
                  </Text>
                  <Text
                    style={{
                      marginTop: 6,
                      color:
                        colorScheme === "dark"
                          ? "rgba(246,243,241,0.72)"
                          : "rgba(27,26,26,0.65)",
                      fontWeight: "600",
                      lineHeight: 18,
                    }}
                  >
                    {s.sub}
                  </Text>
                </View>

                {current ? (
                  <Animated.View style={[styles.pulseRing, glow]} />
                ) : null}
              </View>
            );
          })}
        </View>
      </GlassCard>

      <View style={{ height: 12 }} />

      <GlassCard className="p-5">
        <Text style={{ color: c.text, fontWeight: "900", fontSize: 16 }}>
          Map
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
          Map preview placeholder (replace with a real map provider when ready).
        </Text>

        <View style={{ height: 14 }} />

        <View style={styles.mapBox}>
          <LinearGradient
            colors={BRAND.gradients.cream}
            style={StyleSheet.absoluteFill}
          />
          <Ionicons name="map-outline" size={22} color={BRAND.palette.ink} />
          <Text
            style={{
              marginTop: 8,
              fontWeight: "900",
              color: BRAND.palette.ink,
            }}
          >
            Your courier is on the way
          </Text>
        </View>
      </GlassCard>

      <View style={{ height: 12 }} />

      <Pressable
        onPress={() => router.back()}
        style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
      >
        <Text style={{ color: c.tint, fontWeight: "900", textAlign: "center" }}>
          Back
        </Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  dot: {
    width: 14,
    height: 14,
    borderRadius: 99,
    borderWidth: StyleSheet.hairlineWidth,
    marginTop: 4,
  },
  pulseRing: {
    position: "absolute",
    left: -6,
    top: -2,
    width: 26,
    height: 26,
    borderRadius: 99,
    borderWidth: 2,
    borderColor: "rgba(204,136,153,0.35)",
  },
  mapBox: {
    height: 170,
    borderRadius: 22,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(204,136,153,0.22)",
  },
});
