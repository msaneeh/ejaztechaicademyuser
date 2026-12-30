import { FileText, Download, CheckCircle2 } from "lucide-react";

export default function DocumentView({ lesson, moduleTitle, isComplete, onMarkComplete }) {
  return (
    <div className="flex w-full flex-col h-full bg-[#0A0A0A]">
      
      {/* Header bar for the document */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#141414] px-6 py-3">
        <div className="flex items-center gap-3">
          <FileText className="h-5 w-5 text-blue-400" />
          <div>
            <p className="text-xs text-white/50">{moduleTitle}</p>
            <h2 className="text-sm font-semibold text-white">{lesson.title}</h2>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <a 
            href={lesson.fileUrl} 
            download 
            className="flex items-center gap-2 text-xs font-medium text-white/60 hover:text-white transition"
          >
            <Download className="h-4 w-4" /> Download
          </a>
          <button
            onClick={onMarkComplete}
            className={`flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium transition ${
              isComplete ? "bg-green-600/20 text-green-400" : "bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            {isComplete ? "Completed" : "Mark Complete"}
          </button>
        </div>
      </div>

      {/* The PDF Viewer */}
      <div className="flex-1 w-full bg-gray-900 p-4">
        {lesson.fileUrl ? (
          <iframe 
            src={`${lesson.fileUrl}#toolbar=0`} 
            className="h-full w-full rounded-lg bg-white"
            title={lesson.title}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-white/50">
            Document not available.
          </div>
        )}
      </div>
      
    </div>
  );
}