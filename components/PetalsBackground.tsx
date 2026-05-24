import { memo, useEffect, useMemo } from "react";
import { Platform, StyleSheet, useWindowDimensions, View } from "react-native";
import Animated, {
    Easing,
    interpolate,
    useAnimatedStyle,
    useDerivedValue,
    useSharedValue,
    withDelay,
    withRepeat,
    withTiming,
} from "react-native-reanimated";
import Svg, { Path } from "react-native-svg";

import { BRAND } from "@/constants/brand";

type PetalSeed = {
  baseX: number;
  size: number;
  opacity: number;
  durationMs: number;
  delayMs: number;
  drift: number;
  rotation: number;
  tint: string;
};

function PetalGlyph({ tint }: { tint: string }) {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 64 64" fill="none">
      <Path
        d="M32 6c8 8 14 18 14 28S40 54 32 58C24 54 18 44 18 34S24 14 32 6Z"
        fill={tint}
      />
      <Path
        d="M32 12c3 4 6 9 7 15"
        stroke="rgba(255,255,255,0.35)"
        strokeWidth={2}
        strokeLinecap="round"
      />
    </Svg>
  );
}

const Petal = memo(function Petal({
  seed,
  height,
}: {
  seed: PetalSeed;
  height: number;
}) {
  const progress = useSharedValue(0);

  const x = useDerivedValue(
    () => seed.baseX + Math.sin(progress.value * Math.PI * 2) * seed.drift,
  );

  const style = useAnimatedStyle(() => {
    const translateY = interpolate(
      progress.value,
      [0, 1],
      [-seed.size - 12, height + seed.size + 12],
    );
    const rotate = `${seed.rotation + progress.value * 140}deg`;
    const scale = 0.9 + Math.sin(progress.value * Math.PI) * 0.1;

    return {
      opacity: seed.opacity,
      transform: [
        { translateX: x.value },
        { translateY },
        { rotate },
        { scale },
      ],
    };
  }, [height]);

  useEffect(() => {
    progress.value = withDelay(
      seed.delayMs,
      withRepeat(
        withTiming(1, {
          duration: seed.durationMs,
          easing: Easing.inOut(Easing.quad),
        }),
        -1,
        false,
      ),
    );
  }, [progress, seed.delayMs, seed.durationMs]);

  return (
    <Animated.View
      style={[styles.petal, { width: seed.size, height: seed.size }, style]}
    >
      <PetalGlyph tint={seed.tint} />
    </Animated.View>
  );
});

export function PetalsBackground({
  density = 1,
}: {
  density?: 0.6 | 0.8 | 1 | 1.2;
}) {
  const { width, height } = useWindowDimensions();

  const seeds = useMemo(() => {
    const count = Math.round(14 * density);

    const tints = [
      "rgba(204,136,153,0.55)",
      "rgba(201,123,135,0.45)",
      "rgba(247,214,218,0.55)",
    ];

    return Array.from({ length: count }, (_, i): PetalSeed => {
      const size = 14 + ((i * 7) % 18);
      const opacity = 0.1 + ((i * 13) % 12) / 100;
      const durationMs = 9000 + ((i * 997) % 6000);
      const delayMs = ((i * 723) % 2500) + (i % 2 === 0 ? 0 : 500);
      const drift = 10 + ((i * 19) % 22);
      const rotation = (i * 37) % 180;
      const tint = tints[i % tints.length];

      return {
        baseX: ((i + 1) * 97) % Math.max(1, width),
        size,
        opacity,
        durationMs,
        delayMs,
        drift,
        rotation,
        tint,
      };
    });
  }, [density, width]);

  return (
    <View
      {...(Platform.OS === "web" ? {} : { pointerEvents: "none" as const })}
      style={[
        StyleSheet.absoluteFill,
        Platform.OS === "web" ? ({ pointerEvents: "none" } as any) : null,
      ]}
    >
      <View
        style={[
          StyleSheet.absoluteFill,
          { backgroundColor: BRAND.palette.antique },
        ]}
      />
      {seeds.map((seed, idx) => (
        <Petal key={idx} seed={seed} height={height} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  petal: {
    position: "absolute",
    top: 0,
    left: 0,
  },
});
