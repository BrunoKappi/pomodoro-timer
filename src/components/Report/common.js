import { useTranslation } from "react-i18next";

export const Title = ({ children }) => (
  <div className="flex items-center gap-3 w-full my-5">
    <h3 className="text-xs font-bold tracking-wider uppercase text-slate-400 dark:text-slate-500 select-none whitespace-nowrap">
      {children}
    </h3>
    <hr className="flex-grow border-slate-100 dark:border-slate-800" />
  </div>
);

export const NoData = () => {
  const { t } = useTranslation();
  return (
    <div className="py-6 px-4 bg-slate-50 dark:bg-slate-950/20 rounded-xl text-center border border-dashed border-slate-200 dark:border-slate-800 my-4">
      <p className="text-xs text-slate-400 dark:text-slate-500 font-medium leading-relaxed">
        {t("report.noDataText")}
      </p>
    </div>
  );
};

const TabItem = ({ label, active, index, onPress }) => (
  <button
    onClick={() => onPress(index)}
    className={`
      flex-1 px-4 py-2.5 text-sm font-semibold tracking-wide transition-all border-b-2 -mb-[1px]
      ${active 
        ? "border-slate-900 dark:border-slate-100 text-slate-900 dark:text-white" 
        : "border-transparent text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300"
      }
    `}
  >
    {label}
  </button>
);

export const Tab = ({ active, children }) => {
  return active ? children : null;
};

export const TabBar = ({ activeIndex, onPress, tabs = [] }) => (
  <header className="flex border-b border-slate-100 dark:border-slate-800/80 mb-5">
    {tabs.map(({ id, label }, index) => (
      <TabItem
        onPress={onPress}
        key={id}
        index={index}
        label={label}
        active={activeIndex === index}
      />
    ))}
  </header>
);
