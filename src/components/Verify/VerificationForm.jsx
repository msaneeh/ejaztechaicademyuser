import {
  ShieldCheck,
  Search,
  Loader2
} from "lucide-react";

const VerificationForm = ({ handleVerify, setCertId, setError, isSearching, certId, error }) => {
  return (
              <form onSubmit={handleVerify} className="space-y-4">
            <div>
              <label
                htmlFor="cert-id"
                className="mb-1.5 block text-xs font-medium text-ink"
              >
                Certificate ID
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
                  <input
                    id="cert-id"
                    type="text"
                    value={certId}
                    onChange={(e) => {
                      setCertId(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="e.g. EJZ-2026-0001"
                    disabled={isSearching}
                    className="h-11 w-full rounded-xl border border-ink-line bg-background pl-9 pr-4 text-sm text-ink outline-none focus:border-ink/30 focus:ring-2 focus:ring-ink/5 disabled:opacity-60"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSearching || !certId.trim()}
                  className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-ink px-6 text-sm font-semibold text-canvas transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSearching ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="h-4 w-4" />
                      Verify Certificate
                    </>
                  )}
                </button>
              </div>
              {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
            </div>

            <p className="text-xs text-ink-faint">
              Try the demo IDs:{" "}
              <button
                type="button"
                onClick={() => setCertId("EJZ-2026-0001")}
                className="font-medium text-ink-soft underline-offset-2 hover:underline"
              >
                EJZ-2026-0001
              </button>
              ,{" "}
              <button
                type="button"
                onClick={() => setCertId("EJZ-2026-0042")}
                className="font-medium text-ink-soft underline-offset-2 hover:underline"
              >
                EJZ-2026-0042
              </button>
              , or{" "}
              <button
                type="button"
                onClick={() => setCertId("EJZ-2025-0107")}
                className="font-medium text-ink-soft underline-offset-2 hover:underline"
              >
                EJZ-2025-0107
              </button>
            </p>
          </form>
  )
}

export default VerificationForm;