import React from "react";

export default function Slider({ value, onChange }) {
  return (
    <div className="flex items-center gap-3 w-full">
      <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 min-w-[2.5rem] select-none text-right">
        {value}%
      </span>
      <input
        value={value}
        onChange={onChange}
        type="range"
        min={0}
        max={100}
        className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-slate-900 dark:accent-slate-100 focus:outline-none"
      />
    </div>
  );
}
