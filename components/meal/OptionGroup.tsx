"use client";

import type { CustomizationGroup, CustomizationOption } from "@/lib/types";
import { money } from "@/lib/format";

interface Props {
  group: CustomizationGroup;
  /** option id → value (piece count or weight) for this group */
  value: Record<number, number>;
  onChange: (next: Record<number, number>) => void;
}

const num = (v: string) => parseFloat(v || "0");

function formatValue(opt: CustomizationOption, v: number): string {
  return opt.pricing === "weight" ? `${v.toFixed(2)} ${opt.measure_unit}` : `${v}`;
}

export default function OptionGroup({ group, value, onChange }: Props) {
  const selectedCount = Object.values(value).filter((q) => q > 0).length;

  const setSingle = (optId: number) => onChange({ [optId]: 1 });

  const toggleMultiple = (optId: number) => {
    const next = { ...value };
    if (next[optId]) {
      delete next[optId];
    } else if (group.max_select === 0 || selectedCount < group.max_select) {
      next[optId] = 1;
    }
    onChange(next);
  };

  const stepOption = (opt: CustomizationOption, dir: 1 | -1) => {
    const step = num(opt.measure_step) || 1;
    const min = num(opt.min_quantity);
    const max = num(opt.max_quantity);
    const current = value[opt.id] ?? 0;
    const next = Math.min(max, Math.max(min, Math.round((current + dir * step) * 100) / 100));
    onChange({ ...value, [opt.id]: next });
  };

  return (
    <fieldset className="border-t border-wm-line py-4">
      <legend className="flex items-center gap-2 text-sm font-bold text-wm-ink">
        {group.name}
        {group.is_required ? (
          <span className="text-xs font-semibold text-wm-blue">Required</span>
        ) : (
          <span className="text-xs font-normal text-wm-muted">Optional</span>
        )}
      </legend>
      {group.helptext && <p className="mt-0.5 text-xs text-wm-muted">{group.helptext}</p>}

      {/* QUANTITY — each option gets its own stepper (pieces) or weight dial */}
      {group.select_type === "quantity" && (
        <div className="mt-3 space-y-2">
          {group.options.map((opt) => {
            const v = value[opt.id] ?? 0;
            const active = v > 0;
            return (
              <div
                key={opt.id}
                className={`flex items-center justify-between gap-3 rounded-lg border px-3 py-2.5 transition ${
                  active ? "border-wm-blue bg-wm-sky/30" : "border-wm-line"
                }`}
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{opt.name}</p>
                  <p className="text-xs text-wm-muted">
                    {money(opt.price)} / {opt.measure_unit}
                    {active && (
                      <span className="ml-1 font-semibold text-wm-ink">
                        · {formatValue(opt, v)} = {money(num(opt.price) * v)}
                      </span>
                    )}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={`Less ${opt.name}`}
                    onClick={() => stepOption(opt, -1)}
                    disabled={v <= num(opt.min_quantity)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-wm-line bg-white text-lg font-bold text-wm-blue disabled:opacity-40"
                  >
                    −
                  </button>
                  <span className="w-14 text-center text-sm font-semibold tabular-nums">
                    {active ? formatValue(opt, v) : opt.pricing === "weight" ? "0" : "0"}
                  </span>
                  <button
                    type="button"
                    aria-label={`More ${opt.name}`}
                    onClick={() => stepOption(opt, 1)}
                    disabled={v >= num(opt.max_quantity)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-wm-line bg-white text-lg font-bold text-wm-blue disabled:opacity-40"
                  >
                    +
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* SINGLE / MULTIPLE — selectable rows */}
      {group.select_type !== "quantity" && (
        <div className="mt-3 space-y-2">
          {group.options.map((opt) => {
            const checked = (value[opt.id] ?? 0) > 0;
            return (
              <label
                key={opt.id}
                className={`flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2.5 text-sm transition ${
                  checked ? "border-wm-blue bg-wm-sky/30" : "border-wm-line hover:border-wm-blue/40"
                }`}
              >
                <span className="flex items-center gap-3">
                  <input
                    type={group.select_type === "single" ? "radio" : "checkbox"}
                    name={`group-${group.id}`}
                    checked={checked}
                    onChange={() =>
                      group.select_type === "single"
                        ? setSingle(opt.id)
                        : toggleMultiple(opt.id)
                    }
                    className="accent-wm-blue"
                  />
                  {opt.name}
                </span>
                {num(opt.price) > 0 && (
                  <span className="font-semibold text-wm-ink">+{money(opt.price)}</span>
                )}
              </label>
            );
          })}
        </div>
      )}
    </fieldset>
  );
}
