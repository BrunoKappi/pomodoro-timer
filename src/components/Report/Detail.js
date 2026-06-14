import React from "react";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import { NoData, Title } from "./common";

dayjs.extend(customParseFormat);

function Table({ days }) {
  const { t } = useTranslation();
  if (!days || Object.keys(days).length === 0) {
    return (
      <div className="text-center py-8 text-sm text-slate-400 dark:text-slate-500">
        {t("report.noFocusRecords")}
      </div>
    );
  }

  return (
    <div className="overflow-hidden w-full border border-slate-100 dark:border-slate-800/85 rounded-xl my-4 shadow-sm">
      <table className="min-w-full divide-y divide-slate-100 dark:divide-slate-800/85 text-left text-sm">
        <thead className="bg-slate-50 dark:bg-slate-900/30">
          <tr>
            <th className="px-4 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              {t("report.date")}
            </th>
            <th className="px-4 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-right">
              {t("report.minutes")}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 bg-white dark:bg-transparent">
          {Object.keys(days)
            .sort((a, b) => dayjs(b, "DD/MM/YYYY").diff(dayjs(a, "DD/MM/YYYY")))
            .map((day) => (
              <tr key={day} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10 transition-colors">
                <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">
                  {days[day]?.date}
                </td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-400 text-right font-semibold">
                  {days[day]?.minutes} min
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Detail() {
  const { t } = useTranslation();
  const timerSlice = useSelector((state) => state.timer);
  return (
    <div>
      <Title>{t("report.focusTimeDetail")}</Title>
      {!timerSlice.user.uid && <NoData />}
      {timerSlice.user.uid && <Table days={timerSlice.days} />}
    </div>
  );
}
