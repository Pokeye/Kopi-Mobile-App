import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    Text,
    View,
} from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

import { AnimatedTextField } from "@/components/AnimatedTextField";
import { GlassCard } from "@/components/GlassCard";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Screen } from "@/components/Screen";
import { SecondaryButton } from "@/components/SecondaryButton";
import Colors from "@/constants/Colors";
import { useKopiTheme } from "@/hooks/useKopiTheme";
import { useAppStore } from "@/store/useAppStore";
import { useState } from "react";

function validateEmail(email: string) {
  return /.+@.+\..+/.test(email);
}

export default function Login() {
  const router = useRouter();
  const { colorScheme } = useKopiTheme();
  const c = Colors[colorScheme];

  const login = useAppStore((s) => s.login);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [touched, setTouched] = useState(false);

  const emailError =
    touched && !validateEmail(email) ? "Enter a valid email" : undefined;
  const passwordError =
    touched && password.length < 6
      ? "Password must be at least 6 characters"
      : undefined;

  const canSubmit = validateEmail(email) && password.length >= 6;

  return (
    <Screen petals scroll padded>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <Animated.View entering={FadeInDown.duration(420)}>
          <Text style={{ color: c.text, fontSize: 30, fontWeight: "900" }}>
            Welcome back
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
            Sign in to your dreamy bouquet cart.
          </Text>
        </Animated.View>

        <View style={{ height: 18 }} />

        <Animated.View entering={FadeInDown.delay(90).duration(420)}>
          <GlassCard className="p-5">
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

            <AnimatedTextField
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="••••••••"
              secureTextEntry
              error={passwordError}
              onBlur={() => setTouched(true)}
            />

            <PrimaryButton
              title="Login"
              disabled={!canSubmit}
              onPress={() => {
                setTouched(true);
                if (!canSubmit) return;
                login(email);
                router.replace("/(tabs)/home");
              }}
            />

            <Pressable
              onPress={() => router.push("/(auth)/forgot-password")}
              style={({ pressed }) => ({
                opacity: pressed ? 0.7 : 1,
                marginTop: 12,
              })}
            >
              <Text
                style={{
                  color: c.tint,
                  textAlign: "center",
                  fontWeight: "800",
                }}
              >
                Forgot password?
              </Text>
            </Pressable>

            <View style={{ height: 14 }} />

            <SecondaryButton
              title="Continue with Apple"
              left={<Ionicons name="logo-apple" size={18} color={c.text} />}
              onPress={() =>
                Alert.alert("Social login", "This is a UI-only demo button.")
              }
            />
            <View style={{ height: 12 }} />
            <SecondaryButton
              title="Continue with Google"
              left={<Ionicons name="logo-google" size={18} color={c.text} />}
              onPress={() =>
                Alert.alert("Social login", "This is a UI-only demo button.")
              }
            />
          </GlassCard>
        </Animated.View>

        <Pressable
          onPress={() => router.push("/(auth)/signup")}
          style={({ pressed }) => ({
            opacity: pressed ? 0.7 : 1,
            marginTop: 18,
          })}
        >
          <Text
            style={{ color: c.text, textAlign: "center", fontWeight: "700" }}
          >
            New to kopi?{" "}
            <Text style={{ color: c.tint, fontWeight: "900" }}>
              Create an account
            </Text>
          </Text>
        </Pressable>
      </KeyboardAvoidingView>
    </Screen>
  );
}
