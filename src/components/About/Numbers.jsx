import React from 'react'

const Numbers = ({ STATS }) => {
  return (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center justify-center rounded-2xl border border-ink-line bg-surface p-5 text-center"
              >
                <p className="text-2xl font-bold text-ink sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs leading-snug text-ink-faint">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
  )
}

export default Numbers;