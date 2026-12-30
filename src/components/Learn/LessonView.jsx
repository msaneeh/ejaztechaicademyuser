import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

// Components
import QATab from "./QATab";
import AnnouncementsTab from "./AnnouncementsTab";
import ReviewsTab from "./ReviewsTab";

const MOCK_VIDEO_URL = "/demo.mp4";

const LessonView = ({ lesson, moduleTitle, isComplete, onMarkComplete }) => {
  const [activeTab, setActiveTab] = useState("overview");

  const TABS = [
    { id: "overview", label: "Overview" },
    { id: "qa", label: "Q&A" },
    { id: "announcements", label: "Announcements" },
    { id: "reviews", label: "Reviews" },
  ];

  return (
    <div className="flex w-full flex-col items-center">
      {/* Video Player */}
      <div className="flex w-full items-center justify-center bg-black p-4">
        <video
          controls
          className="max-h-[55vh] w-full max-w-6xl rounded-lg object-contain shadow-2xl"
          poster="/logo.jpg"
        >
          <source src={MOCK_VIDEO_URL} type="video/mp4" />
        </video>
      </div>

      {/* Tabs & Content */}
      <div className="w-full flex-1 bg-[#141414]">
        <div className="border-b border-white/10 px-4 sm:px-6">
          <div className="flex gap-6 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden max-w-5xl mx-auto">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  relative py-4 text-sm font-medium transition whitespace-nowrap
                  ${activeTab === tab.id ? "text-white" : "text-white/50 hover:text-white/80"}
                `}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white" />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6 lg:p-8 max-w-5xl mx-auto">
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/50">
                    {moduleTitle}
                  </p>
                  <h1 className="mt-1 text-2xl font-semibold text-white">{lesson.title}</h1>
                </div>
                <button
                  onClick={onMarkComplete}
                  className={`flex shrink-0 items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium text-white transition ${
                    isComplete ? "bg-green-600/30" : "bg-white/10 hover:bg-white/20"
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {isComplete ? "Completed" : "Mark Complete"}
                </button>
              </div>
              <div className="prose prose-invert max-w-none text-sm leading-relaxed text-white/70">
                <p>In this lesson, we explore the core fundamentals of {lesson.title}. Follow along with the video and try the exercises.</p>
              </div>
            </div>
          )}

          {activeTab === "qa" && <QATab />}
          {activeTab === "announcements" && <AnnouncementsTab />}
          {activeTab === "reviews" && <ReviewsTab />}
        </div>
      </div>
    </div>
  );
};

export default LessonView;