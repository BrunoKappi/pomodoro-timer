import React from "react";

const Input = React.forwardRef(({
  id,
  label,
  type = "text",
  name,
  placeholder,
  className = "",
  min,
  value,
  onChange,
  onBlur,
  compact,
  ...props
}, ref) => {
  if (compact) {
    return (
      <div className={`flex items-center justify-between gap-2 h-9 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 px-2.5 py-1 text-sm shadow-sm transition-colors focus-within:ring-1 focus-within:ring-slate-400 dark:focus-within:ring-slate-700 ${className}`}>
        {!!label && (
          <span className="text-xs font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase select-none">
            {label}
          </span>
        )}
        <input
          ref={ref}
          onChange={onChange}
          onBlur={onBlur}
          value={value}
          min={min}
          id={id}
          type={type}
          name={name}
          placeholder={placeholder}
          className="w-12 bg-transparent text-right font-semibold text-slate-900 dark:text-slate-50 focus:outline-none"
          {...props}
        />
      </div>
    );
  }

  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {!!label && (
        <label htmlFor={id} className="text-xs font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase select-none">
          {label}
        </label>
      )}
      <input
        ref={ref}
        onChange={onChange}
        onBlur={onBlur}
        value={value}
        min={min}
        id={id}
        type={type}
        name={name}
        placeholder={placeholder}
        className="flex h-10 w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 px-3 py-2 text-sm text-slate-900 dark:text-slate-50 shadow-sm transition-colors placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-400 dark:focus-visible:ring-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
        {...props}
      />
    </div>
  );
});

Input.displayName = "Input";

export default Input;
