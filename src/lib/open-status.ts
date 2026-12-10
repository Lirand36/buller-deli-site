export type HoursSlot = { days: number[]; open: string; close: string };
export type Hours = { timeZone: string; schedule: HoursSlot[] };

export type OpenStatus = {
  state: "open" | "closing-soon" | "closed";
  text: string;
};

const WEEKDAYS = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];
const SHORT_DAY: Record<string, number> = {
  Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6,
};
const CLOSING_SOON_MINUTES = 60;

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

/** Day of week (0 = Sunday) and minutes since midnight in the given time zone. */
export function zonedNow(now: Date, timeZone: string): { day: number; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "0";
  return {
    day: SHORT_DAY[get("weekday")] ?? 0,
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
  };
}

function slotFor(day: number, hours: Hours): HoursSlot | undefined {
  return hours.schedule.find((s) => s.days.includes(day));
}

export function getOpenStatus(now: Date, hours: Hours): OpenStatus {
  const { day, minutes } = zonedNow(now, hours.timeZone);
  const today = slotFor(day, hours);

  if (today) {
    const open = toMinutes(today.open);
    const close = toMinutes(today.close);
    if (minutes >= open && minutes < close) {
      const state = close - minutes <= CLOSING_SOON_MINUTES ? "closing-soon" : "open";
      return {
        state,
        text: state === "closing-soon" ? `נסגרים בקרוב · עד ${today.close}` : `פתוח עכשיו · עד ${today.close}`,
      };
    }
    if (minutes < open) {
      return { state: "closed", text: `סגור עכשיו · נפתחים היום ב־${today.open}` };
    }
  }

  for (let offset = 1; offset <= 7; offset++) {
    const nextDay = (day + offset) % 7;
    const slot = slotFor(nextDay, hours);
    if (slot) {
      const when = offset === 1 ? "מחר" : `ביום ${WEEKDAYS[nextDay]}`;
      return { state: "closed", text: `סגור עכשיו · נפתחים ${when} ב־${slot.open}` };
    }
  }
  return { state: "closed", text: "סגור" };
}
