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
        "fixed right-0 top-0 h-screen w-96 glass-panel rounded-none border-y-0 border-r-0 z-40 flex flex-col transition-transform duration-300 shadow-2xl",
        isOpen ? "translate-x-0" : "translate-x-full"
      )}
    >
      {/* Header */}
      <div className="p-4 border-b border-blue-100 bg-blue-50 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div
            className={cn(
              "w-10 h-10 rounded-lg flex items-center justify-center text-lg shrink-0",
              `bg-gradient-to-br ${currentAgent?.color}`
            )}
          >
            {currentAgent?.icon}
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-slate-800 truncate">{currentAgent?.name}</h3>
            <p className="text-xs text-slate-500 truncate">{currentAgent?.role}</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 hover:bg-blue-200 rounded-lg transition-colors shrink-0"
        >
          <X className="w-4 h-4 text-slate-600 hover:text-slate-800" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-blue-50/50">
        {messages.map((msg, idx) => (
          <div key={idx} className={cn("flex", msg.role === "user" ? "justify-end" : "justify-start")}>
            <div
              className={cn(
                "max-w-xs rounded-lg px-4 py-3 text-sm",
                msg.role === "user"
                  ? "bg-blue-600 text-white rounded-br-none"
                  : "bg-white text-slate-800 rounded-bl-none border border-blue-100"
              )}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Agent Selector */}
      <div className="px-4 py-3 border-t border-blue-100 bg-white shrink-0">
        <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-3">
          Available Agents
        </p>
        <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto">
          {agents.map((agent) => (
            <button
              key={agent.id}
              onClick={() => setSelectedAgent(agent.id)}
              className={cn(
                "p-2.5 rounded-lg border transition-all text-left text-xs",
                selectedAgent === agent.id
                  ? "bg-blue-100 border-blue-300"
                  : "bg-gray-50 border-blue-100 hover:bg-blue-50"
              )}
            >
              <div className="font-medium text-slate-800 truncate">{agent.icon} {agent.name}</div>
              <div className="text-slate-500 text-[10px] line-clamp-1">{agent.role}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="p-4 border-t border-blue-100 bg-white shrink-0">
        <div className="relative flex gap-2">
          <input
            type="text"
            placeholder="Ask a question..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
            className="flex-1 bg-white border border-blue-200 rounded-lg pl-3 pr-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
          />
          <button
            onClick={handleSendMessage}
            className="p-2.5 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors flex items-center justify-center text-white"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
