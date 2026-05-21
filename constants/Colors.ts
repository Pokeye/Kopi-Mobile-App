const puce = "#CC8899";

export default {
  light: {
    text: "#1B1A1A",
    background: "#FAEBD7",
    card: "rgba(255,255,255,0.75)",
    border: "rgba(204,136,153,0.22)",
    tint: puce,
    tabIconDefault: "rgba(27,26,26,0.45)",
    tabIconSelected: puce,
  },
  dark: {
    text: "#F6F3F1",
    background: "#0E0D10",
    card: "rgba(250,235,215,0.08)",
    border: "rgba(204,136,153,0.26)",
    tint: puce,
    tabIconDefault: "rgba(246,243,241,0.55)",
    tabIconSelected: puce,
  },
} as const;
