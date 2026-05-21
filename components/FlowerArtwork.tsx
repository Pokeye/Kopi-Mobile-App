import Svg, {
    Circle,
    Defs,
    Ellipse,
    G,
    LinearGradient,
    Path,
    Stop,
} from "react-native-svg";

import type { FlowerType } from "@/types/catalog";

const colorsFor = (type: FlowerType) => {
  switch (type) {
    case "roses":
      return { a: "#F7D6DA", b: "#CC8899" };
    case "tulips":
      return { a: "#FFF5EA", b: "#CC8899" };
    case "lilies":
      return { a: "#FAEBD7", b: "#C97B87" };
    case "sunflowers":
      return { a: "#FFF5EA", b: "#C97B87" };
    case "mixed":
    default:
      return { a: "#FAEBD7", b: "#CC8899" };
  }
};

export function FlowerArtwork({
  type,
  size = 180,
}: {
  type: FlowerType;
  size?: number;
}) {
  const c = colorsFor(type);

  return (
    <Svg width={size} height={size} viewBox="0 0 200 200">
      <Defs>
        <LinearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor={c.a} />
          <Stop offset="1" stopColor={c.b} />
        </LinearGradient>
        <LinearGradient id="g2" x1="1" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={c.b} stopOpacity={0.9} />
          <Stop offset="1" stopColor={c.a} stopOpacity={0.85} />
        </LinearGradient>
      </Defs>

      <Circle cx="100" cy="100" r="86" fill="url(#g)" opacity={0.55} />
      <Circle cx="100" cy="100" r="70" fill="url(#g2)" opacity={0.55} />

      <G opacity={0.95}>
        <Ellipse
          cx="74"
          cy="84"
          rx="22"
          ry="30"
          fill="rgba(255,255,255,0.35)"
        />
        <Ellipse
          cx="124"
          cy="80"
          rx="22"
          ry="32"
          fill="rgba(255,255,255,0.28)"
        />
        <Ellipse
          cx="98"
          cy="118"
          rx="28"
          ry="36"
          fill="rgba(255,255,255,0.25)"
        />

        <Path
          d="M55 138c18 14 42 22 68 22 7 0 14-.6 20-1.6-8-18-21-35-39-47-19 6-35 16-49 26Z"
          fill="rgba(27,26,26,0.08)"
        />
      </G>
    </Svg>
  );
}
