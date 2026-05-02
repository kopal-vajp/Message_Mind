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
    <div className="flex flex-col w-64 h-full bg-[#0F172A] border-r border-slate-800 z-10">
      <div className="p-6 flex items-center gap-3 border-b border-slate-800">
        <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
          <BrainCircuit className="w-5 h-5 text-white" />
        </div>
        <span className="text-xl font-bold text-white">
          MessageMind
        </span>
      </div>
      
      <nav className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
        <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 px-3">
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
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" 
                  : "text-slate-300 hover:text-white hover:bg-slate-800"
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "text-slate-400")} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="px-3 py-3 rounded-lg bg-slate-800/50 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
            <span className="text-sm font-medium text-white">BA</span>
          </div>
          <div>
            <div className="text-sm font-medium text-white">Business Analyst</div>
            <div className="text-xs text-slate-400">Pro Workspace</div>
          </div>
        </div>
      </div>
    </div>
  );
}
