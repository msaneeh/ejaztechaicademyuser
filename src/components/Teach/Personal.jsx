import React from 'react'
import { User, Camera } from "lucide-react";
// Compoents 
import Field from './Field';

const Personal = ({ 
    step, 
    avatarVal, 
    errors, 
    handleAvatarFile, 
    register, 
    inputBase,
    selectBase,
    COUNTRIES,
    NIGERIAN_STATES,
    GENDERS
 }) => {
  return (
    <>{step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-ink">Personal Information</h2>
              <p className="mt-1 text-sm text-ink-soft">Tell us a little about yourself.</p>
            </div>

            <Field label="Profile Picture" error={errors.avatar?.message} required>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-2 border-ink-line bg-canvas">
                    {avatarVal?.preview ? (
                      <img src={avatarVal.preview} alt="Profile preview" className="h-full w-full object-cover" />
                    ) : (
                      <User className="h-8 w-8 text-ink-faint" />
                    )}
                  </div>
                  <label className="absolute bottom-0 right-0 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-ink-line bg-surface text-ink-soft shadow-sm transition hover:bg-ink/5">
                    <Camera className="h-3.5 w-3.5" />
                    <input type="file" accept="image/*" className="hidden"
                      onChange={(e) => handleAvatarFile(e.target.files?.[0])} />
                  </label>
                </div>
                <div className="text-xs text-ink-faint">
                  <p>JPG, PNG or WEBP. Max 5MB.</p>
                  {avatarVal?.name && (
                    <p className="mt-1 text-ink-soft">Selected: {avatarVal.name}</p>
                  )}
                </div>
              </div>
            </Field>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="First Name" error={errors.firstName?.message} required>
                <input type="text" {...register("firstName")} className={inputBase} />
              </Field>
              <Field label="Last Name" error={errors.lastName?.message} required>
                <input type="text" {...register("lastName")} className={inputBase} />
              </Field>
              <Field label="Email Address" error={errors.email?.message} required>
                <input type="email" {...register("email")} className={inputBase} />
              </Field>
              <Field label="Phone Number" error={errors.phone?.message} required>
                <input type="tel" {...register("phone")} className={inputBase} />
              </Field>
              <Field label="Country" error={errors.country?.message} required>
                <select {...register("country")} className={selectBase}>
                  {COUNTRIES.map((c) => (<option key={c} value={c}>{c}</option>))}
                </select>
              </Field>
              <Field label="State" error={errors.state?.message} required>
                <select {...register("state")} className={selectBase}>
                  <option value="">Select state</option>
                  {NIGERIAN_STATES.map((s) => (<option key={s} value={s}>{s}</option>))}
                </select>
              </Field>
              <Field label="City" error={errors.city?.message}>
                <input type="text" {...register("city")} className={inputBase} />
              </Field>
              <Field label="Gender" error={errors.gender?.message}>
                <select {...register("gender")} className={selectBase}>
                  <option value="">Select</option>
                  {GENDERS.map((g) => (<option key={g} value={g}>{g}</option>))}
                </select>
              </Field>
            </div>
          </div>
        )}
    </>
  )
}

export default Personal;