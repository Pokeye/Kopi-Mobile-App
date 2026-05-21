import { useRouter } from "expo-router";
import { useState } from "react";
import {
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
import Colors from "@/constants/Colors";
import { useKopiTheme } from "@/hooks/useKopiTheme";
import { useAppStore } from "@/store/useAppStore";

function validateEmail(email: string) {
  return /.+@.+\..+/.test(email);
}

export default function Signup() {
  const router = useRouter();
  const { colorScheme } = useKopiTheme();
  const c = Colors[colorScheme];

  const login = useAppStore((s) => s.login);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [touched, setTouched] = useState(false);

  const nameError =
    touched && name.trim().length < 2 ? "Enter your name" : undefined;
  const emailError =
    touched && !validateEmail(email) ? "Enter a valid email" : undefined;
  const passwordError =
    touched && password.length < 6
      ? "Password must be at least 6 characters"
      : undefined;
  const confirmError =
    touched && confirm !== password ? "Passwords do not match" : undefined;

  const canSubmit =
    name.trim().length >= 2 &&
    validateEmail(email) &&
    password.length >= 6 &&
    confirm === password;

  return (
    <Screen petals scroll padded>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <Animated.View entering={FadeInDown.duration(420)}>
          <Text style={{ color: c.text, fontSize: 30, fontWeight: "900" }}>
            Create account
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
            Join kopi for personalized bouquets and tracking.
          </Text>
        </Animated.View>

        <View style={{ height: 18 }} />

        <Animated.View entering={FadeInDown.delay(90).duration(420)}>
          <GlassCard className="p-5">
            <AnimatedTextField
              label="Name"
              value={name}
              onChangeText={setName}
              placeholder="Your name"
              error={nameError}
              onBlur={() => setTouched(true)}
            />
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
            <AnimatedTextField
              label="Confirm password"
              value={confirm}
              onChangeText={setConfirm}
              placeholder="••••••••"
              secureTextEntry
              error={confirmError}
              onBlur={() => setTouched(true)}
            />

            <PrimaryButton
              title="Sign Up"
              disabled={!canSubmit}
              onPress={() => {
                setTouched(true);
                if (!canSubmit) return;
                login(email, name.trim());
                router.replace("/(tabs)/home");
              }}
            />
          </GlassCard>
        </Animated.View>

        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => ({
            opacity: pressed ? 0.7 : 1,
            marginTop: 18,
          })}
        >
          <Text
            style={{ color: c.text, textAlign: "center", fontWeight: "700" }}
          >
            Already have an account?{" "}
            <Text style={{ color: c.tint, fontWeight: "900" }}>Login</Text>
          </Text>
        </Pressable>
      </KeyboardAvoidingView>
    </Screen>
  );
}
