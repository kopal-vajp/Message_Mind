"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Database, 
  Users, 
  Megaphone, 
  BrainCircuit, 
  GitCompare, 
  ShieldCheck 
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Data Explorer", href: "/", icon: Database },
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "User Insights", href: "/users", icon: Users },
  { name: "Campaign Analysis", href: "/campaigns", icon: Megaphone },
  { name: "Decision Panel", href: "/decisions", icon: BrainCircuit },
  { name: "Scenarios", href: "/scenarios", icon: GitCompare },
  { name: "Compliance", href: "/compliance", icon: ShieldCheck },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col w-64 h-full glass-panel border-l-0 border-y-0 rounded-none z-10">
      <div className="p-6 flex items-center gap-3 border-b border-slate-700/50">
        <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
          <BrainCircuit className="w-5 h-5 text-white" />
        </div>
        <span className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
          MessageMind
        </span>
      </div>
      
      <nav className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-3">
          Analytics & Intelligence
        </div>
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                isActive 
                  ? "bg-blue-500/10 text-blue-400" 
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive ? "text-blue-400" : "text-slate-500")} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-700/50">
        <div className="px-3 py-3 rounded-lg bg-slate-800/50 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center">
            <span className="text-sm font-medium text-indigo-400">BA</span>
          </div>
          <div>
            <div className="text-sm font-medium text-slate-200">Business Analyst</div>
            <div className="text-xs text-slate-500">Pro Workspace</div>
          </div>
        </div>
      </div>
    </div>
  );
}
