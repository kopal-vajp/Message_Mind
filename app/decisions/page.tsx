"use client";

import { useState, useEffect } from "react";
import { BrainCircuit, AlertTriangle, TrendingUp, ShieldCheck, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProcessedUser } from "@/lib/data-processor";
import { useData } from "@/lib/DataContext";

type Decision = {
  id: string;
  target: string;
  decision: string;
  reason: string;
  impact: string;
  risk: "Low" | "Medium" | "High";
  confidence: number;
  icon: any;
};

export default function DecisionPanel() {
  const { data, isLoading } = useData();
  const [decisions, setDecisions] = useState<Decision[]>([]);

  useEffect(() => {
    if (data.length > 0) {
      generateDecisions(data);
    }
  }, [data]);

  const generateDecisions = (users: ProcessedUser[]) => {
    const newDecisions: Decision[] = [];
    
    const highValue = users.filter(u => u.segment === "High Value");
    const atRisk = users.filter(u => u.segment === "At Risk");
    const medium = users.filter(u => u.segment === "Medium");

    if (highValue.length > 0) {
      newDecisions.push({
        id: "d1",
        target: "High Value Segment",
        decision: "Deploy Aggressive Cross-Sell Campaign via WhatsApp",
        reason: `Segment shows high engagement (>70) and low churn. Conversion probability is optimal for premium products.`,
        impact: `Expected +15% increase in MRR from this segment.`,
        risk: "Low",
        confidence: 92,
        icon: <TrendingUp className="w-5 h-5 text-emerald-400" />
      });
    }

    if (atRisk.length > 0) {
      newDecisions.push({
        id: "d2",
        target: "At Risk Segment",
        decision: "Execute Immediate Retention Strategy (20% Discount Offer)",
        reason: `Segment exhibits low engagement and high churn indicators. Immediate intervention required to prevent drop-off.`,
        impact: `Expected to recover 30% of at-risk users.`,
        risk: "High",
        confidence: 78,
        icon: <AlertTriangle className="w-5 h-5 text-red-400" />
      });
    }

    if (medium.length > 0) {
      newDecisions.push({
        id: "d3",
        target: "Medium Engagement Segment",
        decision: "Initiate Value-Nurture Email Sequence",
        reason: `Users are active but not converting at high rates. Educational content will build trust before hard-selling.`,
        impact: `Expected to shift 10% of users to High Value within 30 days.`,
        risk: "Medium",
        confidence: 85,
        icon: <ShieldCheck className="w-5 h-5 text-amber-400" />
      });
    }

    setDecisions(newDecisions);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#1E3A8A] tracking-tight">AI Decision Panel</h1>
        <p className="text-sm text-gray-500 mt-1">Algorithmic recommendations generated from active dataset parameters.</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#3B82F6]"></div>
          </div>
        ) : decisions.length === 0 ? (
          <div className="glass-panel p-12 text-center bg-white border border-gray-100 shadow-sm flex flex-col items-center">
            <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-4 text-gray-300">
              <BrainCircuit className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-[#1E3A8A]">No Decisions Available</h3>
            <p className="text-sm text-gray-400 max-w-xs mt-2">Upload a dataset or update parameters to generate strategic recommendations.</p>
          </div>
        ) : (
          decisions.map((d) => (
            <div key={d.id} className="glass-panel p-8 border-l-4 border-l-[#3B82F6] relative overflow-hidden group bg-white shadow-sm hover:border-gray-200 transition-all">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <BrainCircuit className="w-48 h-48 text-[#1E3A8A]" />
              </div>
              
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-100 shadow-sm">
                      {d.icon}
                    </div>
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-widest text-[#3B82F6] mb-1.5">{d.target}</div>
                      <h2 className="text-xl font-extrabold text-[#1E3A8A]">{d.decision}</h2>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">AI Confidence</div>
                    <div className="text-3xl font-black text-emerald-500 flex items-center justify-end gap-1.5">
                      {d.confidence}%
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                  <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 shadow-sm hover:bg-white transition-all">
                    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Algorithmic Reasoning</div>
                    <p className="text-sm text-gray-600 leading-relaxed font-medium italic">"{d.reason}"</p>
                  </div>
                  
                  <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 shadow-sm hover:bg-white transition-all">
                    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Expected Impact</div>
                    <p className="text-sm text-gray-600 leading-relaxed font-bold">{d.impact}</p>
                  </div>

                  <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-center items-center text-center">
                    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Execution Risk</div>
                    <span className={cn(
                      "px-4 py-2 rounded-xl text-xs font-bold border shadow-sm",
                      d.risk === "Low" ? "bg-emerald-50 text-emerald-700 border-emerald-100" :
                      d.risk === "Medium" ? "bg-amber-50 text-amber-700 border-amber-100" :
                      "bg-rose-50 text-rose-700 border-rose-100"
                    )}>
                      {d.risk} Risk Protocol
                    </span>
                  </div>
                </div>
                
                <div className="mt-8 flex items-center gap-3 pt-6 border-t border-gray-50">
                  <button className="bg-[#3B82F6] hover:bg-[#2563EB] text-white text-xs font-bold py-3 px-8 rounded-xl flex items-center gap-2 transition-all shadow-md shadow-blue-500/10 active:scale-95">
                    <Zap className="w-4 h-4 fill-current" />
                    Approve & Deploy
                  </button>
                  <button className="bg-white hover:bg-gray-50 text-gray-600 border border-gray-200 text-xs font-bold py-3 px-8 rounded-xl transition-all shadow-sm active:scale-95">
                    Refine Parameters
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
