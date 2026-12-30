const Stat = ({ value, label }) => {
  return (
    <div className="flex items-baseline gap-2">
      <dt className="text-lg font-semibold text-foreground">{value} +</dt>
      <dd className="text-muted-foreground">{label}</dd>
    </div>
  );
}

export default Stat;