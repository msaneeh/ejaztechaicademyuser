import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Project = () => {
  return (
              <div className="rounded-3xl border border-ink-line bg-surface p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                AgriAI — Active Production
              </span>
            </div>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Precision Farming with African Data
            </h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-soft">
              AGRIAI is an intelligent agricultural system reducing excessive
              chemical usage on Nigerian farms. AI-driven crop monitoring enables
              targeted, efficient farming — improving soil health, cutting costs,
              and increasing crop yield for African farming communities.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {["Computer Vision", "YOLOv8", "Precision Agriculture", "Local Dataset", "Edge Deployment"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-ink-line bg-canvas px-3 py-1 text-xs text-ink-soft"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-canvas transition hover:opacity-90"
              >
                View Project
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-line px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-ink/5"
              >
                Read Paper
              </Link>
            </div>

            <p className="mt-6 break-words text-xs leading-relaxed text-ink-faint">
              Also: NLPDRS · Halal View · Naira Classifier · Food Vision · KEKE NAPEP Detection
            </p>
            <Link
              to="/"
              className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-ink-soft transition hover:text-ink"
            >
              View All Projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
  )
}

export default Project;