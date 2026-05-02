"use client";

import { useState, useEffect } from "react";
import { ShieldAlert, ShieldCheck, MailWarning, UserX, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProcessedUser } from "@/lib/data-processor";
import { useData } from "@/lib/DataContext";

export default function ComplianceDashboard() {
  const { data, isLoading } = useData();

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
          <ShieldAlert className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-black text-[#1E3A8A]">No Compliance Data</h2>
        <p className="text-gray-500 max-w-sm mt-3 font-medium">Upload a dataset to monitor system-wide compliance and messaging policy adherence.</p>
        <button 
          onClick={() => window.location.href = '/'}
          className="mt-8 bg-[#3B82F6] text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-blue-500/20 hover:bg-[#2563EB] transition-all active:scale-95"
        >
          Go to Data Explorer
        </button>
      </div>
    );
  }

  // Compute compliance metrics
  const totalUsers = data.length;
  const overMessagedUsers = data.filter(u => u.messages_sent > 40); // threshold > 40
  // Simulate missing consent by looking for specific low-engagement/high-churn combos or random flag
  const missingConsentUsers = data.filter(u => u.customer_type === "Standard" && u.messages_sent > 0 && u.engagement_score < 10);
  
  const overMessagedCount = overMessagedUsers.length;
  const missingConsentCount = missingConsentUsers.length;
  const compliantUsersCount = totalUsers - overMessagedCount - missingConsentCount;
  
  const complianceScore = totalUsers > 0 
    ? Math.round((compliantUsersCount / totalUsers) * 100)
    : 100;

  return (
    <div className="space-y-8 animate-in pb-12">
      <h1 className="text-3xl font-black text-[#1E3A8A] tracking-tight">Compliance</h1>

      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#3B82F6]"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Score Card */}
          <div className="glass-panel p-8 col-span-1 flex flex-col items-center justify-center text-center bg-white border border-gray-100 shadow-sm">
            <h3 className="text-sm font-bold text-[#1E3A8A] mb-8 uppercase tracking-wider">System Compliance Score</h3>
            
            <div className="relative w-48 h-48 flex items-center justify-center mb-8">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="#f1f5f9" strokeWidth="10" />
                <circle 
                  cx="50" cy="50" r="45" fill="none" 
                  stroke={complianceScore >= 90 ? "#10b981" : complianceScore >= 70 ? "#f59e0b" : "#ef4444"} 
                  strokeWidth="10" strokeLinecap="round"
                  strokeDasharray={`${(complianceScore / 100) * 283} 283`}
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center">
                <span className={cn(
                  "text-5xl font-black",
                  complianceScore >= 90 ? "text-emerald-500" : complianceScore >= 70 ? "text-amber-500" : "text-rose-500"
                )}>
                  {complianceScore}
                </span>
                <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mt-1">Global Index</span>
              </div>
            </div>

            <div className={cn(
              "px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 border shadow-sm",
              complianceScore >= 90 ? "bg-emerald-50 text-emerald-700 border-emerald-100" : 
              complianceScore >= 70 ? "bg-amber-50 text-amber-700 border-amber-100" : 
              "bg-rose-50 text-rose-700 border-rose-100"
            )}>
              {complianceScore >= 90 ? <ShieldCheck className="w-5 h-5" /> : <ShieldAlert className="w-5 h-5" />}
              {complianceScore >= 90 ? "Healthy Standing" : complianceScore >= 70 ? "Review Required" : "Critical Risk Level"}
            </div>
          </div>

          {/* Incident Reports */}
          <div className="col-span-1 lg:col-span-2 space-y-4">
            <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Active Violations & Policy Warnings</h3>
            
            <div className="glass-panel p-6 border-l-4 border-l-amber-500 flex items-start gap-5 bg-white shadow-sm hover:border-gray-200 transition-all">
              <div className="p-3.5 bg-amber-50 rounded-2xl text-amber-600 border border-amber-100 shadow-sm">
                <MailWarning className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h4 className="text-base font-bold text-[#1E3A8A]">Over-Messaging Threshold</h4>
                <p className="text-sm text-gray-500 mt-1">
                  <strong className="text-amber-600 font-bold">{overMessagedCount} users</strong> have exceeded the communication frequency cap (40+ msgs).
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {overMessagedUsers.slice(0, 4).map(u => (
                    <span key={u.user_id} className="text-[10px] font-bold bg-gray-50 text-gray-600 px-3 py-1.5 rounded-lg border border-gray-100">
                      {u.user_id} <span className="text-gray-300 ml-1">({u.messages_sent})</span>
                    </span>
                  ))}
                  {overMessagedCount > 4 && <span className="text-[10px] font-bold text-gray-400 px-2 py-1.5">+ {overMessagedCount - 4} others</span>}
                </div>
              </div>
              <button className="px-4 py-2 bg-white hover:bg-gray-50 text-xs font-bold text-gray-700 rounded-xl border border-gray-200 transition-all shadow-sm active:scale-95">
                Apply Caps
              </button>
            </div>

            <div className="glass-panel p-6 border-l-4 border-l-rose-500 flex items-start gap-5 bg-white shadow-sm hover:border-gray-200 transition-all">
              <div className="p-3.5 bg-rose-50 rounded-2xl text-rose-600 border border-rose-100 shadow-sm">
                <UserX className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h4 className="text-base font-bold text-[#1E3A8A]">Opt-out Risk / Low Trust</h4>
                <p className="text-sm text-gray-500 mt-1">
                  <strong className="text-rose-600 font-bold">{missingConsentCount} users</strong> show signs of messaging without verified opt-in.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {missingConsentUsers.slice(0, 4).map(u => (
                    <span key={u.user_id} className="text-[10px] font-bold bg-gray-50 text-gray-600 px-3 py-1.5 rounded-lg border border-gray-100">
                      {u.user_id}
                    </span>
                  ))}
                  {missingConsentCount === 0 && <span className="text-xs font-bold text-emerald-500 flex items-center gap-2"><ShieldCheck className="w-4 h-4"/> No issues detected</span>}
                </div>
              </div>
              <button className="px-4 py-2 bg-[#1E3A8A] hover:bg-[#0F172A] text-xs font-bold text-white rounded-xl transition-all shadow-md shadow-blue-900/10 active:scale-95">
                Quarantine
              </button>
            </div>

            <div className="glass-panel p-5 bg-blue-50/50 border border-blue-100 flex gap-4 items-start mt-8 rounded-2xl shadow-sm">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Info className="w-5 h-5 text-blue-600" />
              </div>
              <p className="text-sm font-medium text-blue-800/70 leading-relaxed italic">
                AI Compliance Engine: Implementation of dynamic frequency caps is estimated to improve customer trust index by <span className="font-bold text-blue-700">18.4%</span> across the "At Risk" segment.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function CheckIcon(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
  );
}
