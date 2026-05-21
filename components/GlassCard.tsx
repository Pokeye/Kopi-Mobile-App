import { BlurView } from "expo-blur";
import type { PropsWithChildren } from "react";
import { Platform, StyleSheet, View } from "react-native";

import Colors from "@/constants/Colors";
import { BRAND } from "@/constants/brand";
import { useKopiTheme } from "@/hooks/useKopiTheme";

type Props = PropsWithChildren<{
  className?: string;
}>;

export function GlassCard({ children, className }: Props) {
  const { colorScheme } = useKopiTheme();
  const c = Colors[colorScheme];

  const inner = (
    <View
      className={className ?? ""}
      style={[
        styles.inner,
        {
          borderColor: c.border,
          backgroundColor: c.card,
        },
        BRAND.shadow.soft,
      ]}
    >
      {children}
    </View>
  );

  if (Platform.OS === "android") {
    return inner;
  }

  return (
    <BlurView
      intensity={22}
      tint={colorScheme === "dark" ? "dark" : "light"}
      style={styles.blur}
    >
      {inner}
    </BlurView>
  );
}

const styles = StyleSheet.create({
  blur: {
    borderRadius: BRAND.radius.card,
    overflow: "hidden",
  },
  inner: {
    borderRadius: BRAND.radius.card,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: "hidden",
  },
});
