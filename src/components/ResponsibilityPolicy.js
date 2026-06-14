import React from "react";
import { useTranslation } from "react-i18next";
import Modal from "./Modal";

export default function ResponsibilityPolicy() {
  const { t } = useTranslation();

  return (
    <Modal className="max-w-xl">
      <div className="p-6">
        <h2 className="text-xl font-bold mb-4 text-slate-800 dark:text-slate-100 border-b pb-2">
          {t("responsibility.title")}
        </h2>
        <div className="mt-2 max-h-[60vh] overflow-y-auto pr-1 text-sm text-slate-600 dark:text-slate-300 space-y-4">
          <p>
            {t("responsibility.intro")}
          </p>

          <h3 className="text-base font-semibold text-slate-800 dark:text-slate-200">
            {t("responsibility.sec1Title")}
          </h3>
          <p>
            {t("responsibility.sec1Text")}
          </p>

          <h3 className="text-base font-semibold text-slate-800 dark:text-slate-200">
            {t("responsibility.sec2Title")}
          </h3>
          <p>
            {t("responsibility.sec2Text")}
          </p>

          <h3 className="text-base font-semibold text-slate-800 dark:text-slate-200">
            {t("responsibility.sec3Title")}
          </h3>
          <p>
            {t("responsibility.sec3Text")}
          </p>
        </div>
      </div>
    </Modal>
  );
}
