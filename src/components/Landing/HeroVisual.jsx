
// Components
import LessonRow from "./LessonRow";

const HeroVisual = () => {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
     
      <div
        aria-hidden
        className="
          absolute -left-4 top-6 hidden h-full w-full
          rounded-3xl border border-border bg-secondary/50
          sm:block
        "
      />

      <div
        className="
          relative rounded-3xl border border-border
          bg-background/70 p-6 shadow-sm backdrop-blur-xl
        "
      >
        <div className="flex items-center justify-between">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Continue learning
          </p>
          <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
            In progress
          </span>
        </div>

        <h3 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
          Data Science Masterclass
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Module 3 · Data Cleaning
        </p>

        {/* Progress */}
        <div className="mt-6">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Course progress</span>
            <span className="font-medium text-foreground">70%</span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
            <div className="h-full w-[70%] rounded-full bg-foreground" />
          </div>
        </div>

        {/* Lesson preview */}
        <div className="mt-6 space-y-2">
          <LessonRow title="What is Data?" done />
          <LessonRow title="Setting up IDE" done />
          <LessonRow title="API" active />
          <LessonRow title="Performance" />
        </div>
      </div>

      
      <div
        className="
          absolute -bottom-6 -right-2 hidden max-w-[240px] rounded-2xl
          border border-border bg-background/80 p-3 shadow-sm
          backdrop-blur-xl sm:block
        "
      >
        <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          AI assistant
        </p>
        <p className="mt-1 text-sm text-foreground">
          "Give me an example of Data."
        </p>
      </div>
    </div>
  );
}

export default HeroVisual;