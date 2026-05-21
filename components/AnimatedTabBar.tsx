import { Ionicons } from "@expo/vector-icons";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { BlurView } from "expo-blur";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from "react-native-reanimated";

import Colors from "@/constants/Colors";
import { BRAND } from "@/constants/brand";
import { useKopiTheme } from "@/hooks/useKopiTheme";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  home: "flower-outline",
  favorites: "heart-outline",
  cart: "bag-outline",
  notifications: "notifications-outline",
  profile: "person-outline",
};

function TabBarItem({
  label,
  routeName,
  isFocused,
  onPress,
  onLongPress,
  activeColor,
  inactiveColor,
  borderColor,
  tint,
}: {
  label: string;
  routeName: string;
  isFocused: boolean;
  onPress: () => void;
  onLongPress: () => void;
  activeColor: string;
  inactiveColor: string;
  borderColor: string;
  tint: "dark" | "light";
}) {
  const scale = useSharedValue(1);
  const pressStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const iconName = ICONS[routeName] ?? "ellipse-outline";

  return (
    <AnimatedPressable
      accessibilityRole="button"
      accessibilityState={isFocused ? { selected: true } : {}}
      onPress={onPress}
      onLongPress={onLongPress}
      onPressIn={() => {
        scale.value = withSpring(0.96, { damping: 16, stiffness: 260 });
      }}
      onPressOut={() => {
        scale.value = withSpring(1, { damping: 16, stiffness: 260 });
      }}
      style={[styles.item, pressStyle]}
    >
      <View
        style={[
          styles.iconWrap,
          isFocused
            ? {
                backgroundColor: "rgba(204,136,153,0.20)",
                borderColor: "rgba(204,136,153,0.35)",
                shadowColor: BRAND.palette.puce,
                shadowOffset: { width: 0, height: 10 },
                shadowOpacity: 0.25,
                shadowRadius: 16,
                elevation: 8,
              }
            : {
                backgroundColor: "transparent",
                borderColor: "transparent",
              },
        ]}
      >
        <Ionicons
          name={
            isFocused && iconName.endsWith("-outline")
              ? (iconName.replace("-outline", "") as any)
              : iconName
          }
          size={22}
          color={isFocused ? activeColor : inactiveColor}
        />
      </View>
      <Text
        style={{
          marginTop: 6,
          fontSize: 11,
          fontWeight: isFocused ? "800" : "600",
          color: isFocused ? activeColor : inactiveColor,
        }}
      >
        {label}
      </Text>
    </AnimatedPressable>
  );
}

export function AnimatedTabBar({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  const { colorScheme } = useKopiTheme();
  const c = Colors[colorScheme];

  return (
    <View style={styles.wrap}>
      <BlurView
        intensity={22}
        tint={colorScheme === "dark" ? "dark" : "light"}
        style={[styles.bar, { borderColor: c.border }]}
      >
        <View style={styles.row}>
          {state.routes.map((route, index) => {
            const isFocused = state.index === index;
            const { options } = descriptors[route.key];

            const label =
              options.tabBarLabel !== undefined
                ? options.tabBarLabel
                : options.title !== undefined
                  ? options.title
                  : route.name;

            const onPress = () => {
              const event = navigation.emit({
                type: "tabPress",
                target: route.key,
                canPreventDefault: true,
              });

              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name);
              }
            };

            const onLongPress = () => {
              navigation.emit({ type: "tabLongPress", target: route.key });
            };

            return (
              <TabBarItem
                key={route.key}
                label={String(label).replace(/\b\w/g, (m) => m.toUpperCase())}
                routeName={route.name}
                isFocused={isFocused}
                onPress={onPress}
                onLongPress={onLongPress}
                activeColor={c.tint}
                inactiveColor={c.tabIconDefault}
                borderColor={c.border}
                tint={colorScheme}
              />
            );
          })}
        </View>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: "absolute",
    left: 14,
    right: 14,
    bottom: 14,
  },
  bar: {
    borderRadius: 26,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    paddingTop: 10,
    paddingBottom: 12,
  },
  item: {
    width: 70,
    alignItems: "center",
  },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: StyleSheet.hairlineWidth,
  },
});
