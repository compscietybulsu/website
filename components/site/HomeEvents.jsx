"use client";

import Link from "next/link";
import { ArrowUpRight, CalendarDays, CalendarPlus } from "lucide-react";
import { Status } from "./EventCard";
import { formatEventDates } from "@/lib/eventUtils";
import { googleCalendarUrl } from "@/lib/dates";
import { useEvents } from "@/lib/useEvents";
import { useToday } from "@/lib/useToday";

// Next upcoming event (if any) followed by the most recent ones.
export default function HomeEvents({ count = 4 }) {
  const today = useToday();
  const { events, loading } = useEvents();
  const ALL = [...events].reverse();
  const upcoming = today ? ALL.filter((e) => e.endDate >= today).reverse() : [];
  const past = today ? ALL.filter((e) => e.endDate < today) : ALL;
  const list = [...upcoming.slice(0, 1), ...past].slice(0, count);
  if (!list.length) {
    return (
      <div className="empty glass">
        <b>{loading ? "Loading events…" : "Nothing announced yet"}</b>
        <span>The next event drops soon. Follow our Facebook page to hear first.</span>
      </div>
    );
  }
  return (
    <ul className="home-agenda">
      {list.map(event => {
        const date = formatEventDates(event.start, event.end);
        const title = event.title.normalize("NFKC");
        return (
          <li key={event.id}>
            <Link className="agenda-date" href={`/events?date=${event.start}`}
              aria-label={`Show ${title} on the calendar, ${date}`} title="Show on calendar">
              <CalendarDays size={17} aria-hidden="true" /> {date}
            </Link>
            <div className="agenda-title">
              <Status event={event} today={today} />
              <h3>
                <Link href={event.href}>
                  {title}
                  <span className="agenda-arrow" aria-hidden="true"><ArrowUpRight size={20} /></span>
                </Link>
              </h3>
            </div>
            {today && event.startDate > today && (
              <a className="agenda-save" href={googleCalendarUrl(event)} target="_blank" rel="noopener noreferrer">
                <CalendarPlus size={16} aria-hidden="true" /> Add to Google Calendar
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}
