import { DarkTheme, DefaultTheme, type Theme } from "@react-navigation/native";
import { useColorScheme as useNWColorScheme } from "nativewind";
import { useEffect, useMemo } from "react";

import Colors from "@/constants/Colors";
import { useAppStore } from "@/store/useAppStore";

export function useKopiTheme() {
  const themePreference = useAppStore((s) => s.themePreference);
  const { colorScheme, setColorScheme } = useNWColorScheme();

  useEffect(() => {
    if (themePreference === "system") {
      setColorScheme("system");
    } else {
      setColorScheme(themePreference);
    }
  }, [setColorScheme, themePreference]);

  const resolved = (colorScheme ?? "light") === "dark" ? "dark" : "light";

  const navigationTheme: Theme = useMemo(() => {
    const base = resolved === "dark" ? DarkTheme : DefaultTheme;
    const c = Colors[resolved];

    return {
      ...base,
      colors: {
        ...base.colors,
        primary: c.tint,
        background: c.background,
        card: c.background,
        text: c.text,
        border: "transparent",
        notification: c.tint,
      },
    };
  }, [resolved]);

  return {
    colorScheme: resolved,
    navigationTheme,
  } as const;
}
