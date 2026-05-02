"use client";

import { useState, useEffect } from "react";
import { Filter, PlayCircle, BarChart3, MessageSquare, MousePointerClick, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProcessedUser } from "@/lib/data-processor";
import { useData } from "@/lib/DataContext";

export default function CampaignAnalysis() {
  const { data, isLoading } = useData();
  
  // Form state
  const [channel, setChannel] = useState("All");
  const [segment, setSegment] = useState("All");

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#3B82F6]"></div>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-12">
        <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center mb-6 text-blue-500 shadow-inner">
          <MessageSquare className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-black text-[#1E3A8A]">No Campaign Data</h2>
        <p className="text-gray-500 max-w-sm mt-3 font-medium">Upload a dataset to simulate campaign strategies and predict channel performance.</p>
        <button 
          onClick={() => window.location.href = '/'}
          className="mt-8 bg-[#3B82F6] text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-blue-500/20 hover:bg-[#2563EB] transition-all active:scale-95"
        >
          Go to Data Explorer
        </button>
      </div>
    );
  }

  // Filter Data based on selections
  const filteredData = data.filter(u => {
    const matchChannel = channel === "All" || u.preferred_channel.toLowerCase() === channel.toLowerCase();
    const matchSegment = segment === "All" || u.segment.toLowerCase() === segment.toLowerCase();
    return matchChannel && matchSegment;
  });

  // Calculate metrics
  const messagesSent = filteredData.reduce((acc, u) => acc + u.messages_sent, 0);
  const messagesOpened = filteredData.reduce((acc, u) => acc + u.messages_opened, 0);
  const clicks = filteredData.reduce((acc, u) => acc + u.clicks, 0);
  const purchases = filteredData.reduce((acc, u) => acc + u.purchases, 0);

  const openRate = messagesSent > 0 ? (messagesOpened / messagesSent) * 100 : 0;
  const clickRate = messagesOpened > 0 ? (clicks / messagesOpened) * 100 : 0;
  const conversionRate = clicks > 0 ? (purchases / clicks) * 100 : 0;

  return (
    <div className="space-y-8 animate-in pb-12">
      <h1 className="text-3xl font-black text-[#1E3A8A] tracking-tight">Campaigns</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Configuration Panel */}
        <div className="glass-panel p-6 col-span-1 lg:col-span-1 space-y-6 bg-white border border-gray-100 shadow-sm">
          <div className="flex items-center gap-2 border-b border-gray-100 pb-4">
            <Filter className="w-5 h-5 text-[#3B82F6]" />
            <h2 className="text-lg font-bold text-[#1E3A8A]">Parameters</h2>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-widest">Channel</label>
              <select 
                value={channel} 
                onChange={(e) => setChannel(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 font-bold focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all"
              >
                <option value="All">All Channels</option>
                <option value="Email">Email</option>
                <option value="WhatsApp">WhatsApp</option>
                <option value="SMS">SMS</option>
                <option value="Instagram">Instagram</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-widest">Target Segment</label>
              <select 
                value={segment} 
                onChange={(e) => setSegment(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 font-bold focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all"
              >
                <option value="All">All Segments</option>
                <option value="High Value">High Value</option>
                <option value="Medium">Medium</option>
                <option value="At Risk">At Risk</option>
              </select>
            </div>
          </div>

          <div className="pt-4">
            <button className="w-full bg-[#3B82F6] hover:bg-[#2563EB] text-white text-xs font-black uppercase tracking-widest py-4 px-4 rounded-2xl transition-all shadow-lg shadow-blue-500/20 active:scale-95">
              Run Simulation
            </button>
          </div>
        </div>

        {/* Results Panel */}
        <div className="col-span-1 lg:col-span-3 space-y-6">
          {/* Main Funnel Metrics */}
          <div className="glass-panel p-6 bg-white border border-gray-100 shadow-sm">
            <div className="flex items-center gap-2 mb-8">
              <BarChart3 className="w-5 h-5 text-emerald-500" />
              <h3 className="text-lg font-bold text-[#1E3A8A]">Expected Performance</h3>
              <span className="ml-auto text-[10px] font-bold text-gray-400 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200 uppercase tracking-widest">
                Sample Size: {filteredData.length} Users
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100 shadow-sm transition-all hover:border-blue-200">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center border border-blue-100">
                    <MessageSquare className="w-5 h-5 text-blue-500" />
                  </div>
                  <span className="text-2xl font-black text-[#1E3A8A]">{openRate.toFixed(1)}%</span>
                </div>
                <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Open Rate</div>
                <div className="text-[10px] font-bold text-gray-400">{messagesOpened} / {messagesSent} sent</div>
                <div className="w-full h-2 bg-gray-200 rounded-full mt-4 overflow-hidden border border-gray-100">
                  <div className="h-full bg-blue-500 transition-all duration-1000" style={{ width: `${Math.min(openRate, 100)}%` }}></div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100 shadow-sm transition-all hover:border-indigo-200">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center border border-indigo-100">
                    <MousePointerClick className="w-5 h-5 text-indigo-500" />
                  </div>
                  <span className="text-2xl font-black text-[#1E3A8A]">{clickRate.toFixed(1)}%</span>
                </div>
                <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Click Rate</div>
                <div className="text-[10px] font-bold text-gray-400">{clicks} / {messagesOpened} opened</div>
                <div className="w-full h-2 bg-gray-200 rounded-full mt-4 overflow-hidden border border-gray-100">
                  <div className="h-full bg-indigo-500 transition-all duration-1000" style={{ width: `${Math.min(clickRate, 100)}%` }}></div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100 shadow-sm transition-all hover:border-emerald-200">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center border border-emerald-100">
                    <ShoppingBag className="w-5 h-5 text-emerald-500" />
                  </div>
                  <span className="text-2xl font-black text-[#1E3A8A]">{conversionRate.toFixed(1)}%</span>
                </div>
                <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Conversion Rate</div>
                <div className="text-[10px] font-bold text-gray-400">{purchases} / {clicks} clicks</div>
                <div className="w-full h-2 bg-gray-200 rounded-full mt-4 overflow-hidden border border-gray-100">
                  <div className="h-full bg-emerald-500 transition-all duration-1000" style={{ width: `${Math.min(conversionRate, 100)}%` }}></div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="glass-panel p-6 bg-white border border-gray-100 shadow-sm">
            <h3 className="text-[10px] font-bold text-gray-400 mb-6 uppercase tracking-widest">Analysis Summary</h3>
            <div className="text-gray-600 text-sm leading-relaxed space-y-4">
              <p className="font-medium italic">
                Targeting the <span className="font-black text-[#3B82F6]">{segment}</span> segment via <span className="font-black text-[#3B82F6]">{channel}</span> yields a projected conversion rate of <span className="font-black text-[#1E3A8A]">{conversionRate.toFixed(1)}%</span>.
              </p>
              {openRate < 20 && (
                <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl text-rose-700 text-xs font-bold flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                  <span>CRITICAL: Open rates are exceptionally low. Consider revising subject lines or optimizing delivery times.</span>
                </div>
              )}
              {conversionRate > 5 && (
                <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-700 text-xs font-bold flex items-center gap-2 shadow-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>STRATEGIC OPPORTUNITY: Conversion rate is above benchmark. This strategy is recommended for immediate scaling.</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
