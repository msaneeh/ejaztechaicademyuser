
const Programs = () => {
  return (
              <div className="grid gap-4 lg:grid-cols-3">
            <div className="flex h-full flex-col rounded-2xl border border-ink-line bg-surface p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-ink">
                  AI Mentorship — Zero to Hero
                </h3>
                <p className="mt-1 text-xs text-ink-faint">
                4 Cohort
              </p>
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">
                A comprehensive program covering ML fundamentals, neural networks,
                deep learning, AI ethics, 20+ hands-on labs, and 6 real-world AI
                projects. Beginner-friendly with team mentorship support.
              </p>
            </div>

            <div className="flex h-full flex-col rounded-2xl border border-ink-line bg-surface p-6">
              <h3 className="text-base font-semibold text-ink">
                AI Awareness Outreach
              </h3>
              <p className="mt-1 text-xs text-ink-faint">
                10+ Sessions · 4,000+ Students
              </p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">
                Introducing secondary school students to AI, career opportunities,
                and ethical usage. Top students are enrolled into a structured
                6-month virtual AI learning pathway.
              </p>
            </div>

            <div className="flex h-full flex-col rounded-2xl border border-ink-line bg-surface p-6">
              <h3 className="text-base font-semibold text-ink">
                Teacher Capacity Building
              </h3>
              <p className="mt-1 text-xs text-ink-faint">
                Educators · Schools · NGOs
              </p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">
                Training teachers on AI tools for education, responsible AI usage,
                and guiding students in safe AI adoption. Open to school
                partnerships and government collaborations.
              </p>
            </div>
          </div>
  )
}

export default Programs;