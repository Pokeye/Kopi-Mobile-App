import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useMemo, useState } from "react";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

import { GlassCard } from "@/components/GlassCard";
import { ProductCard } from "@/components/ProductCard";
import { Screen } from "@/components/Screen";
import { Skeleton } from "@/components/Skeleton";
import Colors from "@/constants/Colors";
import { BRAND } from "@/constants/brand";
import { useKopiTheme } from "@/hooks/useKopiTheme";
import {
    CATEGORIES,
    getBestSellers,
    getFeatured,
    getNewArrivals,
} from "@/services/catalog";

export default function Home() {
  const { colorScheme } = useKopiTheme();
  const c = Colors[colorScheme];

  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 650);
    return () => clearTimeout(t);
  }, []);

  const featured = useMemo(() => getFeatured(), []);
  const best = useMemo(() => getBestSellers(), []);
  const arrivals = useMemo(() => getNewArrivals(), []);

  return (
    <Screen petals scroll padded={false}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 110 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={{ paddingHorizontal: 20, paddingTop: 8 }}>
          <Animated.View entering={FadeInDown.duration(420)}>
            <Text style={[styles.brand, { color: c.text }]}>kopi</Text>
            <Text
              style={{
                marginTop: 6,
                color:
                  colorScheme === "dark"
                    ? "rgba(246,243,241,0.72)"
                    : "rgba(27,26,26,0.65)",
                fontSize: 13,
                fontWeight: "700",
                letterSpacing: 0.2,
              }}
            >
              minimalist luxury flower boutique
            </Text>
          </Animated.View>

          <View style={{ height: 16 }} />

          <GlassCard className="p-4">
            <Text
              style={{
                color: c.text,
                fontSize: 12,
                fontWeight: "800",
                marginBottom: 10,
              }}
            >
              Search
            </Text>
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search bouquets, roses, tulips..."
              placeholderTextColor={
                colorScheme === "dark"
                  ? "rgba(246,243,241,0.55)"
                  : "rgba(27,26,26,0.45)"
              }
              style={{ color: c.text, fontSize: 15, fontWeight: "600" }}
            />
          </GlassCard>

          <View style={{ height: 16 }} />

          <Text style={[styles.sectionTitle, { color: c.text }]}>Featured</Text>
          <Text
            style={[
              styles.sectionSub,
              {
                color:
                  colorScheme === "dark"
                    ? "rgba(246,243,241,0.72)"
                    : "rgba(27,26,26,0.65)",
              },
            ]}
          >
            Best sellers with a romantic glow
          </Text>
        </View>

        <View style={{ height: 12 }} />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, gap: 12 }}
        >
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <View key={i} style={{ width: 170 }}>
                  <Skeleton height={220} radius={BRAND.radius.card} />
                </View>
              ))
            : featured
                .filter(
                  (p) =>
                    !query ||
                    p.name.toLowerCase().includes(query.toLowerCase()),
                )
                .map((p) => <ProductCard key={p.id} product={p} compact />)}
        </ScrollView>

        <View style={{ height: 16 }} />

        <View style={{ paddingHorizontal: 20 }}>
          <Text style={[styles.sectionTitle, { color: c.text }]}>
            Categories
          </Text>
        </View>
        <View style={{ height: 12 }} />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, gap: 10 }}
        >
          {CATEGORIES.map((cat) => (
            <Pressable
              key={cat.id}
              style={({ pressed }) => ({ opacity: pressed ? 0.75 : 1 })}
            >
              <View
                style={[
                  styles.categoryPill,
                  { borderColor: "rgba(204,136,153,0.26)" },
                ]}
              >
                <Text style={[styles.categoryTitle, { color: c.text }]}>
                  {cat.title}
                </Text>
                <Text
                  style={[
                    styles.categorySub,
                    {
                      color:
                        colorScheme === "dark"
                          ? "rgba(246,243,241,0.65)"
                          : "rgba(27,26,26,0.60)",
                    },
                  ]}
                >
                  {cat.subtitle}
                </Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>

        <View style={{ height: 18 }} />

        <View style={{ paddingHorizontal: 20 }}>
          <LinearGradient
            colors={BRAND.gradients.rose}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.promo}
          >
            <Text style={styles.promoTitle}>Puce Glow Weekend</Text>
            <Text style={styles.promoSub}>
              Use code KOPI10 for a soft 10% off best sellers.
            </Text>
          </LinearGradient>
        </View>

        <View style={{ height: 18 }} />

        <View style={{ paddingHorizontal: 20 }}>
          <Text style={[styles.sectionTitle, { color: c.text }]}>
            Best Sellers
          </Text>
          <View style={{ height: 12 }} />
          <View style={{ gap: 12 }}>
            {loading
              ? Array.from({ length: 2 }).map((_, i) => (
                  <Skeleton key={i} height={260} radius={BRAND.radius.card} />
                ))
              : best
                  .slice(0, 3)
                  .filter(
                    (p) =>
                      !query ||
                      p.name.toLowerCase().includes(query.toLowerCase()),
                  )
                  .map((p) => <ProductCard key={p.id} product={p} />)}
          </View>

          <View style={{ height: 18 }} />

          <Text style={[styles.sectionTitle, { color: c.text }]}>
            New Arrivals
          </Text>
          <Text
            style={[
              styles.sectionSub,
              {
                color:
                  colorScheme === "dark"
                    ? "rgba(246,243,241,0.72)"
                    : "rgba(27,26,26,0.65)",
              },
            ]}
          >
            Fresh seasonal picks in muted rose tones
          </Text>
        </View>

        <View style={{ height: 12 }} />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, gap: 12 }}
        >
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                <View key={i} style={{ width: 170 }}>
                  <Skeleton height={220} radius={BRAND.radius.card} />
                </View>
              ))
            : arrivals
                .filter(
                  (p) =>
                    !query ||
                    p.name.toLowerCase().includes(query.toLowerCase()),
                )
                .map((p) => <ProductCard key={p.id} product={p} compact />)}
        </ScrollView>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  brand: {
    fontSize: 34,
    fontWeight: "900",
    letterSpacing: 0.4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "900",
    letterSpacing: 0.2,
  },
  sectionSub: {
    marginTop: 6,
    fontSize: 13,
    fontWeight: "600",
  },
  categoryPill: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 18,
    borderWidth: StyleSheet.hairlineWidth,
    backgroundColor: "rgba(255,255,255,0.45)",
  },
  categoryTitle: {
    fontSize: 13,
    fontWeight: "900",
  },
  categorySub: {
    marginTop: 4,
    fontSize: 11,
    fontWeight: "700",
  },
  promo: {
    borderRadius: 22,
    padding: 16,
    overflow: "hidden",
  },
  promoTitle: {
    fontSize: 16,
    fontWeight: "900",
    color: "#1B1A1A",
  },
  promoSub: {
    marginTop: 8,
    fontSize: 13,
    fontWeight: "700",
    color: "rgba(27,26,26,0.72)",
    lineHeight: 18,
  },
});
