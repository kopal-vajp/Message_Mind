"use client";

import { useState, useEffect } from "react";
import { User, Activity, AlertCircle, X, ExternalLink, Calendar, MessageCircle, MousePointerClick, ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProcessedUser } from "@/lib/data-processor";
import { useData } from "@/lib/DataContext";

export default function UserInsights() {
  const { data, isLoading } = useData();
  const [selectedUser, setSelectedUser] = useState<ProcessedUser | null>(null);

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
          <User className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-black text-[#1E3A8A]">No User Data</h2>
        <p className="text-gray-500 max-w-sm mt-3 font-medium">Please go to the Data Explorer and upload a CSV dataset to view deep user insights.</p>
        <button 
          onClick={() => window.location.href = '/'}
          className="mt-8 bg-[#3B82F6] text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-blue-500/20 hover:bg-[#2563EB] transition-all active:scale-95"
        >
          Go to Data Explorer
        </button>
      </div>
    );
  }

  return (
    <div className="h-full flex gap-6">
      {/* Main Table Area */}
      <div className={cn(
        "flex-1 flex flex-col space-y-4 transition-all duration-300",
        selectedUser ? "w-2/3 pr-6" : "w-full"
      )}>
        <div>
          <h1 className="text-2xl font-extrabold text-[#1E3A8A] tracking-tight">User Insights</h1>
          <p className="text-sm text-gray-500 mt-1">Deep dive into individual customer behavior and risk factors.</p>
        </div>

        <div className="glass-panel flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-auto">
            {isLoading ? (
              <div className="flex items-center justify-center h-full">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>
            ) : (
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-[#1E3A8A] uppercase bg-gray-50 sticky top-0 z-10 font-bold border-b border-gray-200 shadow-sm">
                  <tr>
                    <th className="px-6 py-4 whitespace-nowrap">User ID</th>
                    <th className="px-6 py-4 whitespace-nowrap">Engagement</th>
                    <th className="px-6 py-4 whitespace-nowrap">Segment</th>
                    <th className="px-6 py-4 whitespace-nowrap">Churn Risk</th>
                    <th className="px-6 py-4 whitespace-nowrap">Channel</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  {data.map((user, i) => (
                    <tr 
                      key={user.user_id} 
                      onClick={() => setSelectedUser(user)}
                      className={cn(
                        "cursor-pointer transition-all duration-200",
                        selectedUser?.user_id === user.user_id 
                          ? "bg-blue-50/50 border-l-4 border-[#3B82F6]" 
                          : "hover:bg-gray-50 border-l-4 border-transparent"
                      )}
                    >
                      <td className="px-6 py-4 font-bold text-gray-700">{user.user_id}</td>
                      <td className="px-6 py-4">
                        <span className="font-extrabold text-[#1E3A8A]">{user.engagement_score}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          "px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider shadow-sm",
                          user.segment === "High Value" ? "bg-emerald-50 text-emerald-700" :
                          user.segment === "Medium" ? "bg-amber-50 text-amber-700" :
                          "bg-rose-50 text-rose-700"
                        )}>
                          {user.segment}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          "flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest",
                          user.churn_risk === "high" ? "text-rose-600" :
                          user.churn_risk === "medium" ? "text-amber-600" :
                          "text-emerald-600"
                        )}>
                          {user.churn_risk === "high" && <AlertCircle className="w-3.5 h-3.5" />}
                          {user.churn_risk}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-500 font-medium">{user.preferred_channel}</td>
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
        <div className="w-1/3 bg-white border-l border-gray-100 flex flex-col overflow-hidden animate-in slide-in-from-right duration-300 shadow-[-10px_0_30px_-15px_rgba(0,0,0,0.05)]">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#1E3A8A] flex items-center justify-center shadow-lg shadow-blue-900/10 text-white font-bold">
                {selectedUser.user_id.charAt(0)}
              </div>
              <div>
                <h3 className="font-bold text-[#1E3A8A]">{selectedUser.user_id}</h3>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{selectedUser.customer_type} Customer</p>
              </div>
            </div>
            <button 
              onClick={() => setSelectedUser(null)}
              className="p-2 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-white">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 shadow-sm">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Engagement</p>
                <div className="flex items-end gap-1.5">
                  <span className="text-2xl font-black text-[#1E3A8A]">{selectedUser.engagement_score}</span>
                  <span className="text-xs font-bold text-gray-300 mb-1.5">/100</span>
                </div>
              </div>
              <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 shadow-sm">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Segment</p>
                <span className={cn(
                  "inline-block mt-1 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider shadow-sm",
                  selectedUser.segment === "High Value" ? "bg-emerald-50 text-emerald-700" :
                  selectedUser.segment === "Medium" ? "bg-amber-50 text-amber-700" :
                  "bg-rose-50 text-rose-700"
                )}>
                  {selectedUser.segment}
                </span>
              </div>
            </div>

            <div>
              <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Demographics</h4>
              <div className="space-y-1 bg-gray-50/50 rounded-2xl p-2 border border-gray-100">
                <div className="flex justify-between items-center p-3 rounded-xl">
                  <span className="text-sm font-semibold text-gray-500">Age</span>
                  <span className="text-sm font-extrabold text-[#1E3A8A]">{selectedUser.age}</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-xl bg-white shadow-sm border border-gray-100">
                  <span className="text-sm font-semibold text-gray-500">Est. Income</span>
                  <span className="text-sm font-extrabold text-[#1E3A8A]">${selectedUser.income.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-xl">
                  <span className="text-sm font-semibold text-gray-500">Preferred Channel</span>
                  <span className="text-sm font-extrabold text-[#3B82F6]">{selectedUser.preferred_channel}</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Behavioral Summary</h4>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shadow-sm border border-blue-100">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-end mb-1.5">
                      <span className="text-xs font-bold text-gray-500">Messages Opened</span>
                      <span className="text-sm font-black text-[#1E3A8A]">{selectedUser.messages_opened} <span className="text-[10px] text-gray-300 font-bold">/ {selectedUser.messages_sent}</span></span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden border border-gray-200">
                      <div className="h-full bg-[#3B82F6] transition-all duration-1000" style={{ width: `${(selectedUser.messages_opened / (selectedUser.messages_sent || 1)) * 100}%` }}></div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 shadow-sm border border-indigo-100">
                    <MousePointerClick className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between text-xs font-bold text-gray-500 mb-1">
                      <span>Link Clicks</span>
                      <span className="text-sm font-black text-[#1E3A8A]">{selectedUser.clicks}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 shadow-sm border border-emerald-100">
                    <ShoppingCart className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between text-xs font-bold text-gray-500 mb-1">
                      <span>Purchases</span>
                      <span className="text-sm font-black text-[#1E3A8A]">{selectedUser.purchases}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="pt-2">
              <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Recent Activity</h4>
              <div className="flex items-center gap-3 bg-gray-50 rounded-2xl p-4 border border-gray-100 shadow-sm">
                <Calendar className="w-5 h-5 text-gray-400" />
                <div>
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Last Active</div>
                  <div className="text-xs font-bold text-gray-700">{new Date(selectedUser.last_active).toLocaleString()}</div>
                </div>
              </div>
            </div>
            
            {/* AI Recommendation stub */}
            <div className="mt-8 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-5 border border-blue-100 shadow-sm">
              <h4 className="text-[10px] font-bold text-[#3B82F6] mb-2.5 flex items-center gap-1.5 uppercase tracking-widest">
                <Activity className="w-3.5 h-3.5" /> Vera Insight
              </h4>
              <p className="text-xs font-bold text-[#1E3A8A]/70 leading-relaxed italic">
                "{selectedUser.segment === "At Risk" 
                  ? "User shows high churn probability. Recommend immediate retention campaign via SMS with a high-value incentive." 
                  : selectedUser.segment === "High Value"
                  ? "Highly engaged user. Prime candidate for cross-selling premium products via direct WhatsApp outreach."
                  : "Moderate engagement profile. Recommend A/B testing multi-channel messaging to optimize re-engagement."}"
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
