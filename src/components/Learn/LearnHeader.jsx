import { Link } from "react-router-dom";
import { ArrowLeft, Sparkles, PanelRight } from "lucide-react";

const LearnHeader = ({ 
  courseTitle, 
  onOpenAI, 
  onOpenSidebar, 
  sidebarCollapsed, 
  onToggleSidebar 
}) => {
  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-white/10 px-4">
      
      {/* Left Side: Back & Title */}
      <div className="flex items-center gap-4">
        <Link
          to="/my-learning"
          className="flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white transition"
        >
          <ArrowLeft className="h-5 w-5" />
          <span className="hidden sm:inline">Back to Dashboard</span>
        </Link>
        <div className="h-5 w-px bg-white/20" />
        <h1 className="truncate text-sm font-semibold text-white">
          {courseTitle}
        </h1>
      </div>

      {/* Right Side: Actions */}
      <div className="flex items-center gap-2 sm:gap-3">
        
        {/* Desktop: Course Content Toggle */}
        <button
          onClick={onToggleSidebar}
          className={`
            hidden lg:flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition
            ${sidebarCollapsed 
              ? "bg-white/10 text-white hover:bg-white/20" 
              : "text-white/70 hover:bg-white/10 hover:text-white"}
          `}
        >
          <PanelRight className="h-4 w-4" />
          Course Content
        </button>

        {/* AI Assistant */}
        <button
          onClick={onOpenAI}
          className="flex items-center gap-2 rounded-full bg-blue-600 px-4 py-1.5 text-xs font-medium text-white hover:bg-blue-700 transition"
        >
          <Sparkles className="h-4 w-4" /> 
          <span className="hidden sm:inline">AI Assistant</span>
        </button>

        {/* Mobile: Course Content Drawer Trigger */}
        <button
          onClick={onOpenSidebar}
          className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium text-white hover:bg-white/20 lg:hidden"
        >
          Content
        </button>
      </div>
    </header>
  );
};

export default LearnHeader;