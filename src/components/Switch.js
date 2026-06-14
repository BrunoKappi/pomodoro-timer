import React from "react";

export default function Switch({ onClick, on }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none
        ${on ? "bg-emerald-500" : "bg-slate-200 dark:bg-slate-800"}
      `}
    >
      <span
        className={`
          pointer-events-none block h-5 w-5 rounded-full bg-white shadow-sm ring-0 transition-transform duration-200
          ${on ? "translate-x-5" : "translate-x-0"}
        `}
      />
    </button>
  );
}
