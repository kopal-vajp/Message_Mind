"use client";

import { useState, useEffect } from "react";
import Papa from "papaparse";
import { User, Activity, AlertCircle, X, ExternalLink, Calendar, MessageCircle, MousePointerClick, ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";
import { processDataset, ProcessedUser } from "@/lib/data-processor";

export default function UserInsights() {
  const [data, setData] = useState<ProcessedUser[]>([]);
  const [selectedUser, setSelectedUser] = useState<ProcessedUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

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

  return (
    <div className="h-full flex gap-6">
      {/* Main Table Area */}
      <div className={cn(
        "flex-1 flex flex-col space-y-4 transition-all duration-300",
        selectedUser ? "w-2/3 pr-6" : "w-full"
      )}>
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">User Insights</h1>
          <p className="text-sm text-slate-400 mt-1">Deep dive into individual customer behavior and risk factors.</p>
        </div>

        <div className="glass-panel flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-auto">
            {isLoading ? (
              <div className="flex items-center justify-center h-full">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div>
              </div>
            ) : (
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-400 uppercase bg-slate-900/50 sticky top-0 z-10 shadow-sm border-b border-slate-700">
                  <tr>
                    <th className="px-6 py-4 font-medium whitespace-nowrap">User ID</th>
                    <th className="px-6 py-4 font-medium whitespace-nowrap">Engagement</th>
                    <th className="px-6 py-4 font-medium whitespace-nowrap">Segment</th>
                    <th className="px-6 py-4 font-medium whitespace-nowrap">Churn Risk</th>
                    <th className="px-6 py-4 font-medium whitespace-nowrap">Channel</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {data.map((user, i) => (
                    <tr 
                      key={user.user_id} 
                      onClick={() => setSelectedUser(user)}
                      className={cn(
                        "cursor-pointer transition-colors",
                        selectedUser?.user_id === user.user_id 
                          ? "bg-indigo-500/10 border-l-2 border-indigo-500" 
                          : "hover:bg-slate-800/30 border-l-2 border-transparent"
                      )}
                    >
                      <td className="px-6 py-3 font-medium text-slate-200">{user.user_id}</td>
                      <td className="px-6 py-3">
                        <span className="font-medium text-white">{user.engagement_score}</span>
                      </td>
                      <td className="px-6 py-3">
                        <span className={cn(
                          "px-2.5 py-1 rounded-full text-xs font-medium border",
                          user.segment === "High Value" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                          user.segment === "Medium" ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                          "bg-red-500/10 text-red-400 border-red-500/20"
                        )}>
                          {user.segment}
                        </span>
                      </td>
                      <td className="px-6 py-3">
                        <span className={cn(
                          "flex items-center gap-1 text-xs font-medium uppercase tracking-wider",
                          user.churn_risk === "high" ? "text-red-400" :
                          user.churn_risk === "medium" ? "text-amber-400" :
                          "text-emerald-400"
                        )}>
                          {user.churn_risk === "high" && <AlertCircle className="w-3 h-3" />}
                          {user.churn_risk}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-slate-400">{user.preferred_channel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

      {/* Side Panel */}
      {selectedUser && (
        <div className="w-1/3 glass-panel flex flex-col overflow-hidden animate-in slide-in-from-right duration-300">
          <div className="p-4 border-b border-slate-700/50 flex items-center justify-between bg-slate-800/30">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
                <User className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-white">{selectedUser.user_id}</h3>
                <p className="text-xs text-slate-400">{selectedUser.customer_type} Customer</p>
              </div>
            </div>
            <button 
              onClick={() => setSelectedUser(null)}
              className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                <p className="text-xs font-medium text-slate-400 mb-1">Engagement</p>
                <div className="flex items-end gap-2">
                  <span className="text-2xl font-bold text-white">{selectedUser.engagement_score}</span>
                  <span className="text-xs text-slate-500 mb-1">/ 100</span>
                </div>
              </div>
              <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                <p className="text-xs font-medium text-slate-400 mb-1">Segment</p>
                <span className={cn(
                  "inline-block mt-1 px-2.5 py-1 rounded-full text-xs font-medium border",
                  selectedUser.segment === "High Value" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                  selectedUser.segment === "Medium" ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                  "bg-red-500/10 text-red-400 border-red-500/20"
                )}>
                  {selectedUser.segment}
                </span>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider">Demographics</h4>
              <div className="space-y-3 bg-slate-900/30 rounded-xl p-4 border border-slate-800">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-400">Age</span>
                  <span className="text-sm font-medium text-slate-200">{selectedUser.age}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-400">Est. Income</span>
                  <span className="text-sm font-medium text-slate-200">${selectedUser.income.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-400">Preferred Channel</span>
                  <span className="text-sm font-medium text-indigo-400">{selectedUser.preferred_channel}</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider">Behavioral Summary</h4>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-300">Messages Opened</span>
                      <span className="font-bold text-white">{selectedUser.messages_opened} / {selectedUser.messages_sent}</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-800 rounded-full mt-1.5 overflow-hidden">
                      <div className="h-full bg-blue-500" style={{ width: `${(selectedUser.messages_opened / (selectedUser.messages_sent || 1)) * 100}%` }}></div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400">
                    <MousePointerClick className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-300">Link Clicks</span>
                      <span className="font-bold text-white">{selectedUser.clicks}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                    <ShoppingCart className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-300">Purchases</span>
                      <span className="font-bold text-white">{selectedUser.purchases}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider">Recent Activity</h4>
              <div className="flex items-center gap-3 bg-slate-900/30 rounded-xl p-4 border border-slate-800">
                <Calendar className="w-5 h-5 text-slate-500" />
                <div>
                  <div className="text-sm text-slate-300">Last Active</div>
                  <div className="text-xs text-slate-500">{new Date(selectedUser.last_active).toLocaleString()}</div>
                </div>
              </div>
            </div>
            
            {/* AI Recommendation stub */}
            <div className="mt-6 bg-gradient-to-br from-indigo-500/10 to-purple-600/10 rounded-xl p-4 border border-indigo-500/20">
              <h4 className="text-xs font-bold text-indigo-400 mb-2 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> AI Insight
              </h4>
              <p className="text-xs text-indigo-200/80 leading-relaxed">
                {selectedUser.segment === "At Risk" 
                  ? "User shows high churn probability. Recommend retention campaign via SMS with a strong incentive." 
                  : selectedUser.segment === "High Value"
                  ? "Highly engaged user. Prime candidate for cross-selling premium products via WhatsApp."
                  : "Moderate engagement. A/B test email subject lines to improve open rates."}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
