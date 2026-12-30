import React from 'react'

// Components
import Field from './Field';

const Teaching = ({ 
    step, 
    TEACH_TOPICS, 
    TEACHING_EXPERIENCE, 
    teachTopicsVal, 
    errors,
    register,
    inputBase,
    selectBase,
    CATEGORIES,
    taughtOnlineVal,
    textareaBase,
    toggleArray,
    setValue
}) => {
  return (
    <>        
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-ink">Teaching Information</h2>
              <p className="mt-1 text-sm text-ink-soft">
                Tell us what you'd like to teach and how you approach teaching.
              </p>
            </div>

            <Field label="What do you want to teach?" error={errors.teachTopics?.message} required>
              <div className="flex flex-wrap gap-2">
                {TEACH_TOPICS.map((opt) => {
                  const active = teachTopicsVal.includes(opt);
                  return (
                    <button key={opt} type="button"
                      onClick={() => toggleArray("teachTopics", opt)}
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
              <Field label="Preferred Teaching Category" error={errors.preferredCategory?.message} required>
                <select {...register("preferredCategory")} className={selectBase}>
                  <option value="">Select</option>
                  {CATEGORIES.map((c) => (<option key={c} value={c}>{c}</option>))}
                </select>
              </Field>
              <Field label="Teaching Experience" error={errors.teachingExperience?.message} required>
                <select {...register("teachingExperience")} className={selectBase}>
                  <option value="">Select</option>
                  {TEACHING_EXPERIENCE.map((o) => (<option key={o} value={o}>{o}</option>))}
                </select>
              </Field>
            </div>

            <Field label="Have you taught online before?" error={errors.taughtOnline?.message} required>
              <div className="flex gap-3">
                {["Yes", "No"].map((opt) => (
                  <button key={opt} type="button"
                    onClick={() => setValue("taughtOnline", opt, { shouldValidate: true })}
                    className={`rounded-xl border px-6 py-2 text-sm font-medium transition ${
                      taughtOnlineVal === opt ? "border-ink bg-ink text-canvas"
                      : "border-ink-line bg-surface text-ink-soft hover:border-ink/30"
                    }`}>
                    {opt}
                  </button>
                ))}
              </div>
            </Field>

            <Field label="Why do you want to teach on Ejaztech?" error={errors.whyTeach?.message} required>
              <textarea rows={3} {...register("whyTeach")} className={textareaBase} />
            </Field>

            <Field label="Teaching Approach" error={errors.teachingApproach?.message} required>
              <textarea rows={3} {...register("teachingApproach")} className={textareaBase} />
            </Field>

            <Field label="Introductory Video" error={errors.introVideo?.message}>
              <input type="url" {...register("introVideo")}
                placeholder="Paste a link to your intro video (optional)" className={inputBase} />
            </Field>
          </div>
        )}
    </>
  )
}

export default Teaching;