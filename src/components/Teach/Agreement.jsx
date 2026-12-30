import React from 'react'

const Agreement = ({ step, register, errors }) => {
  return (
    <>
        {step === 5 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-ink">Agreement & Submission</h2>
              <p className="mt-1 text-sm text-ink-soft">
                Please confirm the following before submitting your application.
              </p>
            </div>

            <div className="space-y-3">
              {[
                { key: "accurate", label: "I confirm that the information provided is accurate." },
                { key: "instructorAgreement", label: "I agree to the Ejaztech Instructor Agreement." },
                { key: "codeOfConduct", label: "I agree to the Instructor Code of Conduct." },
                { key: "contentOwnership", label: "I agree to the platform's content ownership and copyright policies." },
                { key: "reviewAcknowledgement", label: "I understand that my application is subject to review and approval." },
              ].map((item) => (
                <label key={item.key}
                  className="flex cursor-pointer items-start gap-3 rounded-xl border border-ink-line p-4 transition hover:bg-ink/5">
                  <input type="checkbox"
                    {...register(`agreements.${item.key}`)}
                    className="mt-0.5 h-4 w-4 accent-ink" />
                  <span className="text-sm text-ink-soft">{item.label}</span>
                </label>
              ))}
            </div>
            {Object.keys(errors.agreements || {}).length > 0 && (
  <p className="text-xs text-red-600">Please check all boxes to continue.</p>
)}
          </div>
        )}
    </>
  )
}

export default Agreement;