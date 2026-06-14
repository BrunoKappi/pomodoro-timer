import React, { useCallback, useRef, useState, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";

const Item = ({ children, selected, onClick }) => (
  <button
    onClick={onClick}
    className={`
      flex items-center justify-between w-full px-3 py-2 text-sm text-left transition-colors rounded-md
      ${selected 
        ? "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-medium" 
        : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50"
      }
    `}
  >
    <span>{children}</span>
    {selected && <Check className="w-4 h-4 text-slate-900 dark:text-white" />}
  </button>
);

const Button = ({ value, onClick }) => (
  <button 
    className="flex h-10 w-full items-center justify-between rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 px-3 py-2 text-sm text-slate-600 dark:text-slate-300 shadow-sm focus:outline-none focus:ring-1 focus:ring-slate-400 dark:focus:ring-slate-700 transition-colors" 
    onClick={onClick}
  >
    <span className="truncate">{value}</span>
    <ChevronDown className="w-4 h-4 opacity-50 shrink-0" />
  </button>
);

export default function Select({ value, items = [], onChange }) {
  const containerRef = useRef(null);
  const [open, setOpen] = useState(false);
  const toggle = useCallback(() => setOpen((prev) => !prev), []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selected = items.find((item) => item.value === value);
  return (
    <div className="relative w-full min-w-[8.125rem]" ref={containerRef}>
      <Button value={selected?.label} onClick={toggle} />
      {open && (
        <div className="absolute top-full left-0 right-0 mt-1.5 z-50 max-h-60 overflow-y-auto rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-1 shadow-premium animate-in fade-in zoom-in-95 duration-100">
          <div onClick={toggle} className="flex flex-col gap-0.5">
            {items.map(({ value: val, label }) => (
              <Item
                selected={selected?.value === val}
                key={val}
                onClick={() => onChange(val)}
              >
                {label}
              </Item>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
