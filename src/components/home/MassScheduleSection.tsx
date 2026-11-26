import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { isRedundantScheduleLabel, splitScheduleTimes } from "@/lib/schedule";
import type { ScheduleEntry } from "../../../sanity.types";

type ScheduleArray = Array<{ _key: string } & ScheduleEntry> | null;

/** Sunday is what most visitors look for, so it gets the large panel. */
function SundayPanel({ schedules }: { schedules: NonNullable<ScheduleArray> }) {
  const title = "Sunday Mass";
  return (
    <div data-motion="item" className="relative bg-burgundy p-6 text-white sm:p-7 md:p-10 lg:col-span-5">
      <div data-motion="line" className="absolute inset-x-6 top-0 h-0.5 bg-gold sm:inset-x-7 md:inset-x-10" aria-hidden="true" />
      <h3 className="font-serif text-3xl font-medium md:text-4xl">{title}</h3>
      <ul className="mt-6 space-y-6">
        {schedules.map((entry) => {
          const showLabel = !isRedundantScheduleLabel(entry.label, title);
          return (
            <li key={entry._key}>
              {showLabel && (
                <p className="mb-2 text-base font-semibold text-gold-light">{entry.label}</p>
              )}
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3 lg:grid-cols-2">
                {splitScheduleTimes(entry.time ?? "").map((time, i) => (
                  <li key={`${time}-${i}`} className="whitespace-nowrap font-serif text-2xl leading-tight tabular-nums sm:text-[1.75rem] md:text-3xl">
                    {time}
                  </li>
                ))}
              </ul>
              {entry.note && (
                <p className="mt-3 text-base italic leading-relaxed text-white/85">{entry.note}</p>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function TimetableRow({ title, schedules }: { title: string; schedules: ScheduleArray }) {
  const hasData = schedules && schedules.length > 0;
  return (
    <div data-motion="item" className="grid grid-cols-1 gap-2 border-t border-charcoal/15 py-6 first:border-t-0 first:pt-0 sm:grid-cols-[11rem_1fr] sm:gap-6 lg:first:pt-1">
      <h3 className="font-serif text-2xl font-medium text-charcoal">{title}</h3>
      {hasData ? (
        <ul className="space-y-3">
          {schedules.map((entry) => {
            const showLabel = !isRedundantScheduleLabel(entry.label, title);
            return (
              <li key={entry._key} className="text-lg leading-snug">
                {showLabel && (
                  <span className="block text-base font-semibold text-burgundy">{entry.label}</span>
                )}
                <span className="font-medium text-charcoal tabular-nums">{entry.time}</span>
                {entry.note && (
                  <span className="mt-1 block text-base italic text-charcoal-muted">{entry.note}</span>
                )}
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="text-lg italic text-charcoal-muted">Schedule to be confirmed</p>
      )}
    </div>
  );
}

export function MassScheduleSection({
  settings,
}: {
  settings: {
    sundayMassSchedule: ScheduleArray;
    weekdayMassSchedule: ScheduleArray;
    saturdayMassSchedule: ScheduleArray;
    confessionSchedule: ScheduleArray;
  } | null;
}) {
  if (!settings) return null;

  const sunday = settings.sundayMassSchedule?.length ? settings.sundayMassSchedule : null;
  const rows = [
    { title: "Saturday Mass", schedules: settings.saturdayMassSchedule },
    { title: "Weekday Mass", schedules: settings.weekdayMassSchedule },
    { title: "Confession", schedules: settings.confessionSchedule },
  ].filter((row) => (row.schedules?.length ?? 0) > 0);

  if (!sunday && rows.length === 0) return null;

  return (
    <section id="mass-schedule" className="scroll-mt-20 bg-ivory-warm py-16 md:py-24">
      <Container>
        <Reveal>
        <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
          <h2 data-motion="text" className="heading-display max-w-2xl">Mass &amp; Confession Schedule</h2>
          <Link data-motion="text" href="/mass-sacraments" className="link-quiet self-start md:self-auto">
            Sacraments and parish schedules
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          {sunday && <SundayPanel schedules={sunday} />}
          {rows.length > 0 && (
            <div className={sunday ? "lg:col-span-7" : "lg:col-span-12"}>
              {rows.map((row) => (
                <TimetableRow key={row.title} title={row.title} schedules={row.schedules} />
              ))}
            </div>
          )}
        </div>
        </Reveal>
      </Container>
    </section>
  );
}
