import { Text, View } from "react-native";

import { GlassCard } from "@/components/GlassCard";
import Colors from "@/constants/Colors";
import { useKopiTheme } from "@/hooks/useKopiTheme";

export function EmptyState({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  const { colorScheme } = useKopiTheme();
  const c = Colors[colorScheme];

  return (
    <GlassCard className="p-5">
      <View>
        <Text style={{ color: c.text, fontSize: 16, fontWeight: "800" }}>
          {title}
        </Text>
        {subtitle ? (
          <Text
            style={{
              color:
                colorScheme === "dark"
                  ? "rgba(246,243,241,0.7)"
                  : "rgba(27,26,26,0.65)",
              marginTop: 8,
            }}
          >
            {subtitle}
          </Text>
        ) : null}
      </View>
    </GlassCard>
  );
}
