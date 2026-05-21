import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import Animated, { FadeIn, FadeInDown } from "react-native-reanimated";

import { AnimatedTextField } from "@/components/AnimatedTextField";
import { GlassCard } from "@/components/GlassCard";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Screen } from "@/components/Screen";
import Colors from "@/constants/Colors";
import { useKopiTheme } from "@/hooks/useKopiTheme";

function validateEmail(email: string) {
  return /.+@.+\..+/.test(email);
}

export default function ForgotPassword() {
  const router = useRouter();
  const { colorScheme } = useKopiTheme();
  const c = Colors[colorScheme];

  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const [sent, setSent] = useState(false);

  const emailError =
    touched && !validateEmail(email) ? "Enter a valid email" : undefined;

  return (
    <Screen petals scroll padded>
      <Animated.View entering={FadeInDown.duration(420)}>
        <Text style={{ color: c.text, fontSize: 28, fontWeight: "900" }}>
          Reset password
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
          We’ll send you a gentle reset link.
        </Text>
      </Animated.View>

      <View style={{ height: 18 }} />

      <GlassCard className="p-5">
        {!sent ? (
          <>
            <AnimatedTextField
              label="Email"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              placeholder="you@kopi.shop"
              error={emailError}
              onBlur={() => setTouched(true)}
            />

            <PrimaryButton
              title="Send reset link"
              disabled={!validateEmail(email)}
              onPress={() => {
                setTouched(true);
                if (!validateEmail(email)) return;
                setSent(true);
              }}
            />
          </>
        ) : (
          <Animated.View entering={FadeIn.duration(380)}>
            <Text style={{ color: c.text, fontSize: 18, fontWeight: "900" }}>
              Check your inbox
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
                lineHeight: 20,
              }}
            >
              If an account exists for {email}, you’ll receive a reset link
              shortly.
            </Text>
            <View style={{ height: 14 }} />
            <PrimaryButton
              title="Back to login"
              onPress={() => router.replace("/(auth)/login")}
            />
          </Animated.View>
        )}
      </GlassCard>

      <Pressable
        onPress={() => router.back()}
        style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1, marginTop: 18 })}
      >
        <Text style={{ color: c.text, textAlign: "center", fontWeight: "700" }}>
          <Text style={{ color: c.tint, fontWeight: "900" }}>←</Text> Back
        </Text>
      </Pressable>
    </Screen>
  );
}
