import React from 'react'

const Hero = () => {
  return (
            <section className="relative">
          <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2">
            <img
              src="/logo.jpg"
              alt="EJAZTECH.AI"
              className="h-24 w-24 rounded-full border-4 border-surface bg-canvas object-cover shadow-lg sm:h-32 sm:w-32"
            />
          </div>

          {/* Card background (clips only the glow, not the logo) */}
          <div className="relative overflow-hidden rounded-3xl border border-ink-line bg-surface px-6 pb-14 pt-28 text-center sm:px-10 sm:pb-16 sm:pt-32">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-ink/5 blur-3xl"
            />
            <div className="relative mx-auto max-w-2xl">
              <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Get in Touch
              </h1>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                Whether you're a student, researcher, educator, or organization —
                we'd love to hear from you. Reach out and let's build Africa's AI
                future together.
              </p>
            </div>
          </div>
        </section>
  )
}

export default Hero;