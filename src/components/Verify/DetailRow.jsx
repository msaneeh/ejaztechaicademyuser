
const DetailRow = ({ icon: Icon, label, value }) => (
  <div className="flex items-start gap-3 rounded-xl border border-ink-line bg-canvas p-3">
    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-ink-faint" />
    <div className="min-w-0">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-faint">
        {label}
      </p>
      <p className="mt-0.5 truncate text-sm font-medium text-ink">{value}</p>
    </div>
  </div>
);

export default DetailRow