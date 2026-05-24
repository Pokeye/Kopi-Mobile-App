import { Redirect } from "expo-router";

import { useAppStore } from "@/store/useAppStore";

export default function Index() {
  const hasSeenOnboarding = useAppStore((s) => s.hasSeenOnboarding);
  const user = useAppStore((s) => s.user);

  if (!hasSeenOnboarding) {
    return <Redirect href="/(onboarding)/onboarding" />;
  }

  if (!user) {
    return <Redirect href="/(auth)/login" />;
  }

  return <Redirect href="/(tabs)/home" />;
}
