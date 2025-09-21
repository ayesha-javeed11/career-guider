import { useState } from "react";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi 👋, how can I help you?" },
  ]);
  const [input, setInput] = useState("");

  // Simple dynamic responses
  const getBotResponse = (userMessage) => {
    const lower = userMessage.toLowerCase();
    if (lower.includes("hello") || lower.includes("hi")) {
      return "Hello! How are you today?";
    } else if (lower.includes("career")) {
      return "I can help you explore different career paths. Do you want to see recommendations?";
    } else if (lower.includes("job")) {
      return "Are you looking for job search tips or resume help?";
    } else if (lower.includes("bye")) {
      return "Goodbye 👋, have a great day!";
    }
    return "I'm still learning 🤖. Could you rephrase?";
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);

    // bot response after delay
    setTimeout(() => {
      const botReply = getBotResponse(input);
      setMessages((prev) => [...prev, { sender: "bot", text: botReply }]);
    }, 800);

    setInput("");
  };

  return (
    <>
      {/* Floating Button (Chatbot Icon) */}
      {!isOpen && (
        <button
          className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full shadow-lg overflow-hidden"
          onClick={() => setIsOpen(true)}
        >
          <img
            src="https://www.shutterstock.com/image-vector/chat-bot-icon-virtual-smart-600nw-2478937553.jpg"
            alt="Chatbot"
            className="w-full h-full object-cover"
          />
        </button>
      )}

      {/* Chat Window (Small box, not full screen) */}
      {isOpen && (
        <div className="fixed bottom-20 right-6 w-80 h-96 bg-white shadow-lg rounded-lg flex flex-col z-50 border">
          {/* Header */}
          <div className="flex items-center justify-between p-3 bg-blue-600 text-white rounded-t-lg">
            <h2 className="font-semibold text-sm">Career Advisor Chatbot</h2>
            <button
              onClick={() => setIsOpen(false)}
              className="text-lg font-bold hover:text-gray-200"
            >
              ✖
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-3 overflow-y-auto space-y-3 bg-gray-50">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${
                  msg.sender === "bot" ? "justify-start" : "justify-end"
                }`}
              >
                <div
                  className={`px-4 py-2 text-sm rounded-2xl shadow-md max-w-[70%] break-words ${
                    msg.sender === "bot"
                      ? "bg-gray-200 text-gray-800 rounded-bl-none"
                      : "bg-blue-600 text-white rounded-br-none"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-3 border-t flex gap-2">
            <input
              type="text"
              className="flex-1 border rounded-lg px-3 py-2 text-sm"
              placeholder="Type a message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button
              onClick={handleSend}
              className="px-3 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}
