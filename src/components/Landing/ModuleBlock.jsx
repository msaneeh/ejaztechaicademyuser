import { GripVertical, Video, FileText } from "lucide-react";

const ModuleBlock = ({ title, lessons }) => {
  return (
    <div className="rounded-2xl border border-border bg-background/60 p-3">
      
      <div className="flex items-center gap-2 px-1 py-1">
        <GripVertical className="h-3.5 w-3.5 text-muted-foreground" />
        <p className="text-xs font-medium text-foreground">{title}</p>
      </div>

      {/* Lessons */}
      <div className="mt-2 space-y-1.5">
        {lessons.map((lesson) => (
          <div
            key={lesson.title}
            className="
              flex items-center gap-2 rounded-lg
              bg-secondary/60 px-2.5 py-2
              text-xs text-foreground
            "
          >
            {lesson.type === "video" ? (
              <Video className="h-3.5 w-3.5 text-muted-foreground" />
            ) : (
              <FileText className="h-3.5 w-3.5 text-muted-foreground" />
            )}
            <span>{lesson.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ModuleBlock;