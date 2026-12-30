const SectionHeader = ({ eyebrow, title, description }) => (
  <div className="mb-8 max-w-3xl">
    <p className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
      {eyebrow}
    </p>
    <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
      {title}
    </h2>
    {description && (
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{description}</p>
    )}
  </div>
);

export default SectionHeader;