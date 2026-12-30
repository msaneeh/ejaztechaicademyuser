import { Clock } from "lucide-react";

const Hero = () => {
  return (
    <>        
        <section className="relative">
          <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2">
            <img
              src="/logo.jpg"
              alt="EJAZTECH.AI"
              className="h-24 w-24 rounded-full border-4 border-surface bg-canvas object-cover shadow-lg sm:h-32 sm:w-32"
            />
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-ink-line bg-surface px-6 pb-12 pt-28 text-center sm:px-10 sm:pb-14 sm:pt-32">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-ink/5 blur-3xl"
            />
            <div className="relative mx-auto max-w-2xl">
              <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Privacy Policy
              </h1>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                Your privacy matters. This policy explains what information we
                collect, how we use it, and how you can stay in control of your
                data on the EJAZTECH.AI learning platform.
              </p>
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-ink-line bg-canvas px-3 py-1 text-xs font-medium text-ink-soft">
                <Clock className="h-3.5 w-3.5" />
                Last updated: December 2026
              </div>
            </div>
          </div>
        </section>
    </>
  )
}

export default Hero;