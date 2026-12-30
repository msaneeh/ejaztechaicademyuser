import {
  ArrowRight,
  CheckCircle2,
  Award,
  Calendar,
  User,
  BookOpen,
  Clock,
  Copy,
  Check,
} from "lucide-react";
import { Link } from "react-router-dom";

import DetailRow from "./DetailRow";

const Valid = ({ result, handleCopy, handleReset, copied }) => {
  return (
    <>
            {result?.status === "valid" && (
          <section className="overflow-hidden rounded-2xl border border-green-200 bg-surface">
            <div className="flex items-center gap-3 border-b border-green-200 bg-green-50 px-6 py-4">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-green-600" />
              <div>
                <p className="text-sm font-semibold text-green-700">
                  Certificate Verified
                </p>
                <p className="text-xs text-green-600">
                  This certificate is authentic and was issued by EJAZTECH.AI.
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink/5 text-ink">
                    <Award className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-ink">
                      {result.data.courseTitle}
                    </h3>
                    <p className="mt-1 text-sm text-ink-soft">
                      Awarded to{" "}
                      <span className="font-medium text-ink">
                        {result.data.studentName}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 rounded-full border border-ink-line bg-canvas px-3 py-1.5 text-xs font-medium text-ink">
                  <span>{result.data.id}</span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-label="Copy certificate ID"
                    className="rounded-full p-0.5 text-ink-faint transition hover:text-ink"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-green-600" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <DetailRow
                  icon={User}
                  label="Recipient"
                  value={result.data.studentName}
                />
                <DetailRow
                  icon={BookOpen}
                  label="Course / Program"
                  value={result.data.courseTitle}
                />
                <DetailRow
                  icon={User}
                  label="Instructor"
                  value={result.data.instructor}
                />
                <DetailRow
                  icon={Calendar}
                  label="Issued Date"
                  value={result.data.issuedDate}
                />
                <DetailRow
                  icon={Clock}
                  label="Duration"
                  value={result.data.duration}
                />
                <DetailRow
                  icon={Award}
                  label="Grade"
                  value={result.data.grade}
                />
              </div>

              <div className="mt-6 flex flex-col items-stretch gap-3 border-t border-ink-line pt-6 sm:flex-row sm:items-center">
                <Link
                  to="/"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-canvas transition hover:opacity-90"
                >
                  Browse Courses
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-line px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-ink/5"
                >
                  Verify Another
                </button>
              </div>
            </div>
          </section>
        )}
    </>

  )
}

export default Valid;