"use client";

import { useState } from "react";

export default function AdvisorPage() {
  const [messages, setMessages] = useState([
    { sender: "ai", text: "Hello! I am your financial literacy guide. Ask me about compound growth, budgeting, or asset types." }
  ]);
  const [input, setInput] = useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setMessages((prev) => [
      ...prev,
      { sender: "user", text: input },
      { sender: "ai", text: "This is a placeholder response. Full LLM integration coming soon!" }
    ]);
    setInput("");
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-900">AI Financial Advisor</h1>
      <div className="h-80 bg-white border border-slate-200 rounded-xl p-4 overflow-y-auto space-y-3">
        {messages.map((m, idx) => (
          <div key={idx} className={`p-3 rounded-lg text-sm max-w-md ${m.sender === "user" ? "ml-auto bg-green-600 text-white" : "bg-slate-100 text-slate-800"}`}>
            {m.text}
          </div>
        ))}
      </div>
      <form onSubmit={handleSend} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a question about investing..."
          className="flex-1 px-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <button type="submit" className="px-5 py-2 bg-green-600 text-white font-medium rounded-lg text-sm hover:bg-green-700 transition">
          Send
        </button>
      </form>
    </div>
  );
}