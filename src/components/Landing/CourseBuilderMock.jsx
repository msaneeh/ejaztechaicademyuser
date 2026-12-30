import { Plus } from "lucide-react";

// Components
import ModuleBlock from "./ModuleBlock";

const CourseBuilderMock = () => {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      
      <div
        aria-hidden
        className="
          absolute -right-4 top-6 hidden h-full w-full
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
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Course builder
            </p>
            <h3 className="mt-1 text-base font-semibold tracking-tight text-foreground">
              Deep Learning Masterclass
            </h3>
          </div>
          <span
            className="
              rounded-full border border-border bg-secondary px-2.5 py-1
              text-[10px] font-medium text-muted-foreground
            "
          >
            Draft
          </span>
        </div>

        
        <div className="mt-6 space-y-3">
          <ModuleBlock
            title="Module 1 — Introduction to React"
            lessons={[
              { title: "What is DL?", type: "video" },
              { title: "Setting up IDE", type: "video" },
              { title: "Data science", type: "doc" },
            ]}
          />

          <ModuleBlock
            title="Module 2 — DL Fundamentals"
            lessons={[
              { title: "Props", type: "video" },
              { title: "State", type: "video" },
            ]}
          />

          
          <button
            type="button"
            className="
              flex w-full items-center justify-center gap-2 rounded-xl
              border border-dashed border-border bg-background/60
              px-3 py-3 text-xs font-medium text-muted-foreground
              transition hover:border-foreground/30 hover:text-foreground
            "
          >
            <Plus className="h-3.5 w-3.5" />
            Add module
          </button>
        </div>
      </div>
    </div>
  );
}

export default CourseBuilderMock;