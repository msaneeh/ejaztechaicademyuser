import { 
  PlayCircle, 
  CheckCircle2, 
  HelpCircle, 
  ClipboardList, 
  FileText 
} from "lucide-react";
import { quizKey } from "@/utils/utils";

 const CurriculumList = ({
  curriculum,
  activeActivity,
  onSelect,
  completed,
  quizStatus,
  assignmentStatus,
}) => {

  return curriculum.map((module, mIdx) => (
    <div key={mIdx} className="border-b border-white/10">
      
      {/* Module Header */}
      <div className="bg-white/5 px-4 py-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-white/70">
          {module.title}
        </p>
      </div>

      {/* Lessons (Videos & Documents) */}
      {module.lessons?.map((lesson) => {
        // 1. Is it a document?
        const isDoc = lesson.type === "document";
        
        // 2. What type should we pass when clicked?
        const typeToSelect = isDoc ? "document" : "video";
        
        // 3. Is it currently active?
        const isActive = activeActivity?.data?.id === lesson.id;
        
        // 4. Is it completed?
        const isDone = completed.has(`${typeToSelect}:${lesson.id}`);

        return (
          <button
            key={lesson.id}
            onClick={() => onSelect(typeToSelect, lesson, module.title)}
            className={`flex w-full items-start gap-3 border-l-2 p-4 text-left transition ${
              isActive ? "border-white bg-white/10" : "border-transparent hover:bg-white/5"
            }`}
          >
            {/* Icon Area */}
            <div className="mt-0.5 shrink-0">
              {isDone ? (
                <CheckCircle2 className="h-4 w-4 text-green-400" />
              ) : isDoc ? (
                // Render FileText for documents
                <FileText className={`h-4 w-4 ${isActive ? "text-white" : "text-blue-400"}`} />
              ) : (
                // Render PlayCircle for videos
                <PlayCircle className={`h-4 w-4 ${isActive ? "text-white" : "text-white/30"}`} />
              )}
            </div>

            {/* Text Area */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className={`text-sm truncate ${isActive ? "font-medium text-white" : "text-white/70"}`}>
                  {lesson.title}
                </p>
                
                {/* Visual Badge for PDF */}
                {isDoc && (
                  <span className="shrink-0 rounded bg-blue-500/20 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-blue-400">
                    PDF
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-white/40">{lesson.duration}</p>
            </div>
          </button>
        );
      })}

      {/* Quiz */}
      {module.quiz && (
        <button
          onClick={() => onSelect("quiz", module.quiz, module.title)}
          className={`flex w-full items-start gap-3 border-l-2 p-4 text-left transition ${
            activeActivity?.type === "quiz" && quizKey(activeActivity.data) === quizKey(module.quiz)
              ? "border-blue-500 bg-white/10"
              : "border-transparent hover:bg-white/5"
          }`}
        >
          <div className="mt-0.5 shrink-0">
            <HelpCircle className="h-4 w-4 text-blue-400" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <p className="text-sm font-medium text-white truncate">{module.quiz.title}</p>
              <span className="shrink-0 rounded bg-blue-500/20 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-blue-400">
                Quiz
              </span>
            </div>
            <p className="mt-1 text-xs text-blue-400/80">{quizStatus(module.quiz)}</p>
          </div>
        </button>
      )}

      {/* Assignment */}
      {module.assignment && (
        <button
          onClick={() => onSelect("assignment", module.assignment, module.title)}
          className={`flex w-full items-start gap-3 border-l-2 p-4 text-left transition ${
            activeActivity?.type === "assignment" && quizKey(activeActivity.data) === quizKey(module.assignment)
              ? "border-orange-500 bg-white/10"
              : "border-transparent hover:bg-white/5"
          }`}
        >
          <div className="mt-0.5 shrink-0">
            <ClipboardList className="h-4 w-4 text-orange-400" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <p className="text-sm font-medium text-white truncate">{module.assignment.title}</p>
              <span className="shrink-0 rounded bg-orange-500/20 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-orange-400">
                Task
              </span>
            </div>
            <p className="mt-1 text-xs text-orange-400/80">{assignmentStatus(module.assignment)}</p>
          </div>
        </button>
      )}
    </div>
  ));
}

export default CurriculumList;