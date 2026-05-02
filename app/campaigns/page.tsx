"use client";

import { useState, useEffect } from "react";
import Papa from "papaparse";
import { Filter, PlayCircle, BarChart3, MessageSquare, MousePointerClick, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import { processDataset, ProcessedUser } from "@/lib/data-processor";

export default function CampaignAnalysis() {
  const [data, setData] = useState<ProcessedUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Form state
  const [channel, setChannel] = useState("All");
  const [segment, setSegment] = useState("All");

  useEffect(() => {
    fetch("/demo-data.csv")
      .then((res) => res.text())
      .then((csv) => {
        Papa.parse(csv, {
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            setData(processDataset(results.data));
            setIsLoading(false);
          },
        });
      });
  }, []);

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
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Campaign Analysis</h1>
        <p className="text-sm text-slate-400 mt-1">Simulate and evaluate campaign strategies across segments.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Configuration Panel */}
        <div className="glass-panel p-6 col-span-1 lg:col-span-1 space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-700/50 pb-4">
            <Filter className="w-5 h-5 text-indigo-400" />
            <h2 className="text-lg font-semibold text-white">Parameters</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2 uppercase tracking-wider">Channel</label>
              <select 
                value={channel} 
                onChange={(e) => setChannel(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="All">All Channels</option>
                <option value="Email">Email</option>
                <option value="WhatsApp">WhatsApp</option>
                <option value="SMS">SMS</option>
                <option value="Instagram">Instagram</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2 uppercase tracking-wider">Target Segment</label>
              <select 
                value={segment} 
                onChange={(e) => setSegment(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="All">All Segments</option>
                <option value="High Value">High Value</option>
                <option value="Medium">Medium</option>
                <option value="At Risk">At Risk</option>
              </select>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-700/50">
            <button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors">
              <PlayCircle className="w-4 h-4" />
              Run Simulation
            </button>
          </div>
        </div>

        {/* Results Panel */}
        <div className="col-span-1 lg:col-span-3 space-y-6">
          {/* Main Funnel Metrics */}
          <div className="glass-panel p-6">
            <div className="flex items-center gap-2 mb-6">
              <BarChart3 className="w-5 h-5 text-emerald-400" />
              <h3 className="text-lg font-semibold text-white">Expected Performance</h3>
              <span className="ml-auto text-xs font-medium text-slate-500 bg-slate-800 px-2 py-1 rounded-md border border-slate-700">
                Sample Size: {filteredData.length} Users
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-blue-400" />
                  </div>
                  <span className="text-2xl font-bold text-white">{openRate.toFixed(1)}%</span>
                </div>
                <div className="text-sm font-medium text-slate-300">Open Rate</div>
                <div className="text-xs text-slate-500 mt-1">{messagesOpened} / {messagesSent} sent</div>
                <div className="w-full h-1.5 bg-slate-900 rounded-full mt-3 overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: `${Math.min(openRate, 100)}%` }}></div>
                </div>
              </div>

              <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                    <MousePointerClick className="w-5 h-5 text-purple-400" />
                  </div>
                  <span className="text-2xl font-bold text-white">{clickRate.toFixed(1)}%</span>
                </div>
                <div className="text-sm font-medium text-slate-300">Click Rate</div>
                <div className="text-xs text-slate-500 mt-1">{clicks} / {messagesOpened} opened</div>
                <div className="w-full h-1.5 bg-slate-900 rounded-full mt-3 overflow-hidden">
                  <div className="h-full bg-purple-500 rounded-full" style={{ width: `${Math.min(clickRate, 100)}%` }}></div>
                </div>
              </div>

              <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                    <ShoppingBag className="w-5 h-5 text-emerald-400" />
                  </div>
                  <span className="text-2xl font-bold text-white">{conversionRate.toFixed(1)}%</span>
                </div>
                <div className="text-sm font-medium text-slate-300">Conversion Rate</div>
                <div className="text-xs text-slate-500 mt-1">{purchases} / {clicks} clicks</div>
                <div className="w-full h-1.5 bg-slate-900 rounded-full mt-3 overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${Math.min(conversionRate, 100)}%` }}></div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="glass-panel p-6">
            <h3 className="text-sm font-semibold text-slate-300 mb-4 uppercase tracking-wider">Analysis Summary</h3>
            <div className="text-slate-400 text-sm leading-relaxed space-y-4">
              <p>
                Targeting the <span className="font-semibold text-indigo-400">{segment}</span> segment via <span className="font-semibold text-indigo-400">{channel}</span> yields a projected conversion rate of <span className="font-semibold text-white">{conversionRate.toFixed(1)}%</span>.
              </p>
              {openRate < 20 && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400">
                  <strong>Warning:</strong> Open rates are exceptionally low. Consider revising subject lines or sending times before deployment.
                </div>
              )}
              {conversionRate > 10 && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-400">
                  <strong>Positive Signal:</strong> Conversion rate is above industry average. This combination is highly recommended for scaling.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
