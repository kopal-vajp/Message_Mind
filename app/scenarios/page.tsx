"use client";

import { Check, X, ArrowRight, Zap, Target, TrendingUp, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

const scenarios = [
  {
    id: 1,
    name: "Strategy A: Aggressive Email Blast",
    description: "Send 3 emails over 5 days to all users.",
    metrics: {
      engagement: 12.5,
      conversion: 2.1,
      riskScore: 65,
    },
    pros: ["High reach", "Low cost"],
    cons: ["High churn risk", "Low engagement rate"],
    isBest: false,
  },
  {
    id: 2,
    name: "Strategy B: Targeted WhatsApp Push",
    description: "Send personalized offers to High Value segment via WhatsApp.",
    metrics: {
      engagement: 45.2,
      conversion: 8.5,
      riskScore: 15,
    },
    pros: ["High conversion", "Low churn risk", "Personalized"],
    cons: ["Limited reach", "Higher cost per message"],
    isBest: true,
  },
  {
    id: 3,
    name: "Strategy C: Multi-Channel Nurture",
    description: "Email drip campaign followed by SMS reminder for non-openers.",
    metrics: {
      engagement: 28.4,
      conversion: 4.8,
      riskScore: 30,
    },
    pros: ["Balanced approach", "Good engagement"],
    cons: ["Complex setup", "Moderate risk of fatigue"],
    isBest: false,
  }
];

export default function ScenarioComparison() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Scenario Comparison</h1>
        <p className="text-sm text-slate-400 mt-1">Evaluate and compare simulated campaign strategies.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {scenarios.map((scenario) => (
          <div 
            key={scenario.id} 
            className={cn(
              "glass-panel flex flex-col relative transition-all duration-300",
              scenario.isBest ? "border-emerald-500 shadow-lg shadow-emerald-500/10 scale-105 z-10" : "border-slate-700/50 hover:border-slate-600"
            )}
          >
            {scenario.isBest && (
              <div className="absolute -top-3 inset-x-0 flex justify-center">
                <span className="bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-lg shadow-emerald-500/20">
                  <Zap className="w-3 h-3" /> Recommended
                </span>
              </div>
            )}

            <div className="p-6 border-b border-slate-700/50 flex-1">
              <h3 className="text-lg font-bold text-white mb-2">{scenario.name}</h3>
              <p className="text-sm text-slate-400 min-h-[40px]">{scenario.description}</p>
              
              <div className="mt-6 space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-300 flex items-center gap-1"><Target className="w-4 h-4 text-blue-400"/> Est. Engagement</span>
                    <span className="font-bold text-white">{scenario.metrics.engagement}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500" style={{ width: `${scenario.metrics.engagement}%` }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-300 flex items-center gap-1"><TrendingUp className="w-4 h-4 text-emerald-400"/> Est. Conversion</span>
                    <span className="font-bold text-white">{scenario.metrics.conversion}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500" style={{ width: `${scenario.metrics.conversion * 5}%` }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-300 flex items-center gap-1"><AlertTriangle className="w-4 h-4 text-red-400"/> Risk Score</span>
                    <span className="font-bold text-white">{scenario.metrics.riskScore}</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                    <div className={cn("h-full", scenario.metrics.riskScore > 50 ? "bg-red-500" : "bg-amber-500")} style={{ width: `${scenario.metrics.riskScore}%` }}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-800/30">
              <div className="space-y-3 mb-6">
                {scenario.pros.map((pro, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-slate-300">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{pro}</span>
                  </div>
                ))}
                {scenario.cons.map((con, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-slate-400">
                    <X className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <span>{con}</span>
                  </div>
                ))}
              </div>
              
              <button className={cn(
                "w-full py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-colors",
                scenario.isBest 
                  ? "bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20" 
                  : "bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
              )}>
                Select Scenario <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
