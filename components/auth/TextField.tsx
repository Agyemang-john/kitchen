"use client";

import { useState } from "react";

interface Props {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  name?: string;
  placeholder?: string;
  autoComplete?: string;
  error?: string;
}

export default function TextField({
  label,
  value,
  onChange,
  type = "text",
  name,
  placeholder,
  autoComplete,
  error,
}: Props) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword ? (show ? "text" : "password") : type;

  return (
    <label className="block">
      <span className="text-sm font-semibold text-wm-ink">{label}</span>
      <div className="relative mt-1">
        <input
          name={name}
          type={inputType}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className={`w-full rounded-lg border px-3 py-2.5 text-sm outline-none transition focus:border-wm-blue ${
            error ? "border-red-400" : "border-wm-line"
          }`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-wm-blue"
          >
            {show ? "Hide" : "Show"}
          </button>
        )}
      </div>
      {error && <span className="mt-1 block text-xs font-semibold text-red-500">{error}</span>}
    </label>
  );
}
