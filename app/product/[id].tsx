import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { Dimensions, Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
    Extrapolation,
    FadeInDown,
    interpolate,
    type SharedValue,
    useAnimatedScrollHandler,
    useAnimatedStyle,
    useSharedValue,
} from "react-native-reanimated";

import { EmptyState } from "@/components/EmptyState";
import { FlowerArtwork } from "@/components/FlowerArtwork";
import { GlassCard } from "@/components/GlassCard";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Screen } from "@/components/Screen";
import Colors from "@/constants/Colors";
import { BRAND } from "@/constants/brand";
import { useKopiTheme } from "@/hooks/useKopiTheme";
import { getProductById } from "@/services/catalog";
import { formatPrice } from "@/services/format";
import { useAppStore } from "@/store/useAppStore";

const { width } = Dimensions.get("window");

export default function ProductDetails() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const { colorScheme } = useKopiTheme();
  const c = Colors[colorScheme];

  const product = useMemo(
    () => (id ? getProductById(String(id)) : undefined),
    [id],
  );

  const isFav = useAppStore((s) =>
    product ? Boolean(s.favorites[product.id]) : false,
  );
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);
  const addToCart = useAppStore((s) => s.addToCart);

  const [qty, setQty] = useState(1);
  const x = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler({
    onScroll: (e) => {
      x.value = e.contentOffset.x;
    },
  });

  if (!product) {
    return (
      <Screen petals scroll padded>
        <EmptyState
          title="Bouquet not found"
          subtitle="This product is unavailable."
        />
      </Screen>
    );
  }

  return (
    <Screen
      petals
      scroll
      padded
      header={
        <View
          style={{
            paddingHorizontal: 20,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => ({ opacity: pressed ? 0.65 : 1 })}
          >
            <View style={styles.roundBtn}>
              <Ionicons name="chevron-back" size={18} color={c.text} />
            </View>
          </Pressable>

          <Pressable
            onPress={() => toggleFavorite(product.id)}
            style={({ pressed }) => ({ opacity: pressed ? 0.65 : 1 })}
          >
            <View style={styles.roundBtn}>
              <Ionicons
                name={isFav ? "heart" : "heart-outline"}
                size={18}
                color={isFav ? BRAND.palette.puce : c.text}
              />
            </View>
          </Pressable>
        </View>
      }
    >
      <Animated.View entering={FadeInDown.duration(420)}>
        <Text style={{ color: c.text, fontSize: 26, fontWeight: "900" }}>
          {product.name}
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
          ★ {product.rating.toFixed(1)} · {product.reviewsCount} reviews
        </Text>
      </Animated.View>

      <View style={{ height: 14 }} />

      <GlassCard className="p-5">
        <Animated.FlatList
          data={[0, 1, 2]}
          keyExtractor={(i) => String(i)}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={onScroll}
          scrollEventThrottle={16}
          renderItem={({ item }) => (
            <View
              style={{
                width: width - 40,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FlowerArtwork
                type={product.type}
                size={item === 1 ? 270 : 250}
              />
            </View>
          )}
        />

        <View style={{ height: 12 }} />

        <View
          style={{ flexDirection: "row", justifyContent: "center", gap: 8 }}
        >
          {[0, 1, 2].map((i) => (
            <CarouselDot key={i} i={i} x={x} />
          ))}
        </View>
      </GlassCard>

      <View style={{ height: 12 }} />

      <GlassCard className="p-5">
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text style={{ color: c.text, fontSize: 20, fontWeight: "900" }}>
            {formatPrice(product.price)}
          </Text>
          <View style={styles.badge}>
            <Text
              style={[
                styles.badgeText,
                {
                  color:
                    colorScheme === "dark"
                      ? "rgba(246,243,241,0.78)"
                      : "rgba(27,26,26,0.75)",
                },
              ]}
            >
              Delivery ~ 45 min
            </Text>
          </View>
        </View>

        <Text
          style={{
            marginTop: 12,
            color:
              colorScheme === "dark"
                ? "rgba(246,243,241,0.75)"
                : "rgba(27,26,26,0.65)",
            fontWeight: "600",
            lineHeight: 20,
          }}
        >
          {product.description}
        </Text>

        <View style={{ height: 14 }} />

        <Text style={{ color: c.text, fontWeight: "900" }}>Quantity</Text>
        <View style={{ height: 10 }} />

        <View style={styles.qtyRow}>
          <Pressable
            onPress={() => setQty((q) => Math.max(1, q - 1))}
            style={({ pressed }) => ({ opacity: pressed ? 0.65 : 1 })}
          >
            <View style={styles.qtyBtn}>
              <Ionicons name="remove" size={16} color={c.text} />
            </View>
          </Pressable>

          <Text
            style={{
              width: 52,
              textAlign: "center",
              color: c.text,
              fontWeight: "900",
              fontSize: 16,
            }}
          >
            {qty}
          </Text>

          <Pressable
            onPress={() => setQty((q) => Math.min(99, q + 1))}
            style={({ pressed }) => ({ opacity: pressed ? 0.65 : 1 })}
          >
            <View style={styles.qtyBtn}>
              <Ionicons name="add" size={16} color={c.text} />
            </View>
          </Pressable>
        </View>

        <View style={{ height: 14 }} />

        <PrimaryButton
          title="Add to cart"
          onPress={() => {
            addToCart(product.id, qty);
            router.push("/(tabs)/cart");
          }}
        />
      </GlassCard>
    </Screen>
  );
}

function CarouselDot({ i, x }: { i: number; x: SharedValue<number> }) {
  const style = useAnimatedStyle(() => {
    const center = i * (width - 40);
    const d = Math.abs(x.value - center);
    const w = interpolate(d, [0, width - 40], [20, 8], Extrapolation.CLAMP);
    const o = interpolate(d, [0, width - 40], [1, 0.35], Extrapolation.CLAMP);
    return { width: w, opacity: o };
  });

  return (
    <Animated.View
      style={[
        {
          height: 8,
          borderRadius: 99,
          backgroundColor: "rgba(204,136,153,0.65)",
        },
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  roundBtn: {
    width: 44,
    height: 44,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.55)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(204,136,153,0.20)",
  },
  badge: {
    borderRadius: 99,
    backgroundColor: "rgba(204,136,153,0.18)",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(204,136,153,0.24)",
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "900",
  },
  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  qtyBtn: {
    width: 36,
    height: 36,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(204,136,153,0.20)",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(204,136,153,0.26)",
  },
});
