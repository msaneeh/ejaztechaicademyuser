
const InfoCard = ({ icon: Icon, title, desc }) => (
  <div className="rounded-2xl border border-ink-line bg-surface p-5">
    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-ink/5 text-ink">
      <Icon className="h-5 w-5" />
    </div>
    <h3 className="mt-4 text-sm font-semibold text-ink">{title}</h3>
    <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{desc}</p>
  </div>
);

export default InfoCard;