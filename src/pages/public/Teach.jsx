import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  User, Briefcase, GraduationCap, FileCheck2, ClipboardCheck,
  CheckCircle2, ArrowLeft, Clock,
} from "lucide-react";

import {
  COUNTRIES, NIGERIAN_STATES, GENDERS, EXPERTISE_OPTIONS,
  EXPERIENCE_OPTIONS, QUALIFICATION_OPTIONS, TEACH_TOPICS,
  CATEGORIES, TEACHING_EXPERIENCE,
} from "@/mockData/teach";

import Header from "@/components/Teach/Header";
import Stepper from "@/components/Teach/Stepper";
import Personal from "@/components/Teach/Personal";
import Professional from "@/components/Teach/Professional";
import Teaching from "@/components/Teach/Teaching";
import Verification from "@/components/Teach/Verification";
import Agreement from "@/components/Teach/Agreement";
import Navigation from "@/components/Teach/Navigation";

const inputBase =
  "h-10 w-full rounded-xl border border-ink-line bg-background px-4 text-sm text-ink outline-none focus:border-ink/30 focus:ring-2 focus:ring-ink/5";
const textareaBase =
  "w-full resize-none rounded-xl border border-ink-line bg-background p-4 text-sm text-ink outline-none focus:border-ink/30 focus:ring-2 focus:ring-ink/5";
const selectBase = inputBase + " appearance-none";

const STORAGE_KEY = "ejaztech_instructor_application";

/* ------------------------- Zod Schemas ------------------------- */
const emailRegex = /^\S+@\S+\.\S+$/;

const personalSchema = z.object({
  avatar: z.any().refine((v) => Boolean(v?.name), "Profile picture is required."),
  firstName: z.string().min(1, "First name is required."),
  lastName: z.string().min(1, "Last name is required."),
  email: z.string().min(1, "Email is required.").regex(emailRegex, "Enter a valid email."),
  phone: z.string().min(1, "Phone number is required."),
  country: z.string().min(1, "Country is required."),
  state: z.string().min(1, "State is required."),
  city: z.string().optional(),
  gender: z.string().optional(),
});

const professionalSchema = z.object({
  professionalTitle: z.string().min(1, "Professional title is required."),
  expertise: z.array(z.string()).min(1, "Select at least one area of expertise."),
  yearsOfExperience: z.string().min(1, "Years of experience is required."),
  currentOccupation: z.string().optional(),
  qualification: z.string().optional(),
  institution: z.string().optional(),
  bio: z.string().min(1, "Professional biography is required."),
  linkedin: z.string().url("Enter a valid URL").or(z.literal("")).optional(),
  portfolio: z.string().url("Enter a valid URL").or(z.literal("")).optional(),
  github: z.string().url("Enter a valid URL").or(z.literal("")).optional(),
});

const teachingSchema = z.object({
  teachTopics: z.array(z.string()).min(1, "Select at least one topic."),
  preferredCategory: z.string().min(1, "Preferred category is required."),
  teachingExperience: z.string().min(1, "Teaching experience is required."),
  taughtOnline: z.string().min(1, "Please answer this question."),
  whyTeach: z.string().min(1, "This field is required."),
  teachingApproach: z.string().min(1, "This field is required."),
  introVideo: z.string().url("Enter a valid URL").or(z.literal("")).optional(),
});

const verificationSchema = z.object({
  governmentId: z.any().optional(),
  certificate: z.any().optional(),
  resume: z.any().optional(),
  teachingPortfolio: z.string().url("Enter a valid URL").or(z.literal("")).optional(),
  workSamples: z.string().url("Enter a valid URL").or(z.literal("")).optional(),
});

/* ✅ FIXED: nested under `agreements` to match register("agreements.xxx") */
const agreementSchema = z.object({
  agreements: z.object({
    accurate: z.literal(true, { errorMap: () => ({ message: "Required" }) }),
    instructorAgreement: z.literal(true, { errorMap: () => ({ message: "Required" }) }),
    codeOfConduct: z.literal(true, { errorMap: () => ({ message: "Required" }) }),
    contentOwnership: z.literal(true, { errorMap: () => ({ message: "Required" }) }),
    reviewAcknowledgement: z.literal(true, { errorMap: () => ({ message: "Required" }) }),
  }),
});

const fullSchema = personalSchema
  .merge(professionalSchema)
  .merge(teachingSchema)
  .merge(verificationSchema)
  .merge(agreementSchema);

const STEP_FIELDS = {
  1: ["avatar","firstName","lastName","email","phone","country","state","city","gender"],
  2: ["professionalTitle","expertise","yearsOfExperience","currentOccupation","qualification","institution","bio","linkedin","portfolio","github"],
  3: ["teachTopics","preferredCategory","teachingExperience","taughtOnline","whyTeach","teachingApproach","introVideo"],
  4: ["governmentId","certificate","resume","teachingPortfolio","workSamples"],
  5: ["agreements"],
};

const STEPS = [
  { id: 1, label: "Personal", icon: User },
  { id: 2, label: "Professional", icon: Briefcase },
  { id: 3, label: "Teaching", icon: GraduationCap },
  { id: 4, label: "Verification", icon: FileCheck2 },
  { id: 5, label: "Agreement", icon: ClipboardCheck },
];

const INITIAL_FORM = {
  avatar: null, firstName: "", lastName: "", email: "", phone: "",
  country: "Nigeria", state: "", city: "", gender: "",
  professionalTitle: "", expertise: [], yearsOfExperience: "",
  currentOccupation: "", qualification: "", institution: "", bio: "",
  linkedin: "", portfolio: "", github: "",
  teachTopics: [], preferredCategory: "", teachingExperience: "",
  taughtOnline: "", whyTeach: "", teachingApproach: "", introVideo: "",
  governmentId: null, certificate: null, resume: null,
  teachingPortfolio: "", workSamples: "",
  agreements: {
    accurate: false, instructorAgreement: false, codeOfConduct: false,
    contentOwnership: false, reviewAcknowledgement: false,
  },
};

const Teach = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const {
    register, handleSubmit, watch, setValue, getValues, trigger, reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(fullSchema),
    defaultValues: INITIAL_FORM,
    mode: "onSubmit",
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        reset({
          ...INITIAL_FORM,
          ...parsed,
          agreements: { ...INITIAL_FORM.agreements, ...(parsed.agreements || {}) },
        });
      }
    } catch {}
  }, [reset]);

  const formValues = watch();
  useEffect(() => {
    if (submitted) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formValues));
    } catch {}
  }, [formValues, submitted]);

  const toggleArray = (field, value) => {
    const current = getValues(field) || [];
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    setValue(field, next, { shouldValidate: true });
  };

  const handleAvatarFile = (file) => {
    if (!file) return;
    setValue(
      "avatar",
      { name: file.name, size: file.size, preview: URL.createObjectURL(file) },
      { shouldValidate: true }
    );
  };

  const handleDocFile = (field, file) => {
    if (!file) return;
    setValue(field, { name: file.name, size: file.size, type: file.type });
  };

  const handleNext = async () => {
    const valid = await trigger(STEP_FIELDS[step]);
    if (!valid) return;
    setStep((s) => Math.min(s + 1, 5));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => {
    setStep((s) => Math.max(s - 1, 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleExit = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate("/");
  };

  const onSubmit = async (values) => {
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 900));
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
    setIsSubmitting(false);
    setSubmitted(true);
  };

  const avatarVal = watch("avatar");
  const expertiseVal = watch("expertise") || [];
  const teachTopicsVal = watch("teachTopics") || [];
  const taughtOnlineVal = watch("taughtOnline");

  if (submitted) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center px-4 text-center">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600">
          <CheckCircle2 className="h-10 w-10" />
        </div>
        <h1 className="text-2xl font-bold text-ink sm:text-3xl">Application Submitted!</h1>
        <p className="mt-2 text-sm text-ink-soft">
          Thank you for applying to become an instructor on Ejaztech. Our team
          will review your application and get back to you.
        </p>
        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-medium text-amber-700">
          <Clock className="h-4 w-4" />
          Status: Pending Review
        </div>
        <p className="mt-6 text-xs text-ink-faint">You'll be notified once a decision has been made.</p>
        <button type="button" onClick={handleExit}
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-ink-line px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-ink/5">
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <Header onBack={handleExit} backLabel="Back to Home" />

      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Become an Instructor
        </h1>
        <p className="mt-1 text-sm text-ink-soft">
          Step {step} of 5 — {STEPS[step - 1].label} Information
        </p>
      </div>

      <Stepper STEPS={STEPS} step={step} />

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="rounded-2xl border border-ink-line bg-surface p-6 sm:p-8">
        <Personal
          step={step} avatarVal={avatarVal} errors={errors}
          handleAvatarFile={handleAvatarFile} register={register}
          inputBase={inputBase} selectBase={selectBase}
          COUNTRIES={COUNTRIES} NIGERIAN_STATES={NIGERIAN_STATES} GENDERS={GENDERS}
        />

        <Professional
          EXPERTISE_OPTIONS={EXPERTISE_OPTIONS}
          EXPERIENCE_OPTIONS={EXPERIENCE_OPTIONS}
          errors={errors} step={step} register={register}
          inputBase={inputBase} expertiseVal={expertiseVal}
          selectBase={selectBase} QUALIFICATION_OPTIONS={QUALIFICATION_OPTIONS}
          textareaBase={textareaBase} toggleArray={toggleArray}
        />

        <Teaching
          step={step} TEACH_TOPICS={TEACH_TOPICS}
          TEACHING_EXPERIENCE={TEACHING_EXPERIENCE} errors={errors}
          teachTopicsVal={teachTopicsVal} register={register}
          inputBase={inputBase} selectBase={selectBase}
          CATEGORIES={CATEGORIES} textareaBase={textareaBase}
          toggleArray={toggleArray} setValue={setValue}
          taughtOnlineVal={taughtOnlineVal}
        />

        <Verification
          step={step} errors={errors} watch={watch}
          handleDocFile={handleDocFile} setValue={setValue}
          register={register} inputBase={inputBase}
        />

        <Agreement step={step} register={register} errors={errors} />

        {/* ✅ FIXED: pass isSubmitting */}
        <Navigation
          step={step}
          handleBack={handleBack}
          handleNext={handleNext}
          handleExit={handleExit}
          isSubmitting={isSubmitting}
        />
      </form>
    </div>
  );
};

export default Teach;