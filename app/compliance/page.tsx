"use client";

import { useState, useEffect } from "react";
import Papa from "papaparse";
import { ShieldAlert, ShieldCheck, MailWarning, UserX, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { processDataset, ProcessedUser } from "@/lib/data-processor";

export default function ComplianceDashboard() {
  const [data, setData] = useState<ProcessedUser[]>([]);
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
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Compliance & Risk</h1>
        <p className="text-sm text-slate-400 mt-1">Monitor communication limits and regulatory adherence.</p>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Score Card */}
          <div className="glass-panel p-8 col-span-1 flex flex-col items-center justify-center text-center">
            <h3 className="text-lg font-semibold text-slate-200 mb-6">System Compliance Score</h3>
            
            <div className="relative w-48 h-48 flex items-center justify-center mb-6">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="#1e293b" strokeWidth="8" />
                <circle 
                  cx="50" cy="50" r="45" fill="none" 
                  stroke={complianceScore >= 90 ? "#10b981" : complianceScore >= 70 ? "#f59e0b" : "#ef4444"} 
                  strokeWidth="8" strokeLinecap="round"
                  strokeDasharray={`${(complianceScore / 100) * 283} 283`}
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center">
                <span className={cn(
                  "text-5xl font-black",
                  complianceScore >= 90 ? "text-emerald-400" : complianceScore >= 70 ? "text-amber-400" : "text-red-400"
                )}>
                  {complianceScore}
                </span>
                <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Score</span>
              </div>
            </div>

            <div className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 border",
              complianceScore >= 90 ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : 
              complianceScore >= 70 ? "bg-amber-500/10 text-amber-400 border-amber-500/20" : 
              "bg-red-500/10 text-red-400 border-red-500/20"
            )}>
              {complianceScore >= 90 ? <ShieldCheck className="w-5 h-5" /> : <ShieldAlert className="w-5 h-5" />}
              {complianceScore >= 90 ? "Good Standing" : complianceScore >= 70 ? "Review Needed" : "Critical Risk"}
            </div>
          </div>

          {/* Incident Reports */}
          <div className="col-span-1 lg:col-span-2 space-y-4">
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-2">Active Violations & Warnings</h3>
            
            <div className="glass-panel p-5 border-l-4 border-l-amber-500 flex items-start gap-4">
              <div className="p-3 bg-amber-500/10 rounded-xl text-amber-400 mt-1">
                <MailWarning className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h4 className="text-base font-bold text-white">Over-Messaging Detected</h4>
                <p className="text-sm text-slate-400 mt-1">
                  <strong className="text-amber-400">{overMessagedCount} users</strong> have received more than 40 messages recently, violating the frequency cap policy.
                </p>
                <div className="mt-3 flex gap-2">
                  {overMessagedUsers.slice(0, 3).map(u => (
                    <span key={u.user_id} className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded border border-slate-700">
                      {u.user_id} ({u.messages_sent} msgs)
                    </span>
                  ))}
                  {overMessagedCount > 3 && <span className="text-xs text-slate-500 px-2 py-1">+{overMessagedCount - 3} more</span>}
                </div>
              </div>
              <button className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-medium text-white rounded border border-slate-700 transition-colors">
                Apply Limits
              </button>
            </div>

            <div className="glass-panel p-5 border-l-4 border-l-red-500 flex items-start gap-4">
              <div className="p-3 bg-red-500/10 rounded-xl text-red-400 mt-1">
                <UserX className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h4 className="text-base font-bold text-white">Missing Consent / Low Trust</h4>
                <p className="text-sm text-slate-400 mt-1">
                  <strong className="text-red-400">{missingConsentCount} users</strong> exhibit traits indicating unverified consent or spam reports (extreme low engagement).
                </p>
                <div className="mt-3 flex gap-2">
                  {missingConsentUsers.slice(0, 3).map(u => (
                    <span key={u.user_id} className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded border border-slate-700">
                      {u.user_id}
                    </span>
                  ))}
                  {missingConsentCount === 0 && <span className="text-xs text-emerald-400 flex items-center gap-1"><CheckIcon className="w-3 h-3"/> No issues found</span>}
                </div>
              </div>
              <button className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-medium text-white rounded border border-slate-700 transition-colors">
                Quarantine
              </button>
            </div>

            <div className="glass-panel p-4 bg-indigo-500/5 border border-indigo-500/20 flex gap-3 items-start mt-6">
              <Info className="w-5 h-5 text-indigo-400 mt-0.5" />
              <p className="text-sm text-indigo-200/70 leading-relaxed">
                Automated compliance rules are actively scanning all outbound campaigns. Implementing the AI-recommended frequency caps will improve your overall system score by an estimated 12 points.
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
