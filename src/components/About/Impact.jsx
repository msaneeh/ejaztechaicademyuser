import React from 'react'

const Impact = ({ IMPACT }) => {
  return (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {IMPACT.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex h-full flex-col rounded-2xl border border-ink-line bg-surface p-5"
                >
                  <div className="flex items-center gap-2 text-ink">
                    <Icon className="h-4 w-4 shrink-0" />
                    <h3 className="text-sm font-semibold">{item.title}</h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-ink-soft">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
  )
}

export default Impact;