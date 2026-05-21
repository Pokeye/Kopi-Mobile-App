import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import Animated, { FadeInDown, Layout } from "react-native-reanimated";

import { EmptyState } from "@/components/EmptyState";
import { FlowerArtwork } from "@/components/FlowerArtwork";
import { GlassCard } from "@/components/GlassCard";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Screen } from "@/components/Screen";
import Colors from "@/constants/Colors";
import { BRAND } from "@/constants/brand";
import { useKopiTheme } from "@/hooks/useKopiTheme";
import { applyPromo, getCartItemsDetailed, getSubtotal } from "@/services/cart";
import { PRODUCTS } from "@/services/catalog";
import { formatPrice } from "@/services/format";
import { useAppStore } from "@/store/useAppStore";

export default function Cart() {
  const router = useRouter();
  const { colorScheme } = useKopiTheme();
  const c = Colors[colorScheme];

  const cart = useAppStore((s) => s.cart);
  const promoCode = useAppStore((s) => s.promoCode);
  const setPromoCode = useAppStore((s) => s.setPromoCode);
  const removeFromCart = useAppStore((s) => s.removeFromCart);
  const setCartQuantity = useAppStore((s) => s.setCartQuantity);

  const detailed = getCartItemsDetailed(cart, PRODUCTS);
  const subtotal = getSubtotal(cart, PRODUCTS);
  const promo = applyPromo(promoCode, subtotal);

  return (
    <Screen petals scroll padded bottomOffset={110}>
      <Animated.View entering={FadeInDown.duration(420)}>
        <Text style={{ color: c.text, fontSize: 26, fontWeight: "900" }}>
          Cart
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
          Your bouquet picks—softly curated.
        </Text>
      </Animated.View>

      <View style={{ height: 16 }} />

      {detailed.length === 0 ? (
        <EmptyState
          title="Your cart is empty"
          subtitle="Add a bouquet and it will appear here."
        />
      ) : (
        <View style={{ gap: 12 }}>
          {detailed.map((item) => (
            <Animated.View key={item.productId} layout={Layout.springify()}>
              <GlassCard className="p-4">
                <View style={styles.row}>
                  <FlowerArtwork type={item.product.type} size={74} />

                  <View style={{ flex: 1 }}>
                    <Text
                      style={{ color: c.text, fontWeight: "900", fontSize: 15 }}
                      numberOfLines={2}
                    >
                      {item.product.name}
                    </Text>
                    <Text
                      style={{
                        marginTop: 6,
                        color:
                          colorScheme === "dark"
                            ? "rgba(246,243,241,0.72)"
                            : "rgba(27,26,26,0.65)",
                        fontWeight: "700",
                      }}
                    >
                      {formatPrice(item.product.price)}
                    </Text>

                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        marginTop: 10,
                      }}
                    >
                      <QtyButton
                        icon="remove"
                        onPress={() =>
                          setCartQuantity(item.productId, item.quantity - 1)
                        }
                      />
                      <Text
                        style={{
                          width: 44,
                          textAlign: "center",
                          color: c.text,
                          fontWeight: "900",
                        }}
                      >
                        {item.quantity}
                      </Text>
                      <QtyButton
                        icon="add"
                        onPress={() =>
                          setCartQuantity(item.productId, item.quantity + 1)
                        }
                      />

                      <View style={{ flex: 1 }} />

                      <Pressable
                        hitSlop={10}
                        onPress={() => removeFromCart(item.productId)}
                        style={({ pressed }) => ({
                          opacity: pressed ? 0.65 : 1,
                        })}
                      >
                        <Ionicons
                          name="trash-outline"
                          size={18}
                          color={c.text}
                        />
                      </Pressable>
                    </View>
                  </View>
                </View>
              </GlassCard>
            </Animated.View>
          ))}

          <GlassCard className="p-4">
            <Text
              style={{ color: c.text, fontWeight: "900", marginBottom: 10 }}
            >
              Promo code
            </Text>
            <TextInput
              value={promoCode}
              onChangeText={setPromoCode}
              autoCapitalize="characters"
              placeholder="KOPI10"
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
            {promoCode ? (
              <Text
                style={{
                  marginTop: 10,
                  color:
                    promo.label === "Invalid code"
                      ? "rgba(210,67,67,0.95)"
                      : colorScheme === "dark"
                        ? "rgba(246,243,241,0.72)"
                        : "rgba(27,26,26,0.65)",
                  fontWeight: "700",
                }}
              >
                {promo.label}
              </Text>
            ) : null}
          </GlassCard>

          <GlassCard className="p-4">
            <Row label="Subtotal" value={formatPrice(subtotal)} />
            <Row
              label="Discount"
              value={
                promo.discount
                  ? `- ${formatPrice(promo.discount)}`
                  : formatPrice(0)
              }
            />
            <View style={{ height: 10 }} />
            <Row label="Total" value={formatPrice(promo.total)} strong />

            <View style={{ height: 14 }} />

            <PrimaryButton
              title="Checkout"
              onPress={() => router.push("/checkout")}
            />
          </GlassCard>
        </View>
      )}
    </Screen>
  );
}

function QtyButton({
  icon,
  onPress,
}: {
  icon: "add" | "remove";
  onPress: () => void;
}) {
  const { colorScheme } = useKopiTheme();
  const c = Colors[colorScheme];
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({ opacity: pressed ? 0.65 : 1 })}
    >
      <View style={styles.qtyBtn}>
        <Ionicons name={icon} size={16} color={c.text} />
      </View>
    </Pressable>
  );
}

function Row({
  label,
  value,
  strong,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  const { colorScheme } = useKopiTheme();
  const c = Colors[colorScheme];
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <Text
        style={{
          fontWeight: strong ? "900" : "700",
          color:
            colorScheme === "dark"
              ? "rgba(246,243,241,0.72)"
              : "rgba(27,26,26,0.72)",
        }}
      >
        {label}
      </Text>
      <Text style={{ fontWeight: strong ? "900" : "800", color: c.text }}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
  },
  qtyBtn: {
    width: 34,
    height: 34,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(204,136,153,0.20)",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(204,136,153,0.26)",
  },
});
