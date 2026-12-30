import { useState } from "react";
import {
  Star,
  ThumbsUp
} from "lucide-react";

const ReviewsTab = () => {
  const [ratingInput, setRatingInput] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [reviews, setReviews] = useState([
    {
      id: 1,
      author: "Student",
      avatar: "A",
      avatarColor: "bg-blue-600",
      createdAt: "3 days ago",
      rating: 5,
      text: "Really clear explanation — the examples helped a lot.",
      likes: 2,
      isLiked: false,
    },
    {
      id: 2,
      author: "Learner",
      avatar: "L",
      avatarColor: "bg-amber-600",
      createdAt: "1 week ago",
      rating: 4,
      text: "Good lesson, though I'd like more practice exercises.",
      likes: 1,
      isLiked: false,
    },
  ]);

  const handleSubmitReview = () => {
    if (ratingInput === 0 || !reviewText.trim()) return;

    const newReview = {
      id: Date.now(),
      author: "You",
      avatar: "Y",
      avatarColor: "bg-purple-600",
      createdAt: "Just now",
      rating: ratingInput,
      text: reviewText.trim(),
      likes: 0,
      isLiked: false,
    };

    setReviews((prev) => [newReview, ...prev]);
    setRatingInput(0);
    setReviewText("");
  };

  const handleToggleLike = (reviewId) => {
    setReviews((prev) =>
      prev.map((r) =>
        r.id === reviewId
          ? {
              ...r,
              isLiked: !r.isLiked,
              likes: r.isLiked ? r.likes - 1 : r.likes + 1,
            }
          : r
      )
    );
  };

  return (
    <div className="max-w-3xl space-y-6">
      {/* Rating summary */}
      <div className="flex items-center gap-6 border-b border-white/10 pb-6">
        <div className="text-center">
          <p className="text-4xl font-bold text-white">4.8</p>
          <div className="flex text-amber-400 justify-center mt-1">★★★★★</div>
        </div>
        <div className="flex-1 space-y-1">
          <div className="flex items-center gap-2 text-xs text-white/50">
            <span className="w-8">5 star</span>
            <div className="h-1.5 flex-1 rounded-full bg-white/10">
              <div className="h-full w-[80%] rounded-full bg-white"></div>
            </div>
            <span className="w-8 text-right">80%</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-white/50">
            <span className="w-8">4 star</span>
            <div className="h-1.5 flex-1 rounded-full bg-white/10">
              <div className="h-full w-[15%] rounded-full bg-white"></div>
            </div>
            <span className="w-8 text-right">15%</span>
          </div>
        </div>
      </div>

      {/* Add a review */}
      <div className="rounded-xl border border-white/10 bg-white/5 p-4 space-y-3">
        <p className="text-sm font-medium text-white">Write a review</p>

        {/* Star picker */}
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(0)}
              onClick={() => setRatingInput(star)}
              aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
              className="transition"
            >
              <Star
                className={`h-6 w-6 ${
                  star <= (hoverRating || ratingInput)
                    ? "fill-amber-400 text-amber-400"
                    : "text-white/30"
                }`}
              />
            </button>
          ))}
          {ratingInput > 0 && (
            <span className="ml-2 text-xs text-white/50">
              {ratingInput} / 5
            </span>
          )}
        </div>

        <textarea
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
          rows={3}
          placeholder="Share your thoughts about this lesson..."
          className="w-full rounded-lg border border-white/20 bg-black/50 px-3 py-2 text-sm text-white outline-none focus:border-white/40 resize-none"
        />

        <div className="flex justify-end">
          <button
            onClick={handleSubmitReview}
            disabled={ratingInput === 0 || !reviewText.trim()}
            className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Submit Review
          </button>
        </div>
      </div>

      {/* Reviews list */}
      <div className="space-y-4">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="rounded-xl border border-white/10 bg-white/5 p-4"
          >
            <div className="flex items-center gap-2 mb-2">
              <div
                className={`h-6 w-6 rounded-full ${review.avatarColor} flex items-center justify-center text-xs font-bold text-white`}
              >
                {review.avatar}
              </div>
              <span className="text-sm font-medium text-white">
                {review.author}
              </span>
              <span className="text-xs text-white/40">{review.createdAt}</span>
              <div className="ml-auto flex items-center gap-0.5 text-amber-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-3.5 w-3.5 ${
                      star <= review.rating
                        ? "fill-amber-400 text-amber-400"
                        : "text-white/20"
                    }`}
                  />
                ))}
              </div>
            </div>
            <p className="text-sm text-white/80">{review.text}</p>
            <button
              onClick={() => handleToggleLike(review.id)}
              className={`mt-3 flex items-center gap-1 text-xs transition ${
                review.isLiked
                  ? "text-blue-400"
                  : "text-white/40 hover:text-white/70"
              }`}
            >
              <ThumbsUp className="h-3.5 w-3.5" />
              {review.likes > 0 ? review.likes : "Like"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewsTab;