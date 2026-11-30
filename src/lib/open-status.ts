export interface OpenStatus {
  state: "open" | "closing" | "closed";
  text: string;
}

const minutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/** "23:00" -> "11 pm", "08:30" -> "8:30 am". */
export function clock(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  return `${h % 12 || 12}${m ? `:${String(m).padStart(2, "0")}` : ""} ${h < 12 ? "am" : "pm"}`;
}

/** Minutes after midnight in India, wherever the visitor is. */
export function indiaMinutes(now: Date): number {
  return minutes(
    new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(now),
  );
}

export function openStatus(nowMinutes: number, openTime: string, closeTime: string, closedNow = false): OpenStatus {
  if (closedNow) return { state: "closed", text: "Closed right now" };
  const open = minutes(openTime);
  const close = minutes(closeTime);
  const day = 24 * 60;
  // Works for closing times after midnight too.
  const length = (close - open + day) % day;
  const since = (nowMinutes - open + day) % day;
  if (since >= length) return { state: "closed", text: `Closed now · opens ${clock(openTime)}` };
  if (length - since <= 60) return { state: "closing", text: `Closing soon · ${clock(closeTime)}` };
  return { state: "open", text: `Open now · closes ${clock(closeTime)}` };
}
