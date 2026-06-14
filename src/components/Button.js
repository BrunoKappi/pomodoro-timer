import React from "react";
import Icon from "./Icon";

const Button = ({ children, onClick, icon: IconName, className = "" }) => {
  return (
    <button
      className={`
        inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-200
        focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-400
        disabled:pointer-events-none disabled:opacity-50
        h-10 px-4 py-2 w-full
        bg-black/10 hover:bg-black/15 text-white border border-white/10 active:translate-y-[1px]
        ${className}
      `}
      onClick={onClick}
    >
      {!!IconName && typeof IconName === "string" && <Icon name={IconName} />}
      {!!IconName && typeof IconName !== "string" && IconName}
      {children}
    </button>
  );
};

export default Button;
