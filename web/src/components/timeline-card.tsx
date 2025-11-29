type TimelineBeat = {
  range: string;
  description: string;
};

type TimelineCardProps = {
  beats: TimelineBeat[];
};

export function TimelineCard({ beats }: TimelineCardProps) {
  return (
    <section className="flex flex-col gap-4 rounded-3xl border border-white/20 bg-gradient-to-br from-emerald-50/80 via-white/70 to-emerald-100/70 p-6 shadow-xl shadow-emerald-900/15 backdrop-blur-md dark:border-white/5 dark:from-emerald-950/40 dark:via-emerald-900/30 dark:to-emerald-800/40">
      <h3 className="text-lg font-semibold text-emerald-900 dark:text-emerald-100">
        Story Beats Timeline
      </h3>
      <div className="flex flex-col gap-4">
        {beats.map((beat) => (
          <div
            key={beat.range}
            className="flex flex-col gap-1 rounded-2xl border border-emerald-900/10 bg-white/80 p-4 text-sm leading-6 text-emerald-950 shadow dark:border-white/10 dark:bg-emerald-900/60 dark:text-emerald-50 md:flex-row md:items-center md:justify-between md:text-base md:leading-7"
          >
            <span className="flex-none rounded-full bg-emerald-200 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-900 dark:bg-emerald-700/70 dark:text-emerald-50 md:text-sm">
              {beat.range}
            </span>
            <p className="md:pl-4">{beat.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
