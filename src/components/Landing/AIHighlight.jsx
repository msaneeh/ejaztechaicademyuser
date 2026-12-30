import ChatMock from "./ChatMock";

 const AIHighlight = () => {
  return (
    <section className="border-y border-border bg-secondary/40 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            AI learning assistant
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            An AI that knows exactly which lesson you're on
          </h2>
          <p className="mt-4 text-muted-foreground">
            Ask it to explain, summarize, quiz you, or give you a practice
            question, right inside the lesson.
          </p>
        </div>


        <div className="mt-14 flex justify-center">
          <ChatMock />
        </div>

        <div className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-2">
          {[
            "Explain this in simple terms",
            "Give me an example",
            "Summarize this lesson",
            "Quiz me on this topic",
          ].map((prompt) => (
            <span
              key={prompt}
              className="
                rounded-full border border-border bg-background
                px-3.5 py-1.5 text-xs text-muted-foreground
              "
            >
              {prompt}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AIHighlight;
