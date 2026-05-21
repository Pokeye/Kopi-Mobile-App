export const formatPrice = (value: number) => `$${value.toFixed(2)}`;

export const formatShortDateTime = (iso: string) => {
  const d = new Date(iso);
  return d.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
};
