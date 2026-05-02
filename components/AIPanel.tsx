"use client";

import { X, Send, Bot } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface AIPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const agents = [
  {
    id: "vera",
    name: "Vera",
    role: "Research Analyst",
    description: "Finds insights from data and helps in decision-making.",
    color: "from-indigo-500 to-blue-500",
    icon: "🔬",
    active: true,
  },
  {
    id: "lexi",
    name: "Lexi",
    role: "Translator",
    description: "Converts data insights into business language.",
    color: "from-emerald-500 to-teal-500",
    icon: "🌐",
    active: false,
  },
  {
    id: "cole",
    name: "Cole",
    role: "Assistant",
    description: "Helps with data exploration and queries.",
    color: "from-orange-500 to-amber-500",
    icon: "👨‍💼",
    active: false,
  },
  {
    id: "dex",
    name: "Dex",
    role: "Data Organizer",
    description: "Structures and organizes datasets efficiently.",
    color: "from-pink-500 to-rose-500",
    icon: "📊",
    active: false,
  },
  {
    id: "emil",
    name: "Emil",
    role: "Email Assistant",
    description: "Manages communications and outreach.",
    color: "from-blue-500 to-cyan-500",
    icon: "📧",
    active: false,
  },
  {
    id: "viz",
    name: "Viz",
    role: "Insights Analyst",
    description: "Creates visualizations and reports.",
    color: "from-purple-500 to-indigo-500",
    icon: "📈",
    active: false,
  },
];

export function AIPanel({ isOpen, onClose }: AIPanelProps) {
  const [selectedAgent, setSelectedAgent] = useState("vera");
  const [messages, setMessages] = useState<Array<{ role: string; text: string }>>([
    {
      role: "vera",
      text: "Hello! I'm Vera, your Research Analyst. I can help you find insights from your data and guide decision-making.",
    },
  ]);
  const [inputValue, setInputValue] = useState("");

  const currentAgent = agents.find((a) => a.id === selectedAgent);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    setMessages([...messages, { role: "user", text: inputValue }]);
    setInputValue("");

    // Simulate agent response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: selectedAgent,
          text: `${currentAgent?.name} here! I'm analyzing your question: "${inputValue}". Based on the current dataset, I'd recommend reviewing the top performers and engagement patterns.`,
        },
      ]);
    }, 500);
  };

  return (
    <div
      className={cn(
        "fixed right-0 top-0 h-screen w-96 bg-white rounded-none border-l border-gray-100 z-40 flex flex-col transition-transform duration-300 shadow-[-10px_0_30px_-15px_rgba(0,0,0,0.1)]",
        isOpen ? "translate-x-0" : "translate-x-full"
      )}
    >
      {/* Header */}
      <div className="p-5 border-b border-gray-100 bg-white flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div
            className={cn(
              "w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0 shadow-sm",
              `bg-gradient-to-br ${currentAgent?.color}`
            )}
          >
            {currentAgent?.icon}
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-[#1E3A8A] truncate">{currentAgent?.name}</h3>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider truncate">{currentAgent?.role}</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors shrink-0"
        >
          <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-5 space-y-5 bg-[#F8FAFC]">
        {messages.map((msg, idx) => (
          <div key={idx} className={cn("flex", msg.role === "user" ? "justify-end" : "justify-start")}>
            <div
              className={cn(
                "max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-sm transition-all",
                msg.role === "user"
                  ? "bg-[#3B82F6] text-white rounded-br-none"
                  : "bg-white text-gray-700 rounded-bl-none border border-gray-100"
              )}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Agent Selector */}
      <div className="px-5 py-4 border-t border-gray-100 bg-white shrink-0">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">
          Specialized Agents
        </p>
        <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto pr-1 custom-scrollbar">
          {agents.map((agent) => (
            <button
              key={agent.id}
              onClick={() => setSelectedAgent(agent.id)}
              className={cn(
                "p-3 rounded-xl border transition-all text-left group",
                selectedAgent === agent.id
                  ? "bg-blue-50 border-blue-200 ring-2 ring-blue-500/10"
                  : "bg-white border-gray-100 hover:border-blue-200 hover:bg-gray-50"
              )}
            >
              <div className="font-bold text-[#1E3A8A] text-xs flex items-center gap-2">
                <span>{agent.icon}</span>
                <span className="truncate">{agent.name}</span>
              </div>
              <div className="text-gray-400 text-[9px] font-medium line-clamp-1 mt-0.5">{agent.role}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="p-5 border-t border-gray-100 bg-white shrink-0">
        <div className="relative flex gap-2">
          <input
            type="text"
            placeholder="Type your message..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
            className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium"
          />
          <button
            onClick={handleSendMessage}
            className="w-10 h-10 bg-[#3B82F6] hover:bg-[#2563EB] rounded-xl transition-all flex items-center justify-center text-white shadow-md shadow-blue-500/20 active:scale-90"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
