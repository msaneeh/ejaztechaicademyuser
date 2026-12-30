import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  XCircle,
  Award,
  Mail
} from "lucide-react";

// Components
import Hero from "@/components/Verify/Hero";
import VerificationForm from "@/components/Verify/VerificationForm";
import InfoCard from "@/components/Verify/InfoCard";
import Valid from "@/components/Verify/Valid";
import Invalid from "@/components/Verify/Invalid";

// Mock 
const MOCK_CERTIFICATES = {
  "EJZ-2026-0001": {
    id: "EJZ-2026-0001",
    studentName: "Aisha Muhammad",
    courseTitle: "AI Mentorship Program — Zero to Hero (Cohort 4)",
    instructor: "EJAZTECH.AI Faculty",
    issuedDate: "November 20, 2026",
    duration: "16 weeks · 120 hours",
    grade: "Distinction",
    status: "valid",
  },
  "EJZ-2026-0042": {
    id: "EJZ-2026-0042",
    studentName: "Ibrahim Tijjani",
    courseTitle: "Deep Learning & Neural Networks",
    instructor: "Dr. M. Makwashi",
    issuedDate: "October 12, 2026",
    duration: "8 weeks · 60 hours",
    grade: "Pass",
    status: "valid",
  },
  "EJZ-2025-0107": {
    id: "EJZ-2025-0107",
    studentName: "Fatima Sani",
    courseTitle: "Frontend Development with React",
    instructor: "Eng. A. Abdulsalam",
    issuedDate: "July 4, 2025",
    duration: "10 weeks · 75 hours",
    grade: "Merit",
    status: "valid",
  },
};

const Verify = () => {
  const navigate = useNavigate();

  const [certId, setCertId] = useState("");
  const [result, setResult] = useState(null); // null | { status: "valid" | "invalid", data? }
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleBack = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate("/");
  };

  const handleVerify = async (e) => {
    e?.preventDefault();
    const id = certId.trim().toUpperCase();
    if (!id) {
      setError("Please enter a certificate ID.");
      return;
    }

    setError("");
    setResult(null);
    setIsSearching(true);

    // Simulate lookup — replace with API: GET /api/certificates/verify?code=...
    await new Promise((r) => setTimeout(r, 800));

    const found = MOCK_CERTIFICATES[id];
    setIsSearching(false);

    if (found) {
      setResult({ status: "valid", data: found });
    } else {
      setResult({ status: "invalid" });
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result?.data?.id || "");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const handleReset = () => {
    setCertId("");
    setResult(null);
    setError("");
  };

  return (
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
        {/* ---------------- Hero---------------- */}
        <Hero />

        {/* ---------------- Verification form ---------------- */}
        <section className="rounded-2xl border border-ink-line bg-surface p-6 sm:p-8">
          <VerificationForm certId={certId} error={error} handleVerify={handleVerify} setCertId={setCertId} setError={setError} isSearching={isSearching} />
        </section>

        {/* ---------------- Result: valid ---------------- */}
        <Valid result={result} handleCopy={handleCopy} handleReset={handleReset} copied={copied}/>

        {/* ---------------- Result: invalid ---------------- */}
        <Invalid result={result} handleReset={handleReset} />

        {/* ---------------- Info cards ---------------- */}
        <section className="grid gap-4 sm:grid-cols-3">
          <InfoCard
            icon={ShieldCheck}
            title="Tamper-proof IDs"
            desc="Every certificate has a unique ID stored in our registry."
          />
          <InfoCard
            icon={Award}
            title="Verifiable credentials"
            desc="Employers and institutions can confirm authenticity instantly."
          />
          <InfoCard
            icon={Mail}
            title="Need help?"
            desc="Contact education@ejaztech.ai if you have verification issues."
          />
        </section>

        {/* ---------------- Footer CTA ---------------- */}
        <section className="rounded-3xl border border-ink-line bg-surface px-6 py-10 text-center sm:px-10">
          <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
            Want to earn an EJAZTECH.AI certificate?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-ink-soft">
            Explore our courses and mentorship programs to start learning today.
          </p>
          <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Link
              to="/courses"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-canvas transition hover:opacity-90"
            >
              Explore Courses
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/programs"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-line bg-surface px-6 py-3 text-sm font-semibold text-ink transition hover:bg-ink/5"
            >
              View Programs
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};


export default Verify;