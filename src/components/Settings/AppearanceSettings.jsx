import { CheckCircle2 } from "lucide-react";

const Appearance = ({ THEMES, theme, setTheme }) => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-ink">Appearance</h2>
        <p className="mt-1 text-sm text-ink-soft">
          Customize how EJAZTECH Tutor looks on your device.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {THEMES.map((t) => {
          const Icon = t.icon;
          const isActive = theme === t.id;

          return (
            <button
              key={t.id}
              onClick={() => setTheme(t.id)}
              className={`
                relative flex flex-col items-center justify-center gap-3 rounded-xl border-2 p-6 transition-all
                ${isActive
                  ? "border-ink bg-ink/5"
                  : "border-ink-line hover:border-ink/30"
                }
              `}
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-full ${
                  isActive
                    ? "bg-ink text-canvas"
                    : "bg-ink/5 text-ink-soft"
                }`}
              >
                <Icon className="h-6 w-6" />
              </div>
              <span
                className={`text-sm font-medium ${
                  isActive ? "text-ink" : "text-ink-soft"
                }`}
              >
                {t.label}
              </span>
              {isActive && (
                <span className="absolute right-2 top-2 text-ink">
                  <CheckCircle2 className="h-4 w-4" />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Appearance;