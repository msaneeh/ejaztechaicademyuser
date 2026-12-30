import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  FileText,
  ShieldCheck,
  Copyright,
  GraduationCap,
  CreditCard,
  UserCheck,
  AlertTriangle,
  Mail
} from "lucide-react";
import Footer from "@/components/Footer";
import Hero from "@/components/Terms/Hero";
import QuickNav from "@/components/Terms/QuickNav";

const SECTIONS = [
  {
    id: "acceptance",
    icon: FileText,
    title: "1. Acceptance of Terms",
    body: [
      "By accessing or using the EJAZTECH.AI E-Learning Platform (\"the Platform\"), you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you must not use the Platform.",
      "We may update these Terms from time to time. When we do, we will revise the \"Last updated\" date at the top of this page. Continued use of the Platform after changes constitutes acceptance of the revised Terms.",
    ],
  },
  {
    id: "accounts",
    icon: UserCheck,
    title: "2. Accounts & Eligibility",
    body: [
      "You must provide accurate, current, and complete information when creating an account. You are responsible for maintaining the confidentiality of your login credentials and for all activities that occur under your account.",
      "You must be at least 13 years old — or the minimum age required in your jurisdiction — to use the Platform. If you are under the age of majority, you confirm that you have permission from a parent or legal guardian.",
      "We reserve the right to suspend or terminate accounts that violate these Terms, engage in fraudulent activity, or misuse the Platform.",
    ],
  },
  {
    id: "courses",
    icon: GraduationCap,
    title: "3. Courses, Programs & Access",
    body: [
      "Enrolling in a course or mentorship program grants you a personal, non-transferable, non-exclusive license to access the course materials for your own learning.",
      "Access to a course is granted upon successful payment and remains active for the duration specified on the course page. Cohort-based programs (such as the AI Mentorship Program) follow the schedule communicated at enrollment.",
      "We may add, update, or retire courses and features at any time. We will make reasonable efforts to notify enrolled learners of significant changes.",
    ],
  },
  {
    id: "payments",
    icon: CreditCard,
    title: "4. Payments, Promo Codes & Refunds",
    body: [
      "Course and program fees are displayed on the Platform in Nigerian Naira (₦) unless otherwise stated. You agree to pay all applicable fees and any taxes required by law.",
      "Promo codes are subject to availability, may expire, and cannot be combined unless explicitly stated. Discounts are applied at checkout and validated on our servers — the amount charged is the final discounted total.",
      "Refund eligibility is determined on a case-by-case basis and depends on the course or program. Because digital content is delivered immediately upon enrollment, refunds may be limited once course materials have been accessed. Contact business@ejaztech.ai for refund requests.",
    ],
  },
  {
    id: "conduct",
    icon: ShieldCheck,
    title: "5. Acceptable Use & Code of Conduct",
    body: [
      "You agree not to use the Platform to upload, share, or transmit content that is unlawful, harmful, abusive, harassing, defamatory, or infringing on the rights of others.",
      "Q&A threads, reviews, and community features must be used respectfully. You may not post spam, solicit personal information, or impersonate another person or organization.",
      "You may not attempt to gain unauthorized access to other users' accounts, the Platform's systems, or any data not intended for you. Automated scraping, reverse engineering, or circumventing security controls is prohibited.",
    ],
  },
  {
    id: "ownership",
    icon: Copyright,
    title: "6. Content Ownership & Intellectual Property",
    body: [
      "All course videos, lessons, notes, datasets, code samples, and other materials on the Platform are owned by EJAZTECH.AI or its instructors and are protected by copyright and other intellectual property laws.",
      "Unless a course explicitly states otherwise, you may not redistribute, resell, re-upload, or publicly share course materials. You may use code samples and datasets for personal learning and research, subject to any license terms attached to those resources.",
      "If you submit feedback, reviews, or questions, you grant us a non-exclusive, royalty-free license to use that content to operate and improve the Platform.",
    ],
  },
  {
    id: "instructors",
    icon: GraduationCap,
    title: "7. Instructors & Applications",
    body: [
      "Becoming an instructor requires submitting an application and passing a review process. Submitting an application does not guarantee approval.",
      "Approved instructors agree to the separate Instructor Agreement and Instructor Code of Conduct. Instructors retain ownership of their original course content but grant EJAZTECH.AI a license to host, distribute, and market it on the Platform.",
      "We may request verification documents (such as government-issued ID, certificates, or CVs) during review. These documents are handled confidentially and retained only as long as necessary.",
    ],
  },
  {
    id: "termination",
    icon: AlertTriangle,
    title: "8. Suspension & Termination",
    body: [
      "We may suspend or terminate your access to the Platform if you breach these Terms, fail to pay applicable fees, or if we are required to do so by law.",
      "If your account is terminated for a breach, you may lose access to courses you have enrolled in without a refund. You may close your account at any time by contacting us.",
    ],
  },
  {
    id: "disclaimer",
    icon: AlertTriangle,
    title: "9. Disclaimers & Limitation of Liability",
    body: [
      "The Platform and its content are provided \"as is\" and \"as available\" without warranties of any kind, whether express or implied. We do not guarantee that the Platform will be uninterrupted, error-free, or secure.",
      "Educational content is provided for learning purposes and does not constitute professional, legal, or financial advice. You are responsible for how you apply what you learn.",
      "To the fullest extent permitted by law, EJAZTECH.AI is not liable for any indirect, incidental, special, or consequential damages arising from your use of the Platform.",
    ],
  },
  {
    id: "contact",
    icon: Mail,
    title: "10. Contact Us",
    body: [
      "If you have questions about these Terms or need to report a violation, reach out to us at business@ejaztech.ai. We aim to respond within 1–2 business days.",
    ],
  },
];

const Terms = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate("/");
  };

  return (
    <>
    <div className="mx-auto w-full max-w-4xl px-4 pb-16 sm:px-6 lg:px-8">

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

      <div className="space-y-12">
        {/* ---------------- Hero ---------------- */}
        <Hero />

        {/* ---------------- Quick nav ---------------- */}
        <QuickNav SECTIONS={SECTIONS} />

        {/* ---------------- Sections ---------------- */}
        <div className="space-y-6">
          {SECTIONS.map((section) => {
            const Icon = section.icon;
            return (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 rounded-2xl border border-ink-line bg-surface p-6 sm:p-8"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink/5 text-ink">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="text-lg font-semibold tracking-tight text-ink">
                    {section.title}
                  </h2>
                </div>

                <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink-soft">
                  {section.body.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* ---------------- Footer CTA ---------------- */}
        <section className="rounded-3xl border border-ink-line bg-surface px-6 py-10 text-center sm:px-10">
          <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
            Have questions about our terms?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-ink-soft">
            Reach out to our team and we'll be happy to clarify anything.
          </p>
          <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-canvas transition hover:opacity-90"
            >
              Contact Us
              <ArrowRight className="h-4 w-4" />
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

export default Terms;