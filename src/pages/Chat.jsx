import { useState } from "react";
import { FaPaperPlane } from "react-icons/fa";

function Chat() {
  const [messages, setMessages] = useState([]);

  const handleSend = (text) => {
    if (!text.trim()) return;
    setMessages([...messages, { sender: "user", text }]);
    // Placeholder AI response
    setMessages((prev) => [...prev, { sender: "ai", text: "🤖 Got it!" }]);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100 dark:bg-gray-900">
      {/* Chat messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`max-w-xs px-3 py-2 rounded-lg ${
              msg.sender === "user"
                ? "bg-blue-500 text-white self-end ml-auto"
                : "bg-gray-300 text-gray-900 self-start"
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      {/* Input bar */}
      <div className="p-4 border-t flex items-center gap-2 bg-white dark:bg-gray-800">
        <input
          type="text"
          className="flex-1 border rounded px-3 py-2 dark:bg-gray-700 dark:text-white"
          placeholder="Type a message..."
          onKeyDown={(e) => e.key === "Enter" && handleSend(e.target.value)}
        />
        <button
          onClick={() => {
            const input = document.querySelector("input");
            handleSend(input.value);
            input.value = "";
          }}
          className="bg-blue-500 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-blue-600"
        >
          <FaPaperPlane /> Send
        </button>
      </div>
    </div>
  );
}

export default Chat;