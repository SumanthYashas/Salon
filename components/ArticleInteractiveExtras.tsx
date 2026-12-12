'use client';

import React, { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { SALON_SERVICES } from '@/lib/salon-data';
import { useSelectedServices } from '@/hooks/use-selected-services';

interface ArticleInteractiveExtrasProps {
  articleId: string;
  tips: string[];
  relatedServiceIds: string[];
}

export function ArticleInteractiveExtras({
  articleId,
  tips,
  relatedServiceIds,
}: ArticleInteractiveExtrasProps) {
  const { selectedServiceIds, toggleService } = useSelectedServices();
  const [checkedTips, setCheckedTips] = useState<Record<string, boolean>>({});

  const toggleTip = (key: string) => {
    setCheckedTips((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 sm:p-6">
        <h2 className="font-display font-semibold text-base text-[#0A0A0A] mb-3">
          Specialist Routine Checklist (Tap to Check Off)
        </h2>
        <ul className="space-y-3 text-sm text-slate-700">
          {tips.map((tip, idx) => {
            const key = `${articleId}-${idx}`;
            const done = Boolean(checkedTips[key]);
            return (
              <li key={tip}>
                <button
                  type="button"
                  onClick={() => toggleTip(key)}
                  className="flex w-full items-start gap-3 text-left cursor-pointer group"
                >
                  <span
                    className={`mt-0.5 inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-xs border transition-colors ${
                      done
                        ? 'bg-[#0284C7] border-[#0284C7] text-white'
                        : 'bg-white border-slate-300 group-hover:border-[#0A0A0A]'
                    }`}
                  >
                    {done && <Check className="h-3 w-3" />}
                  </span>
                  <span className={done ? 'line-through text-slate-400' : ''}>{tip}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="pt-5 border-t border-slate-200">
        <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 mb-3">
          Related Treatments (Include in Your Visit)
        </h2>
        <div className="flex flex-wrap gap-2">
          {relatedServiceIds.map((serviceId) => {
            const service = SALON_SERVICES.find((s) => s.id === serviceId);
            if (!service) return null;
            const isSelected = selectedServiceIds.includes(service.id);
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => toggleService(service)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#0A0A0A] text-white'
                    : 'bg-white text-[#0A0A0A] border border-slate-200 hover:border-[#0A0A0A]'
                }`}
              >
                {isSelected ? (
                  <Check className="h-3.5 w-3.5 text-[#38BDF8]" />
                ) : (
                  <Plus className="h-3.5 w-3.5" />
                )}
                <span>{service.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
