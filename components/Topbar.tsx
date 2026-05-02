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
      <header className="h-16 bg-white border-b border-gray-100 z-30 flex items-center justify-between px-6 shadow-sm">
        {/* Left Section - Logo & Menu */}
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#1E3A8A] flex items-center justify-center shadow-lg shadow-blue-900/10">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-[#1E3A8A]">
              MessageMind
            </span>
          </div>

          {/* Navigation Menu */}
          <nav className="hidden lg:flex items-center gap-6">
            {topNavItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-semibold text-gray-500 hover:text-[#3B82F6] transition-colors duration-200"
              >
                {item.name}
              </a>
            ))}
          </nav>
        </div>

        {/* Right Section - Search, Icons, User */}
        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-50 border border-gray-200 focus-within:ring-2 focus-within:ring-blue-500/10 focus-within:border-blue-500 transition-all">
            <Search className="w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent text-sm text-gray-700 placeholder-gray-400 focus:outline-none w-40 font-medium"
            />
          </div>

          {/* AI Assistant Button */}
          <button
            onClick={() => setIsAiOpen(!isAiOpen)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg border transition-all duration-300 font-bold",
              isAiOpen
                ? "bg-blue-50 border-blue-200 text-[#3B82F6]"
                : "bg-[#3B82F6] border-[#2563EB] text-white hover:bg-[#2563EB] shadow-md shadow-blue-500/10"
            )}
          >
            <Sparkles className="w-4 h-4" />
            <span className="text-sm hidden sm:inline">AI Assistant</span>
          </button>

          <div className="h-6 w-[1px] bg-gray-200 mx-1"></div>

          {/* Notification Icon */}
          <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors relative">
            <Bell className="w-5 h-5 text-gray-500 hover:text-[#1E3A8A]" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
          </button>

          {/* Settings Icon */}
          <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
            <Settings className="w-5 h-5 text-gray-500 hover:text-[#1E3A8A]" />
          </button>

          {/* User Avatar */}
          <button className="w-9 h-9 rounded-full bg-[#1E3A8A] flex items-center justify-center text-xs font-bold text-white hover:bg-blue-900 transition-colors border-2 border-gray-50">
            BA
          </button>
        </div>
      </header>

      {/* AI Panel */}
      <AIPanel isOpen={isAiOpen} onClose={() => setIsAiOpen(false)} />
    </>
  );
}
