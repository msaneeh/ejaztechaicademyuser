import {
  Settings2,
  Check
} from "lucide-react";

const CookiePreferences = ({ togglePref, prefs, savePrefs, savedNotice }) => {
  return (
            <section className="rounded-2xl border border-ink-line bg-surface p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink/5 text-ink">
              <Settings2 className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-ink">
                Cookie Preferences
              </h2>
              <p className="text-xs text-ink-soft">
                Choose which optional cookies you allow.
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <div className="flex items-start justify-between gap-4 rounded-xl border border-ink-line bg-canvas p-4">
              <div>
                <p className="text-sm font-semibold text-ink">
                  Strictly Necessary
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                  Required for sign-in, session security, payments, and core
                  platform functionality. Always active.
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-green-50 px-2.5 py-1 text-[10px] font-medium text-green-700">
                Always active
              </span>
            </div>

            <button
              type="button"
              onClick={() => togglePref("functional")}
              className="flex w-full items-start justify-between gap-4 rounded-xl border border-ink-line bg-canvas p-4 text-left transition hover:border-ink/20"
            >
              <div>
                <p className="text-sm font-semibold text-ink">Functional</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                  Remembers preferences like theme (light/dark/system) and
                  saved form drafts.
                </p>
              </div>
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                  prefs.functional
                    ? "border-ink bg-ink text-canvas"
                    : "border-ink-line bg-surface"
                }`}
              >
                {prefs.functional && <Check className="h-3.5 w-3.5" />}
              </span>
            </button>

            <button
              type="button"
              onClick={() => togglePref("analytics")}
              className="flex w-full items-start justify-between gap-4 rounded-xl border border-ink-line bg-canvas p-4 text-left transition hover:border-ink/20"
            >
              <div>
                <p className="text-sm font-semibold text-ink">Analytics</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                  Helps us understand aggregate usage so we can improve courses
                  and features. Never used for advertising.
                </p>
              </div>
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                  prefs.analytics
                    ? "border-ink bg-ink text-canvas"
                    : "border-ink-line bg-surface"
                }`}
              >
                {prefs.analytics && <Check className="h-3.5 w-3.5" />}
              </span>
            </button>
          </div>

          <div className="mt-5 flex items-center justify-between">
            {savedNotice ? (
              <span className="flex items-center gap-2 text-xs text-green-600">
                <Check className="h-3.5 w-3.5" />
                Preferences saved
              </span>
            ) : (
              <span />
            )}
            <button
              type="button"
              onClick={savePrefs}
              className="rounded-full bg-ink px-5 py-2 text-sm font-medium text-canvas transition hover:opacity-90"
            >
              Save Preferences
            </button>
          </div>
        </section>
  )
}

export default CookiePreferences;