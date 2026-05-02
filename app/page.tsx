"use client";

import { useState, useEffect, useRef } from "react";
import { Search, Filter, Download, Upload, Plus, Check, Trash2 } from "lucide-react";
import { cn, getStringColor } from "@/lib/utils";
import { ProcessedUser } from "@/lib/data-processor";
import { DataTable } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { useData } from "@/lib/DataContext";

interface Column {
  key: string;
  label: string;
  sortable?: boolean;
  render?: (value: any) => React.ReactNode;
}

export default function DataExplorer() {
  const { data: processedData, rawData, isLoading: contextLoading, uploadData, clearData } = useData();
  const [dataMode, setDataMode] = useState<"raw" | "processed">("processed");
  const [searchQuery, setSearchQuery] = useState("");
  const [columns, setColumns] = useState<Column[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const displaySource = dataMode === "raw" ? rawData : processedData;
    if (displaySource.length > 0) {
      const keys = Object.keys(displaySource[0]).filter((k) => k !== "attributes");
      const cols: Column[] = keys.map((key) => ({
        key,
        label: key.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()),
        sortable: true,
        render: (value) => renderCellValue(key, value),
      }));
      setColumns(cols);
    }
  }, [processedData, rawData, dataMode]);

  const displayData = dataMode === "raw" ? rawData : processedData;

  const filteredData = displayData.filter((row: any) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return Object.values(row).some((val) => String(val).toLowerCase().includes(query));
  });

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      uploadData(file);
    }
  };

  const handleExport = () => {
    const csv = dataMode === "raw" ? JSON.stringify(rawData) : JSON.stringify(processedData);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', `messagemind_${dataMode}_export.csv`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const renderCellValue = (key: string, value: any) => {
    // Name - colored badge
    if (key === "name" || key === "customer_name") {
      const colors = getStringColor(String(value));
      return (
        <span className={cn("px-2.5 py-1 rounded-md text-xs font-semibold shadow-sm", colors.bg, colors.text)}>
          {value}
        </span>
      );
    }

    // Status - colored pill badge
    if (key === "status" || key === "segment") {
      const statusMap: Record<string, "success" | "interest" | "follow-up" | "unqualified" | "pending"> = {
        "High Value": "success",
        "Medium": "interest",
        "Low": "follow-up",
        "Active": "success",
        "Interested": "interest",
        "Pending": "pending",
        "Unqualified": "unqualified",
        "Follow-up": "follow-up",
      };
      const statusType = statusMap[value] || "pending";
      return <StatusBadge status={statusType} />;
    }

    // Engagement score - progress bar
    if (key === "engagement_score") {
      const score = Number(value);
      return (
        <div className="flex items-center gap-2">
          <div className="w-16 h-2 bg-gray-100 rounded-full overflow-hidden border border-gray-200">
            <div
              className={cn(
                "h-full transition-all duration-500",
                score > 70 ? "bg-emerald-500" : score > 40 ? "bg-blue-500" : "bg-rose-500"
              )}
              style={{ width: `${Math.min(score, 100)}%` }}
            />
          </div>
          <span className="text-xs font-bold text-gray-600">{score}%</span>
        </div>
      );
    }

    // Email - truncate with hover
    if (key === "email" || key === "email_address") {
      return <span className="text-gray-500 hover:text-blue-600 truncate cursor-pointer transition-colors" title={String(value)}>{String(value)}</span>;
    }

    // Default rendering
    if (value === null || value === undefined) {
      return <span className="text-gray-300">—</span>;
    }

    return <span className="text-gray-700">{String(value)}</span>;
  };

  return (
    <div className="h-full flex flex-col space-y-6">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-[#1E3A8A] tracking-tight">Data Explorer</h1>
          <p className="text-sm text-gray-500 mt-1">
            Analyze, filter, and interact with your datasets in real-time.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="file"
            accept=".csv"
            onChange={handleFileUpload}
            ref={fileInputRef}
            className="hidden"
          />
          <button 
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 bg-white text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 bg-white text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm"
          >
            <Upload className="w-4 h-4" />
            Import
          </button>
          <button 
            onClick={clearData}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-rose-100 bg-rose-50 text-sm font-bold text-rose-600 hover:bg-rose-100 transition-all active:scale-95"
          >
            <Trash2 className="w-4 h-4" />
            Clear
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#3B82F6] text-sm font-bold text-white hover:bg-[#2563EB] transition-all shadow-md shadow-blue-500/20 active:scale-95">
            <Plus className="w-4 h-4" />
            Add Data
          </button>
        </div>
      </div>

      {/* Toolbar Section */}
      <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search records..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
        </div>

        <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 bg-white text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-all">
          <Filter className="w-4 h-4" />
          Filters
        </button>

        <div className="flex bg-gray-100 p-1 rounded-lg ml-auto border border-gray-200">
          <button
            onClick={() => setDataMode("raw")}
            className={cn(
              "px-4 py-1.5 rounded-md text-sm font-bold transition-all",
              dataMode === "raw"
                ? "bg-white text-[#1E3A8A] shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            )}
          >
            Raw Data
          </button>
          <button
            onClick={() => setDataMode("processed")}
            className={cn(
              "px-4 py-1.5 rounded-md text-sm font-bold transition-all flex items-center gap-2",
              dataMode === "processed"
                ? "bg-[#1E3A8A] text-white shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            )}
          >
            <Check className="w-4 h-4" />
            Processed
          </button>
        </div>
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={filteredData}
        isLoading={contextLoading}
        pageSize={15}
      />
    </div>
  );
}
