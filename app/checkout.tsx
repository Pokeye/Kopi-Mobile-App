import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import Animated, { FadeInDown, FadeOut, ZoomIn } from "react-native-reanimated";

import { EmptyState } from "@/components/EmptyState";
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

type Payment = "card" | "cash" | "apple";

export default function Checkout() {
  const router = useRouter();
  const { colorScheme } = useKopiTheme();
  const c = Colors[colorScheme];

  const cart = useAppStore((s) => s.cart);
  const promoCode = useAppStore((s) => s.promoCode);
  const createOrder = useAppStore((s) => s.createOrder);

  const [line1, setLine1] = useState("");
  const [city, setCity] = useState("");
  const [note, setNote] = useState("");
  const [payment, setPayment] = useState<Payment>("card");
  const [success, setSuccess] = useState<null | string>(null);

  const detailed = useMemo(() => getCartItemsDetailed(cart, PRODUCTS), [cart]);
  const subtotal = useMemo(() => getSubtotal(cart, PRODUCTS), [cart]);
  const promo = useMemo(
    () => applyPromo(promoCode, subtotal),
    [promoCode, subtotal],
  );

  const canPlace =
    detailed.length > 0 && line1.trim().length >= 5 && city.trim().length >= 2;

  if (detailed.length === 0) {
    return (
      <Screen petals scroll padded>
        <EmptyState
          title="Cart is empty"
          subtitle="Add items to your cart before checking out."
        />
        <View style={{ height: 12 }} />
        <PrimaryButton
          title="Back to cart"
          onPress={() => router.replace("/(tabs)/cart")}
        />
      </Screen>
    );
  }

  return (
    <Screen petals scroll padded>
      <Animated.View entering={FadeInDown.duration(420)}>
        <Text style={{ color: c.text, fontSize: 26, fontWeight: "900" }}>
          Checkout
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
          Delivery details and payment.
        </Text>
      </Animated.View>

      <View style={{ height: 16 }} />

      <GlassCard className="p-5">
        <Text style={{ color: c.text, fontWeight: "900", fontSize: 16 }}>
          Delivery address
        </Text>
        <View style={{ height: 12 }} />
        <Input
          label="Address"
          value={line1}
          onChangeText={setLine1}
          placeholder="123 Rose Street"
        />
        <Input
          label="City"
          value={city}
          onChangeText={setCity}
          placeholder="Your city"
        />
        <Input
          label="Note (optional)"
          value={note}
          onChangeText={setNote}
          placeholder="Gate code, recipient name..."
        />
      </GlassCard>

      <View style={{ height: 12 }} />

      <GlassCard className="p-5">
        <Text style={{ color: c.text, fontWeight: "900", fontSize: 16 }}>
          Payment method
        </Text>
        <View style={{ height: 12 }} />
        <View style={{ flexDirection: "row", gap: 10 }}>
          <PayOption
            title="Card"
            icon="card-outline"
            value="card"
            current={payment}
            onChange={setPayment}
          />
          <PayOption
            title="Cash"
            icon="cash-outline"
            value="cash"
            current={payment}
            onChange={setPayment}
          />
          <PayOption
            title="Apple"
            icon="logo-apple"
            value="apple"
            current={payment}
            onChange={setPayment}
          />
        </View>
      </GlassCard>

      <View style={{ height: 12 }} />

      <GlassCard className="p-5">
        <Text style={{ color: c.text, fontWeight: "900", fontSize: 16 }}>
          Order summary
        </Text>
        <View style={{ height: 12 }} />

        <View style={{ gap: 8 }}>
          {detailed.map((i) => (
            <View
              key={i.productId}
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <Text
                style={{ color: c.text, fontWeight: "700" }}
                numberOfLines={1}
              >
                {i.quantity}× {i.product.name}
              </Text>
              <Text style={{ color: c.text, fontWeight: "800" }}>
                {formatPrice(i.quantity * i.product.price)}
              </Text>
            </View>
          ))}
        </View>

        <View style={{ height: 14 }} />

        <View style={{ gap: 8 }}>
          <Row label="Subtotal" value={formatPrice(subtotal)} />
          <Row
            label="Discount"
            value={
              promo.discount
                ? `- ${formatPrice(promo.discount)}`
                : formatPrice(0)
            }
          />
          <Row label="Total" value={formatPrice(promo.total)} strong />
        </View>

        <View style={{ height: 14 }} />

        <PrimaryButton
          title="Place order"
          disabled={!canPlace}
          onPress={() => {
            if (!canPlace) return;
            const orderId = createOrder(promo.total, 45);
            setSuccess(orderId);
            setTimeout(() => {
              router.replace(`/tracking/${orderId}`);
            }, 900);
          }}
        />
      </GlassCard>

      {success ? <SuccessOverlay /> : null}
    </Screen>
  );
}

function Input({
  label,
  value,
  onChangeText,
  placeholder,
}: {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  placeholder: string;
}) {
  const { colorScheme } = useKopiTheme();
  const c = Colors[colorScheme];

  return (
    <View style={{ marginBottom: 12 }}>
      <Text
        style={{
          color: c.text,
          fontWeight: "800",
          marginBottom: 8,
          fontSize: 12,
        }}
      >
        {label}
      </Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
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
          fontWeight: "700",
        }}
      />
    </View>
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
              : "rgba(27,26,26,0.65)",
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

function PayOption({
  title,
  icon,
  value,
  current,
  onChange,
}: {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  value: Payment;
  current: Payment;
  onChange: (v: Payment) => void;
}) {
  const active = current === value;
  const { colorScheme } = useKopiTheme();
  const c = Colors[colorScheme];

  return (
    <Pressable
      onPress={() => onChange(value)}
      style={({ pressed }) => ({ opacity: pressed ? 0.75 : 1, flex: 1 })}
    >
      <View
        style={{
          borderRadius: 18,
          paddingVertical: 12,
          paddingHorizontal: 12,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: active ? "rgba(204,136,153,0.40)" : c.border,
          backgroundColor: active ? "rgba(204,136,153,0.18)" : c.card,
          alignItems: "center",
          gap: 8,
        }}
      >
        <Ionicons name={icon} size={18} color={active ? c.tint : c.text} />
        <Text
          style={{
            color: active ? c.tint : c.text,
            fontWeight: "900",
            fontSize: 12,
          }}
        >
          {title}
        </Text>
      </View>
    </Pressable>
  );
}

function SuccessOverlay() {
  return (
    <Animated.View
      entering={ZoomIn.duration(260)}
      exiting={FadeOut.duration(200)}
      style={StyleSheet.absoluteFill}
    >
      <View style={styles.successBackdrop} />
      <View
        {...(Platform.OS === "web" ? {} : { pointerEvents: "none" as const })}
        style={[
          styles.successCenter,
          Platform.OS === "web" ? ({ pointerEvents: "none" } as any) : null,
        ]}
      >
        <Animated.View entering={FadeInDown.duration(360)}>
          <LinearGradient
            colors={BRAND.gradients.cream}
            style={styles.successCard}
          >
            <Ionicons
              name="checkmark-circle"
              size={44}
              color={BRAND.palette.puce}
            />
            <Text style={styles.successTitle}>Order placed</Text>
            <Text style={styles.successSub}>
              We’re preparing your bouquet with extra care.
            </Text>
          </LinearGradient>
        </Animated.View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  successBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(14,13,16,0.35)",
  },
  successCenter: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  successCard: {
    borderRadius: 26,
    padding: 18,
    width: "100%",
    alignItems: "center",
  },
  successTitle: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: "900",
    color: BRAND.palette.ink,
  },
  successSub: {
    marginTop: 8,
    fontWeight: "700",
    color: "rgba(27,26,26,0.70)",
    textAlign: "center",
    lineHeight: 18,
  },
});
