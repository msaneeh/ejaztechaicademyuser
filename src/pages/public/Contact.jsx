import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Mail,
  MessageCircle,
} from "lucide-react";
import Hero from "@/components/Contact/Hero";
import ContactInfo from "@/components/Contact/ContactInfo";
import ContactForm from "@/components/Contact/ContactForm";
import Footer from "@/components/Footer";

const CONTACT_CHANNELS = [
  {
    icon: Mail,
    label: "General & Business",
    value: "business@ejaztech.ai",
    href: "mailto:business@ejaztech.ai",
  },
  {
    icon: Mail,
    label: "Research",
    value: "research@ejaztech.ai",
    href: "mailto:research@ejaztech.ai",
  },
  {
    icon: Mail,
    label: "Education",
    value: "education@ejaztech.ai",
    href: "mailto:education@ejaztech.ai",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp Community",
    value: "Join the community",
    href: "https://wa.me/",
  },
];

const SUBJECTS = [
  "General Inquiry",
  "Mentorship Program",
  "Research Collaboration",
  "Partnership / Sponsorship",
  "Speaking / Outreach",
  "Other",
];

const Contact = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleBack = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate("/");
  };

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Your name is required.";
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email))
      e.email = "Enter a valid email address.";
    if (!form.subject) e.subject = "Please choose a subject.";
    if (!form.message.trim()) e.message = "Please write a message.";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const eObj = validate();
    if (Object.keys(eObj).length > 0) {
      setErrors(eObj);
      return;
    }

    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 900));
    setIsSubmitting(false);
    setSubmitted(true);
  };

  const inputBase =
    "h-10 w-full rounded-xl border border-ink-line bg-background px-4 text-sm text-ink outline-none focus:border-ink/30 focus:ring-2 focus:ring-ink/5";
  const textareaBase =
    "w-full resize-none rounded-xl border border-ink-line bg-background p-4 text-sm text-ink outline-none focus:border-ink/30 focus:ring-2 focus:ring-ink/5";

  return (
    <>
    <div className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
      {/* Back button */}
      <div className="py-6">
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex items-center gap-2 rounded-full border border-ink-line bg-surface px-4 py-2 text-sm font-medium text-ink shadow-sm transition hover:bg-ink/5"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </button>
      </div>

      <div className="space-y-16 sm:space-y-20">
        {/* ---------------- Hero ---------------- */}
        <Hero />

        <div className="grid gap-8 lg:grid-cols-5">
          {/* ---------------- Contact info ---------------- */}
          <ContactInfo CONTACT_CHANNELS={CONTACT_CHANNELS} />

          {/* ---------------- Contact form ---------------- */}
          <ContactForm 
          submitted={submitted} 
          setSubmitted={setSubmitted} 
          handleSubmit={handleSubmit} 
          inputBase={inputBase}
          errors={errors}
          isSubmitting={isSubmitting}
          textareaBase={textareaBase}
          form={form}
          SUBJECTS={SUBJECTS}
          update={update}
          />
        </div>

        {/* ---------------- CTA ---------------- */}
        <section className="rounded-3xl border border-ink-line bg-surface px-6 py-12 text-center sm:px-10">
          <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Prefer to explore first?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">
            Learn about our programs, research, and open datasets.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-canvas transition hover:opacity-90"
            >
              View Programs
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-line bg-surface px-6 py-3 text-sm font-semibold text-ink transition hover:bg-ink/5"
            >
              About Ejaztech
            </Link>
          </div>
        </section>
      </div>
    </div>
    <Footer />
    </>
  );
};

export default Contact;