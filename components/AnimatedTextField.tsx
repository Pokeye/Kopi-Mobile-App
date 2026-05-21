import { useEffect, useState } from "react";
import {
    StyleSheet,
    Text,
    TextInput,
    View,
    type TextInputProps,
} from "react-native";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from "react-native-reanimated";

import Colors from "@/constants/Colors";
import { BRAND } from "@/constants/brand";
import { useKopiTheme } from "@/hooks/useKopiTheme";

type Props = TextInputProps & {
  label: string;
  error?: string;
};

export function AnimatedTextField({
  label,
  error,
  onFocus,
  onBlur,
  ...rest
}: Props) {
  const { colorScheme } = useKopiTheme();
  const c = Colors[colorScheme];

  const [focused, setFocused] = useState(false);
  const focus = useSharedValue(0);

  useEffect(() => {
    focus.value = withTiming(focused ? 1 : 0, { duration: 160 });
  }, [focused, focus]);

  const borderStyle = useAnimatedStyle(() => {
    const a = focus.value;
    return {
      borderColor: error
        ? "rgba(210,67,67,0.55)"
        : `rgba(204,136,153,${0.18 + a * 0.35})`,
      transform: [{ scale: 1 - (1 - a) * 0.002 }],
    };
  }, [error]);

  const glowStyle = useAnimatedStyle(() => {
    const a = focus.value;
    return {
      opacity: error ? 0 : a,
      transform: [{ scale: 0.98 + a * 0.02 }],
    };
  }, [error]);

  return (
    <View style={{ marginBottom: 14 }}>
      <Text style={[styles.label, { color: c.text }]}>{label}</Text>

      <Animated.View style={[styles.glow, glowStyle]} />

      <Animated.View
        style={[styles.inputWrap, { backgroundColor: c.card }, borderStyle]}
      >
        <TextInput
          placeholderTextColor={
            colorScheme === "dark"
              ? "rgba(246,243,241,0.55)"
              : "rgba(27,26,26,0.45)"
          }
          style={[styles.input, { color: c.text }]}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          {...rest}
        />
      </Animated.View>

      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 0.2,
    marginBottom: 8,
  },
  inputWrap: {
    borderRadius: BRAND.radius.button,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: "hidden",
  },
  input: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    fontSize: 15,
  },
  glow: {
    position: "absolute",
    left: 8,
    right: 8,
    top: 26,
    height: 46,
    borderRadius: BRAND.radius.button,
    backgroundColor: "rgba(204,136,153,0.18)",
  },
  error: {
    marginTop: 8,
    color: "rgba(210,67,67,0.95)",
    fontSize: 12,
    fontWeight: "600",
  },
});
