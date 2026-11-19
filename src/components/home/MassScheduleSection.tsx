import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { isRedundantScheduleLabel } from "@/lib/schedule";
import type { ScheduleEntry } from "../../../sanity.types";

type ScheduleArray = Array<{ _key: string } & ScheduleEntry> | null;

function ScheduleCard({
  title,
  schedules,
  accent = false,
}: {
  title: string;
  schedules: ScheduleArray;
  accent?: boolean;
}) {
  const hasData = schedules && schedules.length > 0;

  return (
    <div
      className={`rounded-sm p-5 md:p-6 card-premium ${
        accent
          ? "bg-burgundy text-white"
          : "bg-white border border-border"
      }`}
    >
      <div className="flex items-center gap-3 mb-4">
        <div
          className={`w-2 h-2 rounded-full flex-shrink-0 ${
            accent ? "bg-gold" : "bg-burgundy"
          }`}
          aria-hidden="true"
        />
        <h3 className={`font-sans text-sm font-semibold uppercase tracking-[0.08em] leading-snug ${accent ? "text-white" : "text-charcoal"}`}>
          {title}
        </h3>
      </div>
      {hasData ? (
        <ul className="space-y-3">
          {schedules.map((entry) => {
            const showLabel = !isRedundantScheduleLabel(entry.label, title);
            return (
              <li
                key={entry._key}
                className={`flex flex-col gap-1 pb-3 last:pb-0 border-b last:border-0 ${
                  accent ? "border-white/10" : "border-border-light"
                }`}
              >
                {showLabel && (
                  <span className={`text-sm font-semibold ${accent ? "text-gold-light" : "text-burgundy"}`}>
                    {entry.label}
                  </span>
                )}
                <div className="min-w-0">
                  <span
                    className={
                      showLabel
                        ? accent
                          ? "font-medium leading-6 text-white"
                          : "font-medium leading-6 text-charcoal"
                        : `font-semibold text-base leading-6 ${accent ? "text-white" : "text-charcoal"}`
                    }
                  >
                    {entry.time}
                  </span>
                  {entry.note && (
                    <p className={`mt-0.5 text-sm italic leading-relaxed ${accent ? "text-white/80" : "text-charcoal-muted"}`}>
                      {entry.note}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className={`text-sm italic ${accent ? "text-white/60" : "text-charcoal-muted"}`}>
          Schedule to be confirmed
        </p>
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

  const hasSunday = (settings.sundayMassSchedule?.length ?? 0) > 0;
  const hasWeekday = (settings.weekdayMassSchedule?.length ?? 0) > 0;
  const hasSaturday = (settings.saturdayMassSchedule?.length ?? 0) > 0;
  const hasConfession = (settings.confessionSchedule?.length ?? 0) > 0;
  const cardCount = [hasSunday, hasWeekday, hasSaturday, hasConfession].filter(Boolean).length;

  if (cardCount === 0) return null;

  return (
    <Section id="mass-schedule" bg="warm" spacing="default">
      <Container>
        <SectionHeading
          eyebrow="Worship With Us"
          title="Mass & Confession Schedule"
          size="large"
        />
        <div
          className={`mx-auto grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5 ${
            cardCount >= 4 ? "max-w-7xl xl:grid-cols-4" : "max-w-5xl lg:grid-cols-3"
          }`}
        >
          {hasSunday && (
            <ScheduleCard title="Sunday Mass" schedules={settings.sundayMassSchedule} accent />
          )}
          {hasWeekday && (
            <ScheduleCard title="Weekday Mass" schedules={settings.weekdayMassSchedule} />
          )}
          {hasSaturday && (
            <ScheduleCard title="Saturday Mass" schedules={settings.saturdayMassSchedule} />
          )}
          {hasConfession && (
            <ScheduleCard title="Confession" schedules={settings.confessionSchedule} />
          )}
        </div>
      </Container>
    </Section>
  );
}
