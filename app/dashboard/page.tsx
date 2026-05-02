"use client";

import { useState, useEffect } from "react";
import Papa from "papaparse";
import { Users, Activity, TrendingUp, AlertTriangle } from "lucide-react";
import { 
  PieChart, Pie, Cell, Tooltip as RechartsTooltip, ResponsiveContainer, 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend 
} from "recharts";
import { processDataset, ProcessedUser } from "@/lib/data-processor";

const COLORS = ['#10b981', '#f59e0b', '#ef4444'];

export default function Dashboard() {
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

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  // Aggregated Metrics
  const totalUsers = data.length;
  const avgEngagement = Math.round(data.reduce((acc, user) => acc + user.engagement_score, 0) / (totalUsers || 1));
  const totalClicks = data.reduce((acc, user) => acc + user.clicks, 0);
  const totalPurchases = data.reduce((acc, user) => acc + user.purchases, 0);
  const totalOpens = data.reduce((acc, user) => acc + user.messages_opened, 0);
  const conversionRate = totalClicks ? Math.round((totalPurchases / totalClicks) * 100) : 0;
  
  const highRiskUsers = data.filter(u => u.segment === "At Risk").length;
  const churnRiskPct = Math.round((highRiskUsers / (totalUsers || 1)) * 100);

  // Pie Chart Data
  const segments = { "High Value": 0, "Medium": 0, "At Risk": 0 };
  data.forEach(u => {
    if (segments[u.segment as keyof typeof segments] !== undefined) {
      segments[u.segment as keyof typeof segments]++;
    }
  });
  const pieData = Object.keys(segments).map(key => ({
    name: key, value: segments[key as keyof typeof segments]
  }));

  // Bar Chart Data (Engagement Distribution)
  const distribution = [
    { name: "0-20", count: 0 },
    { name: "21-40", count: 0 },
    { name: "41-60", count: 0 },
    { name: "61-80", count: 0 },
    { name: "81-100", count: 0 },
  ];
  data.forEach(u => {
    if (u.engagement_score <= 20) distribution[0].count++;
    else if (u.engagement_score <= 40) distribution[1].count++;
    else if (u.engagement_score <= 60) distribution[2].count++;
    else if (u.engagement_score <= 80) distribution[3].count++;
    else distribution[4].count++;
  });

  // Funnel Data (Simulated with BarChart)
  const funnelData = [
    { step: "Opens", value: totalOpens },
    { step: "Clicks", value: totalClicks },
    { step: "Purchases", value: totalPurchases },
  ];

  return (
    <div className="space-y-6 pb-6">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Customer Intelligence</h1>
        <p className="text-sm text-slate-400 mt-1">High-level insights and dataset performance metrics.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Total Users" value={totalUsers} icon={<Users />} color="text-blue-400" bg="bg-blue-500/10" />
        <MetricCard title="Avg Engagement" value={`${avgEngagement}`} icon={<Activity />} color="text-emerald-400" bg="bg-emerald-500/10" />
        <MetricCard title="Conversion Rate" value={`${conversionRate}%`} icon={<TrendingUp />} color="text-indigo-400" bg="bg-indigo-500/10" />
        <MetricCard title="Churn Risk" value={`${churnRiskPct}%`} icon={<AlertTriangle />} color="text-red-400" bg="bg-red-500/10" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pie Chart */}
        <div className="glass-panel p-6 col-span-1">
          <h3 className="text-sm font-semibold text-slate-200 mb-4">User Segments</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }}
                  itemStyle={{ color: '#f8fafc' }}
                />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Engagement Distribution */}
        <div className="glass-panel p-6 col-span-1 lg:col-span-2">
          <h3 className="text-sm font-semibold text-slate-200 mb-4">Engagement Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={distribution} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip 
                  cursor={{ fill: '#334155', opacity: 0.4 }}
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }}
                />
                <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        {/* Funnel Chart */}
        <div className="glass-panel p-6 col-span-1 lg:col-span-3">
          <h3 className="text-sm font-semibold text-slate-200 mb-4">Conversion Funnel</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funnelData} layout="vertical" margin={{ top: 10, right: 30, left: 20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                <XAxis type="number" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis dataKey="step" type="category" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip 
                  cursor={{ fill: '#334155', opacity: 0.4 }}
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }}
                />
                <Bar dataKey="value" fill="#8b5cf6" radius={[0, 4, 4, 0]} barSize={40}>
                  {funnelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? '#3b82f6' : index === 1 ? '#8b5cf6' : '#ec4899'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, icon, color, bg }: { title: string, value: string | number, icon: any, color: string, bg: string }) {
  return (
    <div className="glass-panel p-5 flex items-start gap-4">
      <div className={cn("p-3 rounded-xl", bg, color)}>
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-slate-400">{title}</p>
        <h3 className="text-2xl font-bold text-white mt-1">{value}</h3>
      </div>
    </div>
  );
}
