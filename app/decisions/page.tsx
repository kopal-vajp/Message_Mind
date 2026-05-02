"use client";

import { useState, useEffect } from "react";
import Papa from "papaparse";
import { BrainCircuit, AlertTriangle, TrendingUp, ShieldCheck, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { processDataset, ProcessedUser } from "@/lib/data-processor";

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
  const [data, setData] = useState<ProcessedUser[]>([]);
  const [decisions, setDecisions] = useState<Decision[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("/demo-data.csv")
      .then((res) => res.text())
      .then((csv) => {
        Papa.parse(csv, {
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            const processed = processDataset(results.data);
            setData(processed);
            generateDecisions(processed);
            setIsLoading(false);
          },
        });
      });
  }, []);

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
        <h1 className="text-2xl font-bold text-white tracking-tight">AI Decision Panel</h1>
        <p className="text-sm text-slate-400 mt-1">Algorithmic recommendations generated from active dataset parameters.</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div>
          </div>
        ) : (
          decisions.map((d) => (
            <div key={d.id} className="glass-panel p-6 border-l-4 border-l-indigo-500 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                <BrainCircuit className="w-32 h-32 text-indigo-500" />
              </div>
              
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-slate-800 border border-slate-700">
                      {d.icon}
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-1">{d.target}</div>
                      <h2 className="text-xl font-bold text-white">{d.decision}</h2>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-sm text-slate-400">Confidence</div>
                    <div className="text-2xl font-bold text-emerald-400 flex items-center justify-end gap-1">
                      {d.confidence}%
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                  <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
                    <div className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Algorithmic Reasoning</div>
                    <p className="text-sm text-slate-300 leading-relaxed">{d.reason}</p>
                  </div>
                  
                  <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
                    <div className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Expected Impact</div>
                    <p className="text-sm text-slate-300 leading-relaxed">{d.impact}</p>
                  </div>

                  <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800 flex flex-col justify-center items-center text-center">
                    <div className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Risk Level</div>
                    <span className={cn(
                      "px-4 py-1.5 rounded-full text-sm font-bold border",
                      d.risk === "Low" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                      d.risk === "Medium" ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                      "bg-red-500/10 text-red-400 border-red-500/20"
                    )}>
                      {d.risk} Risk Execution
                    </span>
                  </div>
                </div>
                
                <div className="mt-6 flex items-center gap-3">
                  <button className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium py-2 px-6 rounded-lg flex items-center gap-2 transition-colors">
                    <Zap className="w-4 h-4" />
                    Approve & Execute
                  </button>
                  <button className="bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-sm font-medium py-2 px-6 rounded-lg transition-colors">
                    Modify Parameters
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
