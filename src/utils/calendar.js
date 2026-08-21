/**
 * Calendar Utilities for Nhlanhla & Lerato's Wedding
 * Date: October 10, 2026
 * Venue: The Chosen Venue, 23 Summit Dr, Rispark, Johannesburg South, 2053
 */

export const WEDDING_EVENT = {
  title: "Nhlanhla & Lerato's Wedding 💍",
  description: "Join us as we celebrate the wedding of Nhlanhla and Lerato! We can't wait to share our special day with you.",
  location: "The Chosen Venue, 23 Summit Dr, Rispark, Johannesburg South, 2053",
  startDate: "20261010T120000",
  endDate: "20261010T230000",
  startIso: "2026-10-10T14:00:00+02:00",
  endIso: "2026-10-10T23:59:00+02:00"
};

/**
 * Generate direct Google Calendar Add URL
 */
export const getGoogleCalendarUrl = () => {
  const url = new URL("https://calendar.google.com/calendar/render");
  url.searchParams.append("action", "TEMPLATE");
  url.searchParams.append("text", WEDDING_EVENT.title);
  url.searchParams.append("details", WEDDING_EVENT.description);
  url.searchParams.append("location", WEDDING_EVENT.location);
  url.searchParams.append("dates", `${WEDDING_EVENT.startDate}/${WEDDING_EVENT.endDate}`);
  return url.toString();
};

/**
 * Generate and download an .ics file for Apple Calendar, Outlook, and mobile devices
 */
export const downloadIcsFile = () => {
  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Nhlanhla & Lerato Wedding//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `SUMMARY:${WEDDING_EVENT.title}`,
    `DESCRIPTION:${WEDDING_EVENT.description}`,
    `LOCATION:${WEDDING_EVENT.location}`,
    `DTSTART;TZID=Africa/Johannesburg:${WEDDING_EVENT.startDate}`,
    `DTEND;TZID=Africa/Johannesburg:${WEDDING_EVENT.endDate}`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").split(".")[0]}Z`,
    "STATUS:CONFIRMED",
    "SEQUENCE:0",
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const link = document.createElement("a");
  link.href = window.URL.createObjectURL(blob);
  link.setAttribute("download", "Nhlanhla-and-Lerato-Wedding.ics");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
