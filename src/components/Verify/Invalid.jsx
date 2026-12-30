import { XCircle } from "lucide-react";
import { Link } from "react-router-dom";

const Invalid = ({ result, handleReset }) => {
  return (
    <>
        {result?.status === "invalid" && (
          <section className="overflow-hidden rounded-2xl border border-red-200 bg-surface">
            <div className="flex items-center gap-3 border-b border-red-200 bg-red-50 px-6 py-4">
              <XCircle className="h-5 w-5 shrink-0 text-red-600" />
              <div>
                <p className="text-sm font-semibold text-red-700">
                  Certificate Not Found
                </p>
                <p className="text-xs text-red-600">
                  We couldn't find a certificate matching that ID.
                </p>
              </div>
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-sm leading-relaxed text-ink-soft">
                Please double-check the certificate ID and try again. IDs are
                case-insensitive and formatted like{" "}
                <span className="font-medium text-ink">EJZ-YYYY-XXXX</span>. If
                you believe this is an error, contact us at{" "}
                <a
                  href="mailto:education@ejaztech.ai"
                  className="font-medium text-ink underline-offset-2 hover:underline"
                >
                  education@ejaztech.ai
                </a>
                .
              </p>
              <div className="mt-5 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-canvas transition hover:opacity-90"
                >
                  Try Again
                </button>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-line px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-ink/5"
                >
                  Contact Support
                </Link>
              </div>
            </div>
          </section>
        )}
    </>
  )
}

export default Invalid;