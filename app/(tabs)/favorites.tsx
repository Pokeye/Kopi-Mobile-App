import { Text, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

import { EmptyState } from "@/components/EmptyState";
import { ProductCard } from "@/components/ProductCard";
import { Screen } from "@/components/Screen";
import Colors from "@/constants/Colors";
import { useKopiTheme } from "@/hooks/useKopiTheme";
import { PRODUCTS } from "@/services/catalog";
import { useAppStore } from "@/store/useAppStore";

export default function Favorites() {
  const { colorScheme } = useKopiTheme();
  const c = Colors[colorScheme];

  const favorites = useAppStore((s) => s.favorites);
  const favIds = Object.keys(favorites);

  const items = PRODUCTS.filter((p) => favorites[p.id]);

  return (
    <Screen petals scroll padded bottomOffset={110}>
      <Animated.View entering={FadeInDown.duration(420)}>
        <Text style={{ color: c.text, fontSize: 26, fontWeight: "900" }}>
          Favorites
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
          Your wishlist of dreamy bouquets.
        </Text>
      </Animated.View>

      <View style={{ height: 16 }} />

      {favIds.length === 0 ? (
        <EmptyState
          title="No favorites yet"
          subtitle="Tap the heart on a bouquet to save it here."
        />
      ) : (
        <View style={{ gap: 12 }}>
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </View>
      )}
    </Screen>
  );
}
