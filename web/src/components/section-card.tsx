type SectionCardProps = {
  title: string;
  items: string[];
};

export function SectionCard({ title, items }: SectionCardProps) {
  return (
    <section className="flex flex-col gap-3 rounded-3xl border border-white/15 bg-white/50 p-6 shadow-lg shadow-emerald-900/10 backdrop-blur-md transition hover:-translate-y-1 hover:shadow-emerald-800/20 dark:border-white/5 dark:bg-emerald-950/30">
      <h3 className="text-base font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-200">
        {title}
      </h3>
      <ul className="flex flex-col gap-2 text-sm leading-6 text-emerald-900 dark:text-emerald-100 md:text-base md:leading-7">
        {items.map((item) => (
          <li key={item} className="rounded-xl bg-white/80 p-3 shadow dark:bg-emerald-900/50">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
