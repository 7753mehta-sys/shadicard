import { weddingData } from "@/data/weddingData";

function formatICSDate(date: Date): string {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

export function downloadEventICS(options?: {
  title?: string;
  description?: string;
  location?: string;
  startISO?: string;
  endISO?: string;
  filename?: string;
}): void {
  const start = new Date(options?.startISO ?? weddingData.weddingDate.targetISO);
  const end = new Date(
    options?.endISO ?? new Date(start.getTime() + 4 * 60 * 60 * 1000).toISOString()
  );

  const title =
    options?.title ??
    `Wedding Celebration — ${weddingData.couple.brideFirst} & ${weddingData.couple.groomFirst}`;
  const description =
    options?.description ??
    `${weddingData.envelopeCard.messageLine1} ${weddingData.venue.venueName}`;
  const location =
    options?.location ??
    `${weddingData.venue.venueName}, ${weddingData.venue.addressLines.join(" ")}`;

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Pastel Royal Indian Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:wedding-${start.getTime()}@anjali-raj-bhanu-pratap-singh`,
    `DTSTAMP:${formatICSDate(new Date())}`,
    `DTSTART:${formatICSDate(start)}`,
    `DTEND:${formatICSDate(end)}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = options?.filename ?? "anjali-raj-bhanu-pratap-singh-wedding.ics";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
