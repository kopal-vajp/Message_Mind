"use client";

import { useState, useEffect } from "react";
import Papa from "papaparse";
import { Search, Filter, Download, Upload, Plus, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { processDataset, ProcessedUser } from "@/lib/data-processor";
import { DataTable } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";

interface Column {
  key: string;
  label: string;
  sortable?: boolean;
  render?: (value: any) => React.ReactNode;
}

export default function DataExplorer() {
  const [dataMode, setDataMode] = useState<"raw" | "processed">("processed");
  const [rawData, setRawData] = useState<any[]>([]);
  const [processedData, setProcessedData] = useState<ProcessedUser[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [columns, setColumns] = useState<Column[]>([]);

  useEffect(() => {
    // Load demo dataset
    fetch("/demo-data.csv")
      .then((res) => res.text())
      .then((csv) => {
        Papa.parse(csv, {
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            setRawData(results.data);
            const processed = processDataset(results.data);
            setProcessedData(processed);

            // Build columns dynamically
            if (processed.length > 0) {
              const keys = Object.keys(processed[0]).filter((k) => k !== "attributes");
              const cols: Column[] = keys.map((key) => ({
                key,
                label: key.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()),
                sortable: true,
                render: (value) => renderCellValue(key, value),
              }));
              setColumns(cols);
            }
            setIsLoading(false);
          },
        });
      });
  }, []);

  const displayData = dataMode === "raw" ? rawData : processedData;

  const filteredData = displayData.filter((row: any) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return Object.values(row).some((val) => String(val).toLowerCase().includes(query));
  });

  const renderCellValue = (key: string, value: any) => {
    // Name - blue clickable text
    if (key === "name" || key === "customer_name") {
      return <span className="text-blue-400 hover:text-blue-300 cursor-pointer font-medium">{value}</span>;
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
          <div className="w-16 h-1.5 bg-slate-700 rounded-full overflow-hidden">
            <div
              className={cn(
                "h-full transition-colors",
                score > 70 ? "bg-emerald-500" : score > 40 ? "bg-amber-500" : "bg-red-500"
              )}
              style={{ width: `${Math.min(score, 100)}%` }}
            />
          </div>
          <span className="text-sm font-medium text-slate-300">{score}</span>
        </div>
      );
    }

    // Email - truncate with hover
    if (key === "email" || key === "email_address") {
      return <span className="text-slate-400 hover:text-slate-200 truncate" title={String(value)}>{String(value)}</span>;
    }

    // Default rendering
    if (value === null || value === undefined) {
      return <span className="text-slate-500">—</span>;
    }

    return <span className="text-slate-300">{String(value)}</span>;
  };

  return (
    <div className="h-full flex flex-col space-y-5">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Data Explorer</h1>
          <p className="text-sm text-slate-400 mt-1">
            Analyze, filter, and interact with your datasets in real-time.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-700 bg-slate-800/50 text-sm font-medium text-slate-300 hover:bg-slate-700/70 transition-colors">
            <Download className="w-4 h-4" />
            Export
          </button>
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-700 bg-slate-800/50 text-sm font-medium text-slate-300 hover:bg-slate-700/70 transition-colors">
            <Upload className="w-4 h-4" />
            Import
          </button>
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-indigo-600 text-sm font-medium text-white hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-500/20">
            <Plus className="w-4 h-4" />
            Add Data
          </button>
        </div>
      </div>

      {/* Toolbar Section */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search across all fields..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900/50 border border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>

        <button className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-slate-700 bg-slate-800/50 text-sm font-medium text-slate-300 hover:bg-slate-700/70 transition-colors">
          <Filter className="w-4 h-4" />
          Filters
        </button>

        <div className="flex bg-slate-800/50 p-1 rounded-lg border border-slate-700/50 ml-auto">
          <button
            onClick={() => setDataMode("raw")}
            className={cn(
              "px-3 py-1.5 rounded-md text-sm font-medium transition-all",
              dataMode === "raw"
                ? "bg-slate-700 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            )}
          >
            Raw Data
          </button>
          <button
            onClick={() => setDataMode("processed")}
            className={cn(
              "px-3 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-2",
              dataMode === "processed"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200"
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
        isLoading={isLoading}
        pageSize={15}
      />
    </div>
  );
}
