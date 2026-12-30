import React from 'react'
import { ArrowLeft, ArrowRight, Loader2, } from "lucide-react";


const Navigation = ({ step, handleExit, handleBack, handleNext, isSubmitting }) => {
  return (
    <>        
        <div className="mt-8 flex items-center justify-between border-t border-ink-line pt-6">
          {step === 1 ? (
            <button type="button" onClick={handleExit}
              className="inline-flex items-center gap-2 rounded-full border border-ink-line px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-ink/5">
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
          ) : (
            <button type="button" onClick={handleBack}
              className="inline-flex items-center gap-2 rounded-full border border-ink-line px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-ink/5">
              <ArrowLeft className="h-4 w-4" />
              Previous
            </button>
          )}

          {step < 5 ? (
            <button type="button" onClick={handleNext}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-2.5 text-sm font-medium text-canvas transition hover:opacity-90">
              Next
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button type="submit" disabled={isSubmitting}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-2.5 text-sm font-medium text-canvas transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60">
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Submit Application"
              )}
            </button>
          )}
        </div>
    </>
  )
}

export default Navigation;