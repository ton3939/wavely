"use client";

import { X } from "lucide-react";
import { KEYWORD_COLORS } from "@/lib/data";

interface KeywordBadgeProps {
  keyword: string;
  onRemove?: () => void;
  interactive?: boolean;
}

export function KeywordBadge({
  keyword,
  onRemove,
  interactive = false,
}: KeywordBadgeProps) {
  const color = KEYWORD_COLORS[keyword] || "#3B82F6";
  return (
    <span
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200"
      style={{
        background: `${color}15`,
        color,
        border: `1px solid ${color}30`,
      }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{ background: color }}
      />
      {keyword}
      {interactive && onRemove && (
        <button
          onClick={onRemove}
          className="ml-1 hover:opacity-70 transition-opacity"
        >
          <X size={14} />
        </button>
      )}
    </span>
  );
}
