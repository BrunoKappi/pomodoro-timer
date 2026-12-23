import React from "react";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { Clock, Calendar, Flame, RotateCcw } from "lucide-react";
import { Title, NoData } from "./common";

const formatFocusedTime = (totalMinutes) => {
  const minutes = Math.max(0, Math.floor(totalMinutes || 0));
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours > 0) {
    return `${hours}h ${mins}min`;
  }
  return `${mins} min`;
};

const Card = ({ icon: IconComponent, label, value = "--" }) => (
  <div className="flex flex-col items-center justify-center p-5 bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-slate-100 dark:border-slate-800/80 shadow-sm transition-all hover:shadow-md text-center">
    <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 mb-3">
      <IconComponent className="w-5 h-5" />
    </div>
    <div className="text-2xl font-bold text-slate-900 dark:text-white tabular-nums leading-none">
      {value}
    </div>
    <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mt-2.5">
      {label}
    </div>
  </div>
);

const CardList = ({ timer }) => {
  const { t } = useTranslation();
  return (
    <div>
      {!timer.user.uid && <NoData />}
      <div className="grid grid-cols-2 gap-4 mt-2">
        <Card
          icon={Clock}
          label={t("report.hoursFocused")}
          value={formatFocusedTime(timer?.minutesFocused || 0)}
        />
        <Card
          icon={Calendar}
          label={t("report.daysAccessed")}
          value={timer?.daysAccessed || 0}
        />
        <Card 
          icon={Flame} 
          label={t("report.dayStreak")} 
          value={timer?.dayStreak || 0} 
        />
        <Card 
          icon={RotateCcw} 
          label={t("report.totalPomodoros")} 
          value={Math.max(0, (timer?.round || 1) - 1)} 
        />
      </div>
    </div>
  );
};

export default function Summary() {
  const { t } = useTranslation();
  const timerSlice = useSelector((state) => state.timer);
  return (
    <div>
      <section className="mb-2">
        <Title>{t("report.activitySummary")}</Title>
        <CardList timer={timerSlice} />
      </section>
    </div>
  );
}
