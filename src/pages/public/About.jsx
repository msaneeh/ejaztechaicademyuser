import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Database,
  Tags,
  Cpu,
  Gauge,
  Lightbulb,
  FlaskConical,
  GraduationCap,
  Users,
  Megaphone,
  BookOpen,
  Calendar,
  Bot,
} from "lucide-react";

// Mock Data
import { RESEARCH, STATS } from "@/mockData/about";

// Components
import SectionHeader from "@/components/About/SectionHeader";
import Footer from "@/components/Footer";
import Numbers from "@/components/About/Numbers";
import WhatWeDo from "@/components/About/WhatWeDo";
import Impact from "@/components/About/Impact";
import Project from "@/components/About/Project";
import Research from "@/components/About/Research";
import Programs from "@/components/About/Programs";
import CTA from "@/components/About/CTA";

const CAPABILITIES = [
  { icon: Database, title: "Data Collection", desc: "Gathering high-quality, locally relevant datasets from African environments for AI model training." },
  { icon: Tags, title: "Data Annotation", desc: "Precise labeling and annotation pipelines for computer vision, NLP, and audio datasets." },
  { icon: Cpu, title: "Model Development", desc: "End-to-end AI model design, training, and evaluation tailored to African-context problems." },
  { icon: Gauge, title: "Model Optimization", desc: "Lightweight, edge-ready AI solutions optimized for low-resource environments." },
  { icon: Lightbulb, title: "AI Consultancy", desc: "Strategic AI advisory for organizations integrating intelligent systems into their workflows." },
  { icon: FlaskConical, title: "AI Research", desc: "Applied research with peer-reviewed publications across computer vision, NLP, and agriculture AI." },
  { icon: GraduationCap, title: "Training & Mentorship", desc: "Structured cohort-based programs taking beginners from zero to real-world AI development." },
  { icon: Users, title: "Capacity Building", desc: "Outreach, teacher training, and community workshops scaling AI literacy across Northern Nigeria." },
];

const IMPACT = [
  { icon: Megaphone, title: "AI Awareness Outreach", desc: "Reached 4,000+ secondary school students introducing AI concepts, career pathways, and ethical usage across 10+ sessions." },
  { icon: GraduationCap, title: "Zero to Hero Mentorship", desc: "4 cohorts of comprehensive AI training from fundamentals through real-world project deployment — Cohort 4 currently ongoing." },
  { icon: Users, title: "Capacity Building Workshops", desc: "Hands-on Python and ML workshops for youth ages 16–20, and dedicated AI integration training for educators." },
  { icon: Calendar, title: "Monthly AI Webinars", desc: "Recurring online learning events keeping the African AI community updated on the latest tools, research, and opportunities." },
  { icon: Database, title: "Open-Source Datasets", desc: "5+ freely available datasets — Naira currency, KEKE NAPEP, Sesame plant segmentation, and oil production data — published for African AI research." },
  { icon: BookOpen, title: "Research Contributions", desc: "Published papers at arXiv, SPE Nigeria, and IJSRCSE — advancing the global body of African-context AI knowledge." },
];

const About = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate("/");
  };

  return (
    <>
    <div className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
      {/* ---------------- Back button ---------------- */}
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
       <section className="relative px-0">
  <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2">
    <img
      src="/logo.jpg"
      alt="EJAZTECH.AI"
      className="h-30 w-30 rounded-full border-4 border-surface bg-canvas object-cover shadow-lg sm:h-32 sm:w-32"
    />
  </div>

  <div className="relative overflow-hidden rounded-3xl border border-ink-line bg-surface px-6 pb-14 pt-28 text-center sm:px-10 sm:pb-20 sm:pt-32">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-ink/5 blur-3xl"
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-ink/5 blur-3xl"
    />

    <div className="relative mx-auto max-w-3xl">
      <span className="inline-flex items-center gap-2 rounded-full border border-ink-line bg-canvas px-3 py-1 text-xs font-medium text-ink-soft">
        <Bot className="h-3.5 w-3.5" />
        Automate · Innovate · Educate
      </span>
      <h1 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
        Building Africa's AI Future
      </h1>
      <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
        We bridge the gap between the global AI ecosystem and African
        realities by collecting high-quality local datasets and building
        AI-driven solutions tailored to our environment.
      </p>
      <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-canvas transition hover:opacity-90"
        >
          Explore Projects
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-line bg-surface px-6 py-3 text-sm font-semibold text-ink transition hover:bg-ink/5"
        >
          Join Our Programs
        </Link>
      </div>
    </div>
  </div>
       </section>

        {/* ---------------- By The Numbers ---------------- */}
        <section>
          <SectionHeader
            eyebrow="By The Numbers"
            title="Measurable Impact"
            description="Every number here represents a real person reached, a real dataset built, or a real AI system deployed in African communities."
          />
          <Numbers STATS={STATS} />
        </section>

        {/* ---------------- What We Do ---------------- */}
        <section>
          <SectionHeader
            eyebrow="What We Do"
            title="Our Core Capabilities"
            description="From raw data collection to model deployment — we cover the full AI lifecycle with a focus on African environments and communities."
          />
          <WhatWeDo CAPABILITIES={CAPABILITIES} />
        </section>

        {/* ---------------- Impact ---------------- */}
        <section>
          <SectionHeader eyebrow="Our Impact" title="Real Change in Communities" />
          <Impact IMPACT={IMPACT} />
        </section>

        {/* ---------------- Featured Project ---------------- */}
        <section>
          <SectionHeader eyebrow="Featured Project" title="Flagship Work" />
          <Project />
        </section>

        {/* ---------------- Research ---------------- */}
        <section>
          <SectionHeader
            eyebrow="Research"
            title="Published Papers"
            description="Peer-reviewed research advancing African-context AI across computer vision, NLP, agriculture, and petroleum engineering."
          />
          <Research RESEARCH={RESEARCH} />
          <div className="mt-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink transition hover:opacity-70"
            >
              View Full AI Lab & Datasets
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* ---------------- Programs ---------------- */}
        <section>
          <SectionHeader eyebrow="Education & Training" title="Our Programs" />
          <Programs />
        </section>

        {/* ---------------- CTA ---------------- */}
        <CTA />
      </div>
    </div>
    <Footer />
    </>
  );
};

export default About;