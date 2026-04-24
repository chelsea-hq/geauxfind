// Parse informal hours strings like "Mon-Thu 11a-9p", "11:00 AM – 9:30 PM",
// "Daily 7-2" and answer "is this place open right now?"

const DAY_MAP: Record<string, number> = {
  sun: 0,
  sunday: 0,
  mon: 1,
  monday: 1,
  tue: 2,
  tues: 2,
  tuesday: 2,
  wed: 3,
  wednesday: 3,
  thu: 4,
  thur: 4,
  thurs: 4,
  thursday: 4,
  fri: 5,
  friday: 5,
  sat: 6,
  saturday: 6,
};

function parseDayRange(token: string): number[] {
  const raw = token.toLowerCase().replace(/\s+/g, "");
  if (raw === "daily" || raw === "everyday" || raw === "alldays") return [0, 1, 2, 3, 4, 5, 6];
  if (raw === "weekdays") return [1, 2, 3, 4, 5];
  if (raw === "weekends") return [0, 6];

  const range = raw.split(/[–—-]/);
  if (range.length === 2) {
    const from = DAY_MAP[range[0]];
    const to = DAY_MAP[range[1]];
    if (from != null && to != null) {
      const days: number[] = [];
      let d = from;
      while (true) {
        days.push(d);
        if (d === to) break;
        d = (d + 1) % 7;
        if (days.length > 7) break;
      }
      return days;
    }
  }
  const single = DAY_MAP[raw];
  return single != null ? [single] : [];
}

function parseTimeToMinutes(input: string): number | null {
  const m = input
    .toLowerCase()
    .replace(/\s+/g, "")
    .match(/^(\d{1,2})(?::(\d{2}))?(a|am|p|pm|a\.m\.|p\.m\.)?$/);
  if (!m) return null;
  let hour = Number(m[1]);
  const minute = m[2] ? Number(m[2]) : 0;
  const mer = (m[3] || "").replace(/\./g, "");
  if (mer === "p" || mer === "pm") {
    if (hour < 12) hour += 12;
  } else if (mer === "a" || mer === "am") {
    if (hour === 12) hour = 0;
  } else {
    // no meridiem — treat like 24h input
  }
  if (hour > 23 || minute > 59) return null;
  return hour * 60 + minute;
}

type Interval = { dayIndex: number; openMin: number; closeMin: number };

function parseLine(line: string): Interval[] {
  const normalized = line.trim().replace(/\s+/g, " ");
  if (!normalized) return [];
  // Split off day prefix from time portion, e.g. "Mon-Thu 11a-9p"
  const split = normalized.match(/^([A-Za-z,\-–—&\s]+?)\s*[:\s]\s*(.+)$/);
  const [daysPart, timePart] = split ? [split[1], split[2]] : ["Daily", normalized];

  const days: number[] = [];
  for (const token of daysPart.split(/[,&]/)) {
    days.push(...parseDayRange(token));
  }
  if (days.length === 0) days.push(...parseDayRange("daily"));

  const timeMatch = timePart.match(/([0-9]{1,2}(?::[0-9]{2})?\s*(?:a|am|p|pm|a\.m\.|p\.m\.)?)\s*[–—-]\s*([0-9]{1,2}(?::[0-9]{2})?\s*(?:a|am|p|pm|a\.m\.|p\.m\.)?)/i);
  if (!timeMatch) return [];

  const open = parseTimeToMinutes(timeMatch[1]);
  const close = parseTimeToMinutes(timeMatch[2]);
  if (open == null || close == null) return [];

  return days.map((dayIndex) => ({ dayIndex, openMin: open, closeMin: close }));
}

export function parseHours(lines: string[] | undefined | null): Interval[] {
  if (!lines) return [];
  const out: Interval[] = [];
  for (const line of lines) out.push(...parseLine(line));
  return out;
}

export function isOpenNow(lines: string[] | undefined | null, now: Date = new Date()): boolean {
  const intervals = parseHours(lines);
  if (intervals.length === 0) return false;
  const day = now.getDay();
  const minutes = now.getHours() * 60 + now.getMinutes();
  for (const i of intervals) {
    if (i.dayIndex !== day) continue;
    if (i.closeMin > i.openMin) {
      if (minutes >= i.openMin && minutes < i.closeMin) return true;
    } else {
      // wraps midnight
      if (minutes >= i.openMin || minutes < i.closeMin) return true;
    }
  }
  return false;
}
