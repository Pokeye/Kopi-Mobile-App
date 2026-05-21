import { useRouter } from "expo-router";
import { useMemo, useRef, useState } from "react";
import { Dimensions, Pressable, Text, View } from "react-native";
import Animated, {
    Extrapolation,
    interpolate,
    type SharedValue,
    useAnimatedScrollHandler,
    useAnimatedStyle,
    useSharedValue,
} from "react-native-reanimated";

import { FlowerArtwork } from "@/components/FlowerArtwork";
import { GlassCard } from "@/components/GlassCard";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Screen } from "@/components/Screen";
import Colors from "@/constants/Colors";
import { useKopiTheme } from "@/hooks/useKopiTheme";
import { useAppStore } from "@/store/useAppStore";

const { width } = Dimensions.get("window");

type Slide = {
  key: string;
  title: string;
  subtitle: string;
  type: "roses" | "tulips" | "lilies";
};

export default function Onboarding() {
  const router = useRouter();
  const { colorScheme } = useKopiTheme();
  const c = Colors[colorScheme];

  const markOnboardingSeen = useAppStore((s) => s.markOnboardingSeen);

  const slides = useMemo<Slide[]>(
    () => [
      {
        key: "s1",
        title: "Fresh hand-picked flowers",
        subtitle:
          "Curated daily with soft luxury wrapping—romantic, modern, and always premium.",
        type: "roses",
      },
      {
        key: "s2",
        title: "Fast flower delivery",
        subtitle:
          "Warm, careful delivery with real-time updates—because details matter.",
        type: "tulips",
      },
      {
        key: "s3",
        title: "Personalized bouquets",
        subtitle:
          "Add a note, choose the mood, and let our florist craft your perfect bouquet.",
        type: "lilies",
      },
    ],
    [],
  );

  const x = useSharedValue(0);
  const [index, setIndex] = useState(0);
  const listRef = useRef<Animated.FlatList<Slide>>(null);

  const onScroll = useAnimatedScrollHandler({
    onScroll: (e) => {
      x.value = e.contentOffset.x;
    },
  });

  return (
    <Screen petals scroll={false} padded={false}>
      <View className="px-5" style={{ paddingTop: 20 }}>
        <Text
          style={{
            color: c.text,
            fontSize: 32,
            fontWeight: "900",
            letterSpacing: 0.3,
          }}
        >
          kopi
        </Text>
        <Text
          style={{
            marginTop: 8,
            color:
              colorScheme === "dark"
                ? "rgba(246,243,241,0.72)"
                : "rgba(27,26,26,0.65)",
            fontSize: 14,
            fontWeight: "600",
          }}
        >
          a calm, cozy flower boutique
        </Text>
      </View>

      <Animated.FlatList
        ref={listRef}
        data={slides}
        keyExtractor={(i) => i.key}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        onMomentumScrollEnd={(e) => {
          const next = Math.round(e.nativeEvent.contentOffset.x / width);
          setIndex(next);
        }}
        contentContainerStyle={{ paddingVertical: 18 }}
        renderItem={({ item, index: i }) => (
          <View style={{ width, paddingHorizontal: 20, paddingTop: 8 }}>
            <SlideCard item={item} i={i} x={x} />
          </View>
        )}
      />

      <View className="px-5" style={{ paddingBottom: 18 }}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            gap: 8,
            marginBottom: 16,
          }}
        >
          {slides.map((_, i) => (
            <Dot key={i} i={i} x={x} />
          ))}
        </View>

        <PrimaryButton
          title={index === slides.length - 1 ? "Get Started" : "Continue"}
          onPress={() => {
            if (index < slides.length - 1) {
              const next = index + 1;
              listRef.current?.scrollToOffset({
                offset: next * width,
                animated: true,
              });
              setIndex(next);
            } else {
              markOnboardingSeen();
              router.replace("/(auth)/login");
            }
          }}
        />

        <Pressable
          onPress={() => {
            markOnboardingSeen();
            router.replace("/(auth)/login");
          }}
          style={({ pressed }) => ({
            opacity: pressed ? 0.7 : 1,
            marginTop: 14,
          })}
        >
          <Text
            style={{ textAlign: "center", color: c.text, fontWeight: "700" }}
          >
            Skip
          </Text>
        </Pressable>
      </View>
    </Screen>
  );
}

function SlideCard({
  item,
  i,
  x,
}: {
  item: Slide;
  i: number;
  x: SharedValue<number>;
}) {
  const { colorScheme } = useKopiTheme();
  const c = Colors[colorScheme];

  const style = useAnimatedStyle(() => {
    const center = i * width;
    const d = Math.abs(x.value - center);
    const s = interpolate(d, [0, width], [1, 0.96], Extrapolation.CLAMP);
    const o = interpolate(d, [0, width], [1, 0.65], Extrapolation.CLAMP);
    return {
      transform: [{ scale: s }],
      opacity: o,
    };
  });

  return (
    <Animated.View style={style}>
      <GlassCard className="p-6">
        <View style={{ alignItems: "center", marginBottom: 14 }}>
          <FlowerArtwork type={item.type} size={220} />
        </View>
        <Text style={{ color: c.text, fontSize: 22, fontWeight: "900" }}>
          {item.title}
        </Text>
        <Text
          style={{
            marginTop: 10,
            color:
              colorScheme === "dark"
                ? "rgba(246,243,241,0.75)"
                : "rgba(27,26,26,0.65)",
            fontSize: 14,
            fontWeight: "600",
            lineHeight: 20,
          }}
        >
          {item.subtitle}
        </Text>
      </GlassCard>
    </Animated.View>
  );
}

function Dot({ i, x }: { i: number; x: SharedValue<number> }) {
  const w = useAnimatedStyle(() => {
    const center = i * width;
    const d = Math.abs(x.value - center);
    const widthPx = interpolate(d, [0, width], [20, 8], Extrapolation.CLAMP);
    const opacity = interpolate(d, [0, width], [1, 0.35], Extrapolation.CLAMP);
    return { width: widthPx, opacity };
  });

  return (
    <Animated.View
      style={[
        {
          height: 8,
          borderRadius: 99,
          backgroundColor: "rgba(204,136,153,0.65)",
        },
        w,
      ]}
    />
  );
}
