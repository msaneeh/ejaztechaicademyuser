import React from 'react'
import { CheckCircle2 } from "lucide-react";

const Stepper = ({ STEPS, step}) => {
  return (
          <div className="mb-8 flex items-center justify-between">
        {STEPS.map((s, idx) => {
          const Icon = s.icon;
          const isActive = s.id === step;
          const isComplete = s.id < step;
          return (
            <React.Fragment key={s.id}>
              <div className="flex flex-col items-center gap-1.5">
                <div className={`flex h-9 w-9 items-center justify-center rounded-full border-2 transition ${
                  isActive ? "border-ink bg-ink text-canvas"
                  : isComplete ? "border-green-500 bg-green-500 text-white"
                  : "border-ink-line bg-surface text-ink-faint"
                }`}>
                  {isComplete ? <CheckCircle2 className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                </div>
                <span className={`hidden text-[10px] font-medium sm:block ${isActive ? "text-ink" : "text-ink-faint"}`}>
                  {s.label}
                </span>
              </div>
              {idx < STEPS.length - 1 && (
                <div className={`mx-1 h-0.5 flex-1 ${s.id < step ? "bg-green-500" : "bg-ink-line"}`} />
              )}
            </React.Fragment>
          );
        })}
      </div>
  )
}

export default Stepper;