"use client";

import { useState, useEffect } from "react";
import { Users, Activity, TrendingUp, AlertTriangle } from "lucide-react";
import { 
  PieChart, Pie, Cell, Tooltip as RechartsTooltip, ResponsiveContainer, 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend 
} from "recharts";
import { ProcessedUser } from "@/lib/data-processor";
import { cn } from "@/lib/utils";
import { useData } from "@/lib/DataContext";

const COLORS = ['#10b981', '#f59e0b', '#ef4444'];

export default function Dashboard() {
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
          <Activity className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-black text-[#1E3A8A]">No Data Uploaded</h2>
        <p className="text-gray-500 max-w-sm mt-3 font-medium">Please go to the Data Explorer and upload a CSV dataset to view analytics and intelligence.</p>
        <button 
          onClick={() => window.location.href = '/'}
          className="mt-8 bg-[#3B82F6] text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-blue-500/20 hover:bg-[#2563EB] transition-all active:scale-95"
        >
          Go to Data Explorer
        </button>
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
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="text-2xl font-extrabold text-[#1E3A8A] tracking-tight">Customer Intelligence</h1>
        <p className="text-sm text-gray-500 mt-1">High-level insights and dataset performance metrics.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Total Users" value={totalUsers} icon={<Users className="w-5 h-5" />} color="text-blue-600" bg="bg-blue-50" />
        <MetricCard title="Avg Engagement" value={`${avgEngagement}`} icon={<Activity className="w-5 h-5" />} color="text-emerald-600" bg="bg-emerald-50" />
        <MetricCard title="Conversion Rate" value={`${conversionRate}%`} icon={<TrendingUp className="w-5 h-5" />} color="text-indigo-600" bg="bg-indigo-50" />
        <MetricCard title="Churn Risk" value={`${churnRiskPct}%`} icon={<AlertTriangle className="w-5 h-5" />} color="text-rose-600" bg="bg-rose-50" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pie Chart */}
        <div className="glass-panel p-6 col-span-1">
          <h3 className="text-sm font-bold text-[#1E3A8A] mb-6 uppercase tracking-wider">User Segments</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ color: '#1e3a8a', fontSize: '12px', fontWeight: 'bold' }}
                />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Engagement Distribution */}
        <div className="glass-panel p-6 col-span-1 lg:col-span-2">
          <h3 className="text-sm font-bold text-[#1E3A8A] mb-6 uppercase tracking-wider">Engagement Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={distribution} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} fontWeight="bold" tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} fontWeight="bold" tickLine={false} axisLine={false} />
                <RechartsTooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="count" fill="#3B82F6" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        {/* Funnel Chart */}
        <div className="glass-panel p-6 col-span-1 lg:col-span-3">
          <h3 className="text-sm font-bold text-[#1E3A8A] mb-6 uppercase tracking-wider">Conversion Funnel</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funnelData} layout="vertical" margin={{ top: 10, right: 30, left: 20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                <XAxis type="number" stroke="#94a3b8" fontSize={11} fontWeight="bold" tickLine={false} axisLine={false} />
                <YAxis dataKey="step" type="category" stroke="#1e3a8a" fontSize={12} fontWeight="bold" tickLine={false} axisLine={false} />
                <RechartsTooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" fill="#3B82F6" radius={[0, 6, 6, 0]} barSize={32}>
                  {funnelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? '#1E3A8A' : index === 1 ? '#3B82F6' : '#60A5FA'} />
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
    <div className="glass-panel p-5 flex items-center gap-4 hover:border-blue-200 transition-colors">
      <div className={cn("p-3 rounded-xl shadow-sm", bg, color)}>
        {icon}
      </div>
      <div>
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{title}</p>
        <h3 className="text-2xl font-black text-[#1E3A8A] mt-0.5">{value}</h3>
      </div>
    </div>
  );
}
