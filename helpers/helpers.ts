export const formatTime = (date: Date) =>
  new Intl.DateTimeFormat("ru-RU", { hour: "2-digit", minute: "2-digit" }).format(date);

export const formatDistance = (km: number) => `${km.toFixed(1)} км`;
