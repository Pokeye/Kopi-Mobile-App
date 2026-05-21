import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from "react-native-reanimated";

import { FlowerArtwork } from "@/components/FlowerArtwork";
import { GlassCard } from "@/components/GlassCard";
import Colors from "@/constants/Colors";
import { BRAND } from "@/constants/brand";
import { useKopiTheme } from "@/hooks/useKopiTheme";
import { formatPrice } from "@/services/format";
import { useAppStore } from "@/store/useAppStore";
import type { Product } from "@/types/catalog";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function ProductCard({
  product,
  compact,
}: {
  product: Product;
  compact?: boolean;
}) {
  const router = useRouter();
  const { colorScheme } = useKopiTheme();
  const c = Colors[colorScheme];

  const isFav = useAppStore((s) => Boolean(s.favorites[product.id]));
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);

  const scale = useSharedValue(1);
  const style = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const artworkSize = compact ? 110 : 140;

  return (
    <AnimatedPressable
      onPress={() => router.push(`/product/${product.id}`)}
      onPressIn={() => {
        scale.value = withSpring(0.98, { damping: 18, stiffness: 260 });
      }}
      onPressOut={() => {
        scale.value = withSpring(1, { damping: 18, stiffness: 260 });
      }}
      style={[style, { width: compact ? 170 : "100%" }]}
    >
      <GlassCard className={compact ? "p-4" : "p-5"}>
        <View style={styles.topRow}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.name, { color: c.text }]} numberOfLines={2}>
              {product.name}
            </Text>
            <Text
              style={[
                styles.sub,
                {
                  color:
                    colorScheme === "dark"
                      ? "rgba(246,243,241,0.72)"
                      : "rgba(27,26,26,0.65)",
                },
              ]}
              numberOfLines={1}
            >
              ★ {product.rating.toFixed(1)} · {product.reviewsCount} reviews
            </Text>
          </View>

          <Pressable
            hitSlop={10}
            onPress={() => toggleFavorite(product.id)}
            style={({ pressed }) => ({ opacity: pressed ? 0.65 : 1 })}
          >
            <Ionicons
              name={isFav ? "heart" : "heart-outline"}
              size={20}
              color={isFav ? BRAND.palette.puce : c.text}
            />
          </Pressable>
        </View>

        <View
          style={{
            alignItems: "center",
            marginTop: compact ? 8 : 12,
            marginBottom: 10,
          }}
        >
          <FlowerArtwork type={product.type} size={artworkSize} />
        </View>

        <View style={styles.bottomRow}>
          <Text style={[styles.price, { color: c.text }]}>
            {formatPrice(product.price)}
          </Text>
          <View style={styles.pill}>
            <Text
              style={[
                styles.pillText,
                {
                  color:
                    colorScheme === "dark"
                      ? "rgba(246,243,241,0.78)"
                      : "rgba(27,26,26,0.72)",
                },
              ]}
            >
              {product.type.toUpperCase()}
            </Text>
          </View>
        </View>
      </GlassCard>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  topRow: {
    flexDirection: "row",
    gap: 10,
    alignItems: "flex-start",
  },
  name: {
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: 0.2,
  },
  sub: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: "600",
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  price: {
    fontSize: 16,
    fontWeight: "900",
  },
  pill: {
    borderRadius: BRAND.radius.pill,
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: "rgba(204,136,153,0.18)",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(204,136,153,0.22)",
  },
  pillText: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.6,
  },
});
