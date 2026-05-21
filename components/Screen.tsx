import { LinearGradient } from "expo-linear-gradient";
import type { PropsWithChildren, ReactNode } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { PetalsBackground } from "@/components/PetalsBackground";
import Colors from "@/constants/Colors";
import { useKopiTheme } from "@/hooks/useKopiTheme";

type Props = PropsWithChildren<{
  header?: ReactNode;
  footer?: ReactNode;
  padded?: boolean;
  scroll?: boolean;
  petals?: boolean;
  bottomOffset?: number;
}>;

export function Screen({
  children,
  header,
  footer,
  padded = true,
  scroll,
  petals,
  bottomOffset = 18,
}: Props) {
  const { top, bottom } = useSafeAreaInsets();
  const { colorScheme } = useKopiTheme();
  const c = Colors[colorScheme];

  const content = (
    <View
      className={padded ? "px-5" : ""}
      style={{ paddingBottom: bottom + bottomOffset }}
    >
      {children}
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: c.background }}>
      {petals ? <PetalsBackground density={1} /> : null}
      <LinearGradient
        colors={
          colorScheme === "dark"
            ? [
                "rgba(204,136,153,0.06)",
                "rgba(14,13,16,0.55)",
                "rgba(14,13,16,0.95)",
              ]
            : [
                "rgba(204,136,153,0.10)",
                "rgba(250,235,215,0.55)",
                "rgba(250,235,215,0.95)",
              ]
        }
        style={{ position: "absolute", inset: 0 }}
      />

      <View style={{ paddingTop: top + 8 }}>{header}</View>

      {scroll ? (
        <ScrollView
          contentContainerStyle={{ paddingTop: 12 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {content}
        </ScrollView>
      ) : (
        <View style={{ flex: 1, paddingTop: 12 }}>{content}</View>
      )}

      {footer ? (
        <View style={{ paddingBottom: bottom + 10 }}>{footer}</View>
      ) : null}
    </View>
  );
}
