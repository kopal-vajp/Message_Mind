"use client";

import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: "success" | "interest" | "follow-up" | "unqualified" | "pending" | string;
  className?: string;
}

const statusConfig = {
  success: {
    bg: "bg-emerald-100",
    border: "border-emerald-300",
    text: "text-emerald-700",
    dot: "bg-emerald-500",
  },
  interest: {
    bg: "bg-purple-100",
    border: "border-purple-300",
    text: "text-purple-700",
    dot: "bg-purple-600",
  },
  "follow-up": {
    bg: "bg-amber-100",
    border: "border-amber-300",
    text: "text-amber-700",
    dot: "bg-amber-500",
  },
  unqualified: {
    bg: "bg-red-100",
    border: "border-red-300",
    text: "text-red-700",
    dot: "bg-red-500",
  },
  pending: {
    bg: "bg-yellow-100",
    border: "border-yellow-300",
    text: "text-yellow-700",
    dot: "bg-yellow-500",
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border",
        config.bg,
        config.border,
        config.text,
        className
      )}
    >
      <span className={cn("w-2 h-2 rounded-full", config.dot)} />
      {status.charAt(0).toUpperCase() + status.slice(1).replace("-", " ")}
    </span>
  );
}
