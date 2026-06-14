import React, { useCallback, useEffect, useRef, useState } from "react";

export function MenuItem({ children, src, icon: IconComponent, onClick }) {
  return (
    <button
      className="flex items-center justify-start gap-2.5 w-full px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors first:rounded-t-md last:rounded-b-md text-left font-normal whitespace-nowrap"
      onClick={onClick}
    >
      {!!IconComponent && <IconComponent className="w-4 h-4 text-slate-500" />}
      {!!src && !IconComponent && <img src={src} alt="" className="w-4 h-4 opacity-70" />}
      <span>{children}</span>
    </button>
  );
}

export default function Menu({ children, menuButton }) {
  const containerRef = useRef();
  const [visible, setVisible] = useState(false);
  const onDismiss = useCallback(() => setVisible(false), []);
  const handleToggle = useCallback(() => setVisible((prev) => !prev), []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setVisible(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block" ref={containerRef}>
      {menuButton(handleToggle)}
      {visible && (
        <div
          onClick={(e) => {
            // Prevent close only if clicked inside the container on specific buttons (e.g. submenu toggles)
            // But let normal buttons dismiss the menu.
            if (e.target.closest("a") || e.target.closest(".dismiss-on-click") || (!e.target.closest("button") && !e.target.closest("a"))) {
              onDismiss();
            }
          }}
          className="absolute right-0 top-full mt-2 w-56 rounded-md border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-premium py-1 z-50 animate-in fade-in slide-in-from-top-1 duration-100"
        >
          {children}
        </div>
      )}
    </div>
  );
}
