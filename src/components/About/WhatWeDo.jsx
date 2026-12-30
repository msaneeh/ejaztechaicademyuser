import React from 'react'

const WhatWeDo = ({ CAPABILITIES }) => {
  return (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="flex h-full flex-col rounded-2xl border border-ink-line bg-surface p-5 transition hover:border-ink/20"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink/5 text-ink">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-ink">
                    {cap.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
                    {cap.desc}
                  </p>
                </div>
              );
            })}
          </div>
  )
}

export default WhatWeDo;