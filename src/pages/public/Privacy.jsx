import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Database,
  Cookie,
  Share2,
  Lock,
  UserCheck,
  Clock,
  Mail,
  Globe,
  Baby,
  RefreshCw,
} from "lucide-react";
import Footer from "@/components/Footer";
import Hero from "@/components/Privacy/Hero";
import QuickNav from "@/components/Privacy/QuickNav";

const SECTIONS = [
  {
    id: "overview",
    icon: ShieldCheck,
    title: "1. Overview",
    body: [
      "EJAZTECH.AI (\"we\", \"us\", or \"our\") is committed to protecting the privacy of students, instructors, researchers, and visitors who use our learning platform. This Privacy Policy explains what information we collect, how we use it, and the choices you have.",
      "By using the Platform, you consent to the practices described in this policy. If you do not agree, please do not use the Platform.",
    ],
  },
  {
    id: "information-we-collect",
    icon: Database,
    title: "2. Information We Collect",
    body: [
      "Account information: your name, email address, phone number, country, state, city, and profile picture when you register or update your profile.",
      "Instructor application information: professional title, areas of expertise, years of experience, biography, portfolio links, and optional verification documents (such as government-issued ID, certificates, or CV) if you apply to teach.",
      "Learning activity: courses enrolled in, lesson progress, completed modules, quiz results, certificates, Q&A posts, reviews, and ratings.",
      "Payment information: transaction references, amounts, and payment status. Full card details are handled by our payment processors — we do not store raw card numbers.",
      "Technical information: IP address, browser type, device type, and usage logs collected automatically to keep the Platform secure and working properly.",
    ],
  },
  {
    id: "how-we-use",
    icon: UserCheck,
    title: "3. How We Use Your Information",
    body: [
      "To create and manage your account, authenticate you, and provide access to courses and programs.",
      "To process payments, apply promo codes, issue receipts, and manage refunds.",
      "To track lesson progress, personalize your learning experience, and power the AI assistant that knows which lesson you are on.",
      "To review instructor applications, verify qualifications, and administer the instructor dashboard.",
      "To send important service messages (account updates, course changes, security alerts) and, with your consent, occasional updates about programs and research.",
      "To prevent fraud, detect abuse, enforce our Terms of Service, and comply with legal obligations.",
    ],
  },
  {
    id: "cookies",
    icon: Cookie,
    title: "4. Cookies & Local Storage",
    body: [
      "We use cookies and browser local storage to keep you signed in, remember your theme preference (light, dark, or system), and save in-progress forms such as instructor applications.",
      "You can clear cookies and local storage through your browser settings at any time. Doing so may sign you out or reset saved preferences.",
      "We do not use third-party advertising cookies to track you across other websites.",
    ],
  },
  {
    id: "sharing",
    icon: Share2,
    title: "5. When We Share Information",
    body: [
      "With instructors: limited profile information (such as your name and avatar) may be visible in Q&A threads, reviews, and course rosters so instructors can support you.",
      "With service providers: trusted vendors who help us host the Platform, process payments, send email, or monitor security — bound by confidentiality obligations.",
      "With researchers: when you contribute to open datasets or research collaborations, we share only de-identified or aggregated data unless you explicitly agree otherwise.",
      "For legal reasons: when required by law, regulation, court order, or to protect the rights, safety, and property of EJAZTECH.AI, our users, or the public.",
      "We do not sell your personal information to third parties.",
    ],
  },
  {
    id: "instructor-docs",
    icon: Lock,
    title: "6. Verification Documents & Sensitive Data",
    body: [
      "Documents submitted during instructor verification (government-issued ID, professional certificates, CVs) are restricted to authorized review staff only.",
      "We store verification documents securely, limit access on a need-to-know basis, and retain them only as long as necessary for review and legal compliance.",
      "You may request deletion of your verification documents after your application review is complete, subject to any record-keeping obligations.",
    ],
  },
  {
    id: "retention",
    icon: Clock,
    title: "7. Data Retention",
    body: [
      "We retain account and learning records for as long as your account is active and for a reasonable period afterwards to meet legal, accounting, and reporting requirements.",
      "Instructor application drafts saved in your browser remain on your device until you submit the application or clear your browser storage.",
      "When information is no longer needed, we securely delete or anonymize it.",
    ],
  },
  {
    id: "security",
    icon: ShieldCheck,
    title: "8. How We Protect Your Information",
    body: [
      "We use administrative, technical, and physical safeguards — including encrypted connections (HTTPS), access controls, and secure storage — to protect your information.",
      "No method of transmission or storage is 100% secure. While we work hard to protect your data, we cannot guarantee absolute security.",
      "If you believe your account has been compromised, contact us immediately at business@ejaztech.ai.",
    ],
  },
  {
    id: "your-rights",
    icon: UserCheck,
    title: "9. Your Rights & Choices",
    body: [
      "You can access, update, or correct your profile information at any time from your account settings.",
      "You may request a copy of your personal data, ask us to delete it, or object to certain processing by contacting business@ejaztech.ai.",
      "You can opt out of non-essential emails using the unsubscribe link in those messages. Essential service emails (such as payment receipts and security notices) cannot be opted out of while your account is active.",
      "You can close your account at any time; we will process the request in accordance with applicable law and our retention obligations.",
    ],
  },
  {
    id: "children",
    icon: Baby,
    title: "10. Children's Privacy",
    body: [
      "The Platform is not directed to children under 13 (or the minimum age required in your jurisdiction). We do not knowingly collect personal information from children without appropriate consent.",
      "If you believe a child has provided us with personal information, contact us at business@ejaztech.ai and we will take steps to delete it.",
    ],
  },
  {
    id: "international",
    icon: Globe,
    title: "11. International Users",
    body: [
      "EJAZTECH.AI is based in Kano, Nigeria, and our services are designed primarily for learners and educators across Africa and the global AI community.",
      "If you access the Platform from outside Nigeria, your information may be transferred to and processed in Nigeria or other countries where our service providers operate. We take steps to ensure appropriate safeguards are in place.",
    ],
  },
  {
    id: "changes",
    icon: RefreshCw,
    title: "12. Changes to This Policy",
    body: [
      "We may update this Privacy Policy from time to time. When we make material changes, we will revise the \"Last updated\" date and, where appropriate, notify you by email or an in-app notice.",
      "Your continued use of the Platform after changes take effect means you accept the updated policy.",
    ],
  },
  {
    id: "contact",
    icon: Mail,
    title: "13. Contact Us",
    body: [
      "If you have questions, concerns, or requests regarding this Privacy Policy or your personal data, contact us at business@ejaztech.ai. We aim to respond within 1–2 business days.",
    ],
  },
];

const Privacy = () => {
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
            Questions about your privacy?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-ink-soft">
            Reach out to our team and we'll help you access, update, or delete
            your personal data.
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
              to="/terms"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-line bg-surface px-6 py-3 text-sm font-semibold text-ink transition hover:bg-ink/5"
            >
              View Terms of Service
            </Link>
          </div>
        </section>
      </div>
    </div>
    <Footer />
    </>
  );
};

export default Privacy;