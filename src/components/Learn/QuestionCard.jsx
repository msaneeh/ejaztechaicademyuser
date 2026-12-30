import { useState } from "react";
import { MessageSquare, ThumbsUp } from "lucide-react";

const QuestionCard = ({ question, setQuestions }) => {
  const [showAnswerBox, setShowAnswerBox] = useState(false);
  const [answerText, setAnswerText] = useState("");

  const handlePostAnswer = () => {
    const text = answerText.trim();
    if (!text) return;

    const newAnswer = {
      id: Date.now(),
      author: "You",
      avatar: "Y",
      avatarColor: "bg-purple-600",
      createdAt: "Just now",
      text,
      likes: 0,
      isLiked: false,
    };

    setQuestions((prev) =>
      prev.map((q) =>
        q.id === question.id
          ? { ...q, answers: [...q.answers, newAnswer] }
          : q
      )
    );
    setAnswerText("");
    setShowAnswerBox(false);
  };

  const handleToggleAnswerLike = (answerId) => {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === question.id
          ? {
              ...q,
              answers: q.answers.map((a) =>
                a.id === answerId
                  ? {
                      ...a,
                      isLiked: !a.isLiked,
                      likes: a.isLiked ? a.likes - 1 : a.likes + 1,
                    }
                  : a
              ),
            }
          : q
      )
    );
  };

  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
      {/* Question header */}
      <div className="flex items-center gap-2 mb-2">
        <div
          className={`h-6 w-6 rounded-full ${question.avatarColor} flex items-center justify-center text-xs font-bold text-white`}
        >
          {question.avatar}
        </div>
        <span className="text-sm font-medium text-white">{question.author}</span>
        <span className="text-xs text-white/40">{question.createdAt}</span>
      </div>
      <p className="text-sm text-white/80 mb-3">{question.text}</p>

      {/* Answers */}
      {question.answers.length > 0 && (
        <div className="ml-4 space-y-3 border-l border-white/10 pl-4">
          {question.answers.map((answer) => (
            <div key={answer.id} className="text-sm">
              <div className="flex items-center gap-2 mb-1">
                <div
                  className={`h-5 w-5 rounded-full ${answer.avatarColor} flex items-center justify-center text-[10px] font-bold text-white`}
                >
                  {answer.avatar}
                </div>
                <span className="font-medium text-white">{answer.author}</span>
                <span className="text-xs text-white/40">{answer.createdAt}</span>
              </div>
              <p className="text-white/70">{answer.text}</p>
              <button
                onClick={() => handleToggleAnswerLike(answer.id)}
                className={`mt-1 flex items-center gap-1 text-xs transition ${
                  answer.isLiked ? "text-blue-400" : "text-white/40 hover:text-white/70"
                }`}
              >
                <ThumbsUp className="h-3 w-3" />
                {answer.likes > 0 ? answer.likes : "Like"}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Answer toggle & box */}
      <div className="mt-3">
        <button
          onClick={() => setShowAnswerBox((s) => !s)}
          className="flex items-center gap-1 text-xs font-medium text-white/60 transition hover:text-white"
        >
          <MessageSquare className="h-3.5 w-3.5" />
          {showAnswerBox ? "Cancel" : "Answer"}
        </button>

        {showAnswerBox && (
          <div className="mt-2 flex items-center gap-2">
            <input
              type="text"
              value={answerText}
              onChange={(e) => setAnswerText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handlePostAnswer();
                }
              }}
              placeholder="Write your answer..."
              className="flex-1 rounded-lg border border-white/20 bg-black/50 px-3 py-1.5 text-sm text-white outline-none focus:border-white/40"
            />
            <button
              onClick={handlePostAnswer}
              disabled={!answerText.trim()}
              className="rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-black transition hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Post
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuestionCard;