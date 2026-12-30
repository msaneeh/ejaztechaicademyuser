import React from 'react'

const QuickNav = ({ SECTIONS }) => {
  return (
    <>
        <section className="rounded-2xl border border-ink-line bg-surface p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
            On this page
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="rounded-full border border-ink-line bg-canvas px-3 py-1 text-xs text-ink-soft transition hover:border-ink/30 hover:text-ink"
              >
                {s.title.replace(/^\d+\.\s*/, "")}
              </a>
            ))}
          </div>
        </section>
    </>
  )
}

export default QuickNav;