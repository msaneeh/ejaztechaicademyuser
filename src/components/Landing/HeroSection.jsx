import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

// components
import HeroVisual from "./HeroVisual";
import Stat from "./Stat";

 const HeroSection = () => {

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="
          pointer-events-none absolute inset-0
          bg-[radial-gradient(ellipse_at_top,rgba(10,10,10,0.06),transparent_60%)]
          dark:bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06),transparent_60%)]
        "
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
         
          <div className="max-w-xl">
            <h1
              className="
                mt-6 text-balance text-5xl font-semibold tracking-tight
                text-foreground sm:text-6xl lg:text-7xl
              "
            >
              Learn. Build.
              <br />
              Ship real products.
            </h1>

            <p className="mt-6 max-w-lg text-pretty text-base text-muted-foreground sm:text-lg">
              One account. Multiple courses. Instructors who actually teach.
              From Data Science to AI Engineering, build the skills that ship.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/auth"
                className="
                  group inline-flex h-11 items-center justify-center gap-2
                  rounded-full bg-primary px-6
                  text-sm font-medium text-primary-foreground
                  transition
                  hover:opacity-90
                  focus:outline-none focus-visible:ring-2
                  focus-visible:ring-ring focus-visible:ring-offset-2
                  focus-visible:ring-offset-background
                "
              >
                Start Learning
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <Link
                to="/teach"
                className="
                  inline-flex h-11 items-center justify-center
                  rounded-full border border-border bg-background
                  px-6 text-sm font-medium text-foreground
                  transition
                  hover:bg-secondary
                  focus:outline-none focus-visible:ring-2
                  focus-visible:ring-ring focus-visible:ring-offset-2
                  focus-visible:ring-offset-background
                "
              >
                Teach on EjazTech.AI
              </Link>
            </div>

            <dl className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm">
              <Stat value='5' label="Courses live" />
              <Stat value="12" label="Instructors" />
              <Stat value="1k" label="Lessons completed" />
            </dl>
          </div>

          <HeroVisual />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;