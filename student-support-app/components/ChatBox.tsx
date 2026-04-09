"use client";

import { useState } from "react";

type Message = {
  role: string;
  content: string;
};

export default function ChatBox({ messages }: { messages: Message[] }) {
  const [chatMessages, setChatMessages] = useState<Message[]>(messages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSend() {
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      role: "user",
      content: input,
    };

    const updatedMessages = [...chatMessages, userMessage];
    setChatMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage.content,
        }),
      });

      const data = await res.json();

      const aiMessage: Message = {
        role: "assistant",
        content: data.reply,
      };

      setChatMessages([...updatedMessages, aiMessage]);
    } catch (error) {
      setChatMessages([
        ...updatedMessages,
        {
          role: "assistant",
          content: "Sorry, something went wrong.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-3xl border border-[#c9beb1] bg-white p-6">
      <div className="space-y-4">
        {chatMessages.map((msg, index) => (
          <div
            key={index}
            className={`max-w-[75%] rounded-2xl px-4 py-3 ${
              msg.role === "user"
                ? "ml-auto bg-[#3f362e] text-white"
                : "bg-[#f2ece4] text-[#1e1b18]"
            }`}
          >
            {msg.content}
          </div>
        ))}
      </div>

      <div className="mt-6 flex gap-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSend();
            }
          }}
          placeholder="Type a message..."
          className="flex-1 rounded-2xl border border-[#c9beb1] px-4 py-3 outline-none"
        />

        <button
          onClick={handleSend}
          disabled={loading}
          className="rounded-2xl bg-[#3f362e] px-5 py-3 text-white disabled:opacity-60"
        >
          {loading ? "Sending..." : "Send"}
        </button>
      </div>
    </div>
  );
}