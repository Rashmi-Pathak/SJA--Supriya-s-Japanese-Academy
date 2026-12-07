const MARQUEE_ITEMS = [
  "LEARN",
  "EXPLORE",
  "GROW",
  "CONNECT",
  "DISCOVER JAPAN",
  "JLPT N5–N1",
];

export function EditorialIntroSection() {
  return (
    <div
      aria-label="Academy values strip"
      className="overflow-hidden border-b border-border-warm bg-paper/75 py-4"
    >
      <div className="animate-marquee flex items-center gap-8 text-xs font-label font-semibold uppercase tracking-[0.26em] text-ink/65">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
          (item, idx) => (
            <span key={idx} className="inline-flex items-center gap-8">
              <span>{item}</span>
              <span className="h-1 w-1 rounded-full bg-crimson/60" />
            </span>
          )
        )}
      </div>
    </div>
  );
}
