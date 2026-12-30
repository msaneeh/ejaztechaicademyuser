import React from 'react'

// Components
import Field from './Field';

const Professional = ({ 
    EXPERTISE_OPTIONS, 
    errors, 
    EXPERIENCE_OPTIONS,
    step,
    register,
    inputBase,
    expertiseVal,
    selectBase,
    QUALIFICATION_OPTIONS,
    textareaBase,
    toggleArray
}) => {
  return (
    <>        
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-ink">Professional Information</h2>
              <p className="mt-1 text-sm text-ink-soft">Help us understand your professional background.</p>
            </div>

            <Field label="Professional Title" error={errors.professionalTitle?.message} required>
              <input type="text" {...register("professionalTitle")}
                placeholder="e.g. Full-Stack Software Engineer" className={inputBase} />
            </Field>

            <Field label="Area of Expertise" error={errors.expertise?.message} required>
              <div className="flex flex-wrap gap-2">
                {EXPERTISE_OPTIONS.map((opt) => {
                  const active = expertiseVal.includes(opt);
                  return (
                    <button key={opt} type="button"
                      onClick={() => toggleArray("expertise", opt)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                        active ? "border-ink bg-ink text-canvas"
                        : "border-ink-line bg-surface text-ink-soft hover:border-ink/30"
                      }`}>
                      {opt}
                    </button>
                  );
                })}
              </div>
            </Field>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Years of Experience" error={errors.yearsOfExperience?.message} required>
                <select {...register("yearsOfExperience")} className={selectBase}>
                  <option value="">Select</option>
                  {EXPERIENCE_OPTIONS.map((o) => (<option key={o} value={o}>{o}</option>))}
                </select>
              </Field>
              <Field label="Current Occupation" error={errors.currentOccupation?.message}>
                <input type="text" {...register("currentOccupation")} className={inputBase} />
              </Field>
              <Field label="Educational Qualification" error={errors.qualification?.message}>
                <select {...register("qualification")} className={selectBase}>
                  <option value="">Select</option>
                  {QUALIFICATION_OPTIONS.map((o) => (<option key={o} value={o}>{o}</option>))}
                </select>
              </Field>
              <Field label="Institution Attended" error={errors.institution?.message}>
                <input type="text" {...register("institution")} className={inputBase} />
              </Field>
            </div>

            <Field label="Professional Biography" error={errors.bio?.message} required>
              <textarea rows={4} {...register("bio")}
                placeholder="A short introduction explaining your background, experience and professional interests."
                className={textareaBase} />
            </Field>

            <div className="grid gap-5 sm:grid-cols-3">
              <Field label="LinkedIn Profile" error={errors.linkedin?.message}>
                <input type="url" {...register("linkedin")}
                  placeholder="https://linkedin.com/in/..." className={inputBase} />
              </Field>
              <Field label="Portfolio Website" error={errors.portfolio?.message}>
                <input type="url" {...register("portfolio")}
                  placeholder="https://..." className={inputBase} />
              </Field>
              <Field label="GitHub Profile" error={errors.github?.message}>
                <input type="url" {...register("github")}
                  placeholder="https://github.com/..." className={inputBase} />
              </Field>
            </div>
          </div>
        )}
    </>
  )
}

export default Professional;