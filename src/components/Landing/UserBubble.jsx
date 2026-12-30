const UserBubble = ({ children }) => {
  return (
    <div className="flex justify-end">
      <div
        className="
          max-w-[80%] rounded-2xl rounded-br-md
          bg-foreground px-4 py-3
          text-sm text-primary-foreground
        "
      >
        {children}
      </div>
    </div>
  );
}

export default UserBubble;