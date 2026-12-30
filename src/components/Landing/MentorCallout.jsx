import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

// Components
import CourseBuilderMock from "./CourseBuilderMock";

 const MentorCallout = () => {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
      
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              For mentors
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Teach on EjazTech.AI
            </h2>

            <p className="mt-5 text-base text-muted-foreground sm:text-lg">
              Build your course the way you'd build a project, modules,
              lessons, videos, PDFs, GitHub links. Save a draft, preview,
              publish when it's ready.
            </p>

            <ul className="mt-8 space-y-3 text-sm text-muted-foreground">
              {[
                "Structure courses with modules and lessons",
                "Upload video, PDFs, slides, and external links",
                "Reorder content with a drag-and-drop builder",
                "Publish instantly or submit for review",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Link
                to="/teach"
                className="
                  group inline-flex h-11 items-center justify-center gap-2
                  rounded-full bg-primary px-6
                  text-sm font-medium text-primary-foreground
                  transition hover:opacity-90
                  focus:outline-none focus-visible:ring-2
                  focus-visible:ring-ring focus-visible:ring-offset-2
                  focus-visible:ring-offset-background
                "
              >
                Become a Mentor
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          <CourseBuilderMock />
        </div>
      </div>
    </section>
  );
}

export default MentorCallout;