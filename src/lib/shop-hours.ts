/** Group days by the shop's existing hours, using Kampala rather than device time. */
export function kampalaDay(date: Date): string {
  const day = new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone: "Africa/Kampala" }).format(date);
  return day === "Saturday" || day === "Sunday" ? day : "weekday";
}
