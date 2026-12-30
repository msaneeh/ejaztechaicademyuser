const LessonRow = ({ title, done, active }) => {
  return (
    <div
      className={[
        "flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition",
        active
          ? "bg-foreground text-primary-foreground"
          : "bg-secondary/60 text-foreground",
      ].join(" ")}
    >
      <span
        className={[
          "flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px]",
          done
            ? "bg-foreground text-primary-foreground"
            : active
            ? "bg-primary-foreground/20 text-primary-foreground"
            : "border border-border text-muted-foreground",
        ].join(" ")}
      >
        {done ? "✓" : ""}
      </span>
      <span className={active ? "font-medium" : ""}>{title}</span>
    </div>
  );
}

export default LessonRow;