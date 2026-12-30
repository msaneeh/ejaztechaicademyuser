import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const CTA = () => {
  return (
            <section className="rounded-3xl border border-ink-line bg-surface px-6 py-12 text-center sm:px-10">
          <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Be Part of Africa's AI Revolution
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">
            Join thousands of students, researchers, and organizations building
            the future of artificial intelligence across Africa.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-canvas transition hover:opacity-90"
            >
              Apply for Mentorship
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-line bg-surface px-6 py-3 text-sm font-semibold text-ink transition hover:bg-ink/5"
            >
              Research Collaboration
            </Link>
          </div>
        </section>
  )
}

export default CTA;