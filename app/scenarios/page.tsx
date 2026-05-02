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
          <GitCompare className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-black text-[#1E3A8A]">No Scenarios Active</h2>
        <p className="text-gray-500 max-w-sm mt-3 font-medium">Upload your dataset to compare and evaluate different campaign strategy simulations.</p>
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
    <div className="space-y-8 animate-in pb-12">
      <h1 className="text-3xl font-black text-[#1E3A8A] tracking-tight">Scenarios</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {scenarios.map((scenario) => (
          <div 
            key={scenario.id} 
            className={cn(
              "flex flex-col relative transition-all duration-500 rounded-2xl",
              scenario.isBest 
                ? "bg-white border-2 border-[#3B82F6] shadow-[0_20px_50px_rgba(59,130,246,0.15)] scale-105 z-10" 
                : "bg-white border border-gray-100 shadow-sm hover:shadow-md hover:border-gray-200"
            )}
          >
            {scenario.isBest && (
              <div className="absolute -top-4 inset-x-0 flex justify-center">
                <span className="bg-[#3B82F6] text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-blue-500/30">
                  <Zap className="w-3.5 h-3.5 fill-current" /> AI Recommended
                </span>
              </div>
            )}

            <div className="p-8 flex-1">
              <h3 className="text-xl font-extrabold text-[#1E3A8A] mb-3">{scenario.name}</h3>
              <p className="text-sm font-medium text-gray-400 leading-relaxed min-h-[48px]">{scenario.description}</p>
              
              <div className="mt-8 space-y-6">
                <div>
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2"><Target className="w-4 h-4 text-blue-500"/> Est. Engagement</span>
                    <span className="text-sm font-black text-[#1E3A8A]">{scenario.metrics.engagement}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden border border-gray-50">
                    <div className="h-full bg-blue-500 transition-all duration-1000" style={{ width: `${scenario.metrics.engagement}%` }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2"><TrendingUp className="w-4 h-4 text-emerald-500"/> Est. Conversion</span>
                    <span className="text-sm font-black text-[#1E3A8A]">{scenario.metrics.conversion}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden border border-gray-50">
                    <div className="h-full bg-emerald-500 transition-all duration-1000" style={{ width: `${scenario.metrics.conversion * 5}%` }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-rose-500"/> Risk Score</span>
                    <span className="text-sm font-black text-[#1E3A8A]">{scenario.metrics.riskScore}</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden border border-gray-50">
                    <div className={cn("h-full transition-all duration-1000", scenario.metrics.riskScore > 50 ? "bg-rose-500" : "bg-amber-500")} style={{ width: `${scenario.metrics.riskScore}%` }}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 pt-0 mt-auto">
              <div className="space-y-4 mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100 shadow-inner">
                {scenario.pros.map((pro, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm font-bold text-gray-600">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{pro}</span>
                  </div>
                ))}
                {scenario.cons.map((con, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm font-bold text-gray-400">
                    <X className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    <span className="italic">{con}</span>
                  </div>
                ))}
              </div>
              
              <button className={cn(
                "w-full py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all active:scale-95",
                scenario.isBest 
                  ? "bg-[#3B82F6] hover:bg-[#2563EB] text-white shadow-xl shadow-blue-500/20" 
                  : "bg-white hover:bg-gray-50 text-[#1E3A8A] border border-gray-200 shadow-sm"
              )}>
                Deploy Strategy
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
