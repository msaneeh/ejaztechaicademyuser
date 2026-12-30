const AssistantBubble = ({ children }) => {
  return (
    <div className="flex justify-start">
      <div
        className="
          max-w-[85%] rounded-2xl rounded-bl-md
          border border-border bg-secondary/60
          px-4 py-3 text-sm text-foreground
        "
      >
        {children}
      </div>
    </div>
  );
}

export default AssistantBubble;