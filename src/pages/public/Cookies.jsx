import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Cookie,
  ShieldCheck,
  Settings2,
  Mail,
  RefreshCw,
} from "lucide-react";

// Components
import Footer from "@/components/Footer";
import Hero from "@/components/Cookies/Hero";
import CookiePreferences from "@/components/Cookies/CookiePreferences";
import QuickNav from "@/components/Cookies/QuickNav";
import Sections from "@/components/Cookies/Sections";

const SECTIONS = [
  {
    id: "what-are-cookies",
    icon: Cookie,
    title: "1. What Are Cookies & Local Storage?",
    body: [
      "Cookies are small text files placed on your device when you visit a website. They help websites remember your preferences, keep you signed in, and understand how the site is being used.",
      "Browser local storage works similarly but stores data directly in your browser without sending it with every request. EJAZTECH.AI uses both cookies and local storage to deliver a reliable learning experience.",
    ],
  },
  {
    id: "how-we-use",
    icon: Settings2,
    title: "2. How EJAZTECH.AI Uses Cookies",
    body: [
      "Essential cookies & storage: required to keep you signed in, protect your session, remember your theme (light, dark, or system), and preserve in-progress forms such as instructor applications.",
      "Preference storage: remembers settings like your selected theme and saved profile draft so you don't have to re-enter them on every visit.",
      "Security & performance: helps detect suspicious activity, prevent fraud, and keep the Platform fast and reliable.",
      "We do not use third-party advertising cookies to track you across other websites.",
    ],
  },
  {
    id: "types",
    icon: ShieldCheck,
    title: "3. Types of Cookies We Use",
    body: [
      "Strictly necessary: needed for core functionality — login, session management, security, and payment flows. These cannot be disabled while using the Platform.",
      "Functional / preference: remember your choices such as theme mode and saved draft data. Disabling these may reset your preferences.",
      "Analytics (if enabled): helps us understand aggregate usage patterns so we can improve courses and features. Where used, data is aggregated and not used for advertising.",
    ],
  },
  {
    id: "third-party",
    icon: ShieldCheck,
    title: "4. Third-Party Cookies",
    body: [
      "Payment processors may set cookies when you complete a checkout to prevent fraud and confirm transactions. Their use of cookies is governed by their own privacy policies.",
      "If we embed third-party media (such as video players or analytics tools), those providers may set their own cookies. We only embed providers that meet our security and privacy standards.",
    ],
  },
  {
    id: "managing",
    icon: Settings2,
    title: "5. Managing Your Cookie Preferences",
    body: [
      "You can manage cookies through your browser settings — most browsers let you block or delete cookies and clear local storage. Note that blocking essential cookies may prevent you from signing in or using parts of the Platform.",
      "You can also use the preference controls on this page to review and adjust optional cookies. Essential cookies remain active because the Platform cannot function without them.",
    ],
  },
  {
    id: "changes",
    icon: RefreshCw,
    title: "6. Changes to This Policy",
    body: [
      "We may update this Cookie Policy from time to time. When we make material changes, we will revise the \"Last updated\" date at the top of this page and, where appropriate, notify you.",
      "Continued use of the Platform after changes take effect means you accept the updated policy.",
    ],
  },
  {
    id: "contact",
    icon: Mail,
    title: "7. Contact Us",
    body: [
      "If you have questions about how we use cookies or local storage, contact us at business@ejaztech.ai. We aim to respond within 1–2 business days.",
    ],
  },
];

const Cookies = () => {
  const navigate = useNavigate();

  // Optional cookie preferences (essential is always on)
  const [prefs, setPrefs] = useState({
    essential: true,
    functional: true,
    analytics: false,
  });
  const [savedNotice, setSavedNotice] = useState(false);

  const handleBack = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate("/");
  };

  const togglePref = (key) => {
    if (key === "essential") return;
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
    setSavedNotice(false);
  };

  const savePrefs = () => {
    try {
      localStorage.setItem("ejaztech_cookie_prefs", JSON.stringify(prefs));
    } catch {}
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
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

        {/* ---------------- Cookie preferences panel ---------------- */}
        <CookiePreferences togglePref={togglePref} prefs={prefs} savePrefs={savePrefs} savedNotice={savedNotice} />

        {/* ---------------- Quick nav ---------------- */}
        <QuickNav SECTIONS={SECTIONS} />

        {/* ---------------- Sections ---------------- */}
        <Sections SECTIONS={SECTIONS} />

        {/* ---------------- Footer CTA ---------------- */}
        <section className="rounded-3xl border border-ink-line bg-surface px-6 py-10 text-center sm:px-10">
          <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
            Questions about cookies?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-ink-soft">
            Reach out to our team and we'll be happy to explain how we use
            cookies and local storage.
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
              to="/privacy"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-line bg-surface px-6 py-3 text-sm font-semibold text-ink transition hover:bg-ink/5"
            >
              View Privacy Policy
            </Link>
          </div>
        </section>
      </div>
    </div>
    <Footer />
    </>
  );
};

export default Cookies;