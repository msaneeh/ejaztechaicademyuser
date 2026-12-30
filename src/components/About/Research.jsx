import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Research = ({ RESEARCH }) => {
  return (
              <div className="space-y-3">
            {RESEARCH.map((paper) => (
              <div
                key={paper.no}
                className="flex flex-col gap-3 rounded-2xl border border-ink-line bg-surface p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-4">
                  <span className="shrink-0 text-sm font-semibold text-ink-faint">
                    {paper.no}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold leading-snug text-ink">
                      {paper.title}
                    </h3>
                    <p className="mt-1 text-xs text-ink-faint">
                      {paper.venue} · {paper.authors}
                    </p>
                  </div>
                </div>
                <Link
                  to="/"
                  className="inline-flex shrink-0 items-center gap-1 self-start text-sm font-medium text-ink-soft transition hover:text-ink sm:self-center"
                >
                  Read
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
  )
}

export default Research;