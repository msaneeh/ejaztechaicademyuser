import React from 'react'

// Components 
import FileField from './FileField'
import Field from './Field'

const Verification = ({ 
    step, 
    errors, 
    watch, 
    handleDocFile, 
    setValue,
    register,
    inputBase
}) => {
  return (
    <>        
        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-ink">Verification & Supporting Documents</h2>
              <p className="mt-1 text-sm text-ink-soft">
                These are optional for the initial version — you may be asked for more during review.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <FileField label="Government-issued ID" file={watch("governmentId")}
                onFile={(f) => handleDocFile("governmentId", f)}
                onRemove={() => setValue("governmentId", null)} />
              <FileField label="Professional Certificate" file={watch("certificate")}
                onFile={(f) => handleDocFile("certificate", f)}
                onRemove={() => setValue("certificate", null)} />
              <FileField label="CV / Resume (PDF)" file={watch("resume")}
                accept="application/pdf"
                onFile={(f) => handleDocFile("resume", f)}
                onRemove={() => setValue("resume", null)} />
            </div>

            <Field label="Teaching Portfolio URL" error={errors.teachingPortfolio?.message}>
              <input type="url" {...register("teachingPortfolio")}
                placeholder="https://..." className={inputBase} />
            </Field>

            <Field label="Supporting Work Samples" error={errors.workSamples?.message}>
              <input type="url" {...register("workSamples")}
                placeholder="https://..." className={inputBase} />
            </Field>
          </div>
        )}
    </>
  )
}

export default Verification