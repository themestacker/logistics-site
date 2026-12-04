"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import type { FaqItem } from "@/lib/types";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (!items || items.length === 0) return null;

  return (
    <div className="border border-[#0B0D11] divide-y divide-[#D4D8E0] bg-[#FFFFFF]">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        const code = `Q${String(idx + 1).padStart(2, "0")}`;
        return (
          <div key={idx} className={isOpen ? "bg-[#FFFFFF]" : "bg-[#FFFFFF]"}>
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-5 text-left hover:bg-[#F2F3F5] transition-colors group"
            >
              <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                <span className="font-mono text-xs font-bold text-[#FF4F00] shrink-0 tabular-nums">
                  [{code}]
                </span>
                <span className="font-semibold text-[#0B0D11] text-sm sm:text-base leading-snug">
                  {item.question}
                </span>
              </div>
              <span
                className={`w-8 h-8 shrink-0 flex items-center justify-center border transition-colors ${
                  isOpen
                    ? "bg-[#FF4F00] border-[#FF4F00] text-[#FFFFFF]"
                    : "bg-[#F2F3F5] border-[#0B0D11] text-[#0B0D11] group-hover:bg-[#0B0D11] group-hover:text-[#FFFFFF]"
                }`}
              >
                {isOpen ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>
            {isOpen && (
              <div className="px-5 sm:px-6 pb-6 pt-1 pl-5 sm:pl-[4.25rem] border-t border-[#D4D8E0] bg-[#F2F3F5]/60 text-sm text-[#525866] leading-relaxed">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
