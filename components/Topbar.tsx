"use client";

import { useState } from "react";
import { Upload, ChevronDown, Sparkles, MessageSquare, Bell, Settings, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { AIPanel } from "./AIPanel";

const topNavItems = [
  { name: "CRM", href: "#" },
  { name: "Projects", href: "#" },
  { name: "Data Intake", href: "#" },
  { name: "Analytics", href: "#" },
];

export function Topbar() {
  const [isAiOpen, setIsAiOpen] = useState(false);

  return (
    <>
      {/* Top Navigation Bar */}
      <header className="h-16 glass-panel border-x-0 border-t-0 rounded-none z-30 flex items-center justify-between px-6 border-b border-blue-100">
        {/* Left Section - Logo & Menu */}
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-600/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-blue-700 to-blue-600 bg-clip-text text-transparent">
              MessageMind
            </span>
          </div>

          {/* Navigation Menu */}
          <nav className="hidden lg:flex items-center gap-6">
            {topNavItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors duration-200"
              >
                {item.name}
              </a>
            ))}
          </nav>
        </div>

        {/* Right Section - Search, Icons, User */}
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-50 border border-blue-200">
            <Search className="w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent text-sm text-slate-700 placeholder-slate-400 focus:outline-none w-32"
            />
          </div>

          {/* AI Assistant Button */}
          <button
            onClick={() => setIsAiOpen(!isAiOpen)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg border transition-all duration-300",
              isAiOpen
                ? "bg-blue-100 border-blue-300 text-blue-700"
                : "bg-blue-600 border-blue-700 text-white hover:bg-blue-700 shadow-lg shadow-blue-600/20"
            )}
          >
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium hidden sm:inline">AI Assistant</span>
          </button>

          {/* Notification Icon */}
          <button className="p-2 rounded-lg hover:bg-blue-100 transition-colors relative">
            <Bell className="w-5 h-5 text-slate-600 hover:text-blue-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* Settings Icon */}
          <button className="p-2 rounded-lg hover:bg-blue-100 transition-colors">
            <Settings className="w-5 h-5 text-slate-600 hover:text-blue-600" />
          </button>

          {/* User Avatar */}
          <button className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center text-sm font-bold text-white hover:opacity-90 transition-opacity">
            BA
          </button>
        </div>
      </header>

      {/* AI Panel */}
      <AIPanel isOpen={isAiOpen} onClose={() => setIsAiOpen(false)} />
    </>
  );
}
