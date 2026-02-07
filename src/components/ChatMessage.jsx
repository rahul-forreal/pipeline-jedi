export default function ChatMessage({ role, text }) {
  return (
    <div className={`my-2 ${role === "user" ? "text-right" : "text-left"}`}>
      <div
        className={`inline-block px-4 py-2 rounded-xl ${
          role === "user"
            ? "bg-blue-600 text-white"
            : "bg-gray-700 text-white"
        }`}
      >
        {text}
      </div>
    </div>
  );
}
