import "../global.css";

import { ThemeProvider } from "@react-navigation/native";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { Platform } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import "react-native-reanimated";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { Inter_400Regular, Inter_600SemiBold } from "@expo-google-fonts/inter";
import {
    PlayfairDisplay_600SemiBold,
    PlayfairDisplay_700Bold,
} from "@expo-google-fonts/playfair-display";

import { AppSplashOverlay } from "@/components/AppSplashOverlay";
import { useKopiTheme } from "@/hooks/useKopiTheme";
import { useAppStore } from "@/store/useAppStore";

export {
    // Catch any errors thrown by the Layout component.
    ErrorBoundary
} from "expo-router";

export const unstable_settings = {
  // Ensure that reloading on `/modal` keeps a back button present.
  initialRouteName: "(tabs)",
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

// react-native-web logs a deprecation warning when a `pointerEvents` *prop* is
// passed to View-like components (it prefers `style.pointerEvents`). Some
// upstream dependencies still use the prop, so we filter just that message to
// keep the console actionable during web development.
if (__DEV__ && Platform.OS === "web") {
  const g = globalThis as any;
  if (!g.__kopiConsoleWarnPatched) {
    g.__kopiConsoleWarnPatched = true;
    const originalWarn = console.warn.bind(console);
    console.warn = (...args) => {
      if (
        typeof args[0] === "string" &&
        args[0].includes("props.pointerEvents is deprecated")
      ) {
        return;
      }
      originalWarn(...args);
    };
  }
}

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold,
    PlayfairDisplay_600SemiBold,
    PlayfairDisplay_700Bold,
  });

  // Don’t block the UI on persisted-store hydration.
  // If hydration fails (especially on web), gating here can leave the app
  // permanently stuck behind the splash overlay.
  useAppStore((s) => s.hasHydrated);
  const ready = loaded;

  // Expo Router uses Error Boundaries to catch errors in the navigation tree.
  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <RootLayoutNav />
        <AppSplashOverlay ready={ready} />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

function RootLayoutNav() {
  const { navigationTheme } = useKopiTheme();

  return (
    <ThemeProvider value={navigationTheme}>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: "fade",
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="(onboarding)/onboarding" />
        <Stack.Screen name="(auth)/login" />
        <Stack.Screen name="(auth)/signup" />
        <Stack.Screen name="(auth)/forgot-password" />
        <Stack.Screen name="product/[id]" />
        <Stack.Screen name="checkout" />
        <Stack.Screen name="tracking/[orderId]" />
        <Stack.Screen name="+not-found" />
      </Stack>
    </ThemeProvider>
  );
}
