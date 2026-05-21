export const BRAND = {
  name: "kopi",
  palette: {
    antique: "#FAEBD7",
    puce: "#CC8899",
    cream: "#FFF5EA",
    blush: "#F7D6DA",
    rose: "#C97B87",
    ink: "#1B1A1A",
    night: "#0E0D10",
    mist: "rgba(255,255,255,0.55)",
  },
  radius: {
    card: 22,
    pill: 999,
    button: 18,
  },
  shadow: {
    soft: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.12,
      shadowRadius: 18,
      elevation: 6,
    },
  },
  gradients: {
    rose: ["#F7D6DA", "#CC8899"] as const,
    cream: ["#FFF5EA", "#FAEBD7"] as const,
  },
};

export type BrandColorKey = keyof typeof BRAND.palette;
