import { useState } from "react";
import { Send } from "lucide-react";

import QuestionCard from "./QuestionCard";

const QATab = () => {
  const [questionText, setQuestionText] = useState("");
  const [questions, setQuestions] = useState([
    {
      id: 1,
      author: "Student",
      avatar: "A",
      avatarColor: "bg-blue-600",
      createdAt: "2 hours ago",
      text: "How does this concept differ from the previous one?",
      answers: [
        {
          id: 11,
          author: "Instructor",
          avatar: "I",
          avatarColor: "bg-emerald-600",
          createdAt: "1 hour ago",
          text: "Great question — the key difference is how state is managed. We'll cover that in depth at the end of the lesson.",
          likes: 3,
          isLiked: false,
        },
      ],
    },
  ]);

  const handlePostQuestion = () => {
    const text = questionText.trim();
    if (!text) return;

    const newQuestion = {
      id: Date.now(),
      author: "You",
      avatar: "Y",
      avatarColor: "bg-purple-600",
      createdAt: "Just now",
      text,
      answers: [],
    };

    setQuestions((prev) => [newQuestion, ...prev]);
    setQuestionText("");
  };

  return (
    <div className="max-w-3xl space-y-6">
      {/* Ask a question */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <input
          type="text"
          value={questionText}
          onChange={(e) => setQuestionText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handlePostQuestion();
            }
          }}
          placeholder="Ask a question..."
          className="w-full rounded-lg border border-white/20 bg-black/50 px-4 py-2 text-sm text-white outline-none focus:border-white/40"
        />
        <button
          onClick={handlePostQuestion}
          disabled={!questionText.trim()}
          className="flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Send className="h-4 w-4" />
          Post
        </button>
      </div>

      {/* Questions list */}
      <div className="space-y-4">
        {questions.map((question) => (
          <QuestionCard
            key={question.id}
            question={question}
            setQuestions={setQuestions}
          />
        ))}
      </div>
    </div>
  );
};

export default QATab;