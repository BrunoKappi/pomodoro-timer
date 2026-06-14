import React from "react";
import { useTranslation } from "react-i18next";
import Modal from "./Modal";

export default function TermsOfUse() {
  const { t } = useTranslation();

  return (
    <Modal className="max-w-xl">
      <div className="p-6">
        <h2 className="text-xl font-bold mb-4 text-slate-800 dark:text-slate-100 border-b pb-2">
          {t("terms.title")}
        </h2>
        <div className="mt-2 max-h-[60vh] overflow-y-auto pr-1 text-sm text-slate-600 dark:text-slate-300 space-y-4">
          <p>
            {t("terms.intro")}
          </p>

          <h3 className="text-base font-semibold text-slate-800 dark:text-slate-200">
            {t("terms.sec1Title")}
          </h3>
          <p>
            {t("terms.sec1Text")}
          </p>

          <h3 className="text-base font-semibold text-slate-800 dark:text-slate-200">
            {t("terms.sec2Title")}
          </h3>
          <p>
            {t("terms.sec2Text")}
          </p>

          <h3 className="text-base font-semibold text-slate-800 dark:text-slate-200">
            {t("terms.sec3Title")}
          </h3>
          <p>
            {t("terms.sec3Text")}
          </p>

          <h3 className="text-base font-semibold text-slate-800 dark:text-slate-200">
            {t("terms.sec4Title")}
          </h3>
          <p>
            {t("terms.sec4Text")}
          </p>

          <h3 className="text-base font-semibold text-slate-800 dark:text-slate-200">
            {t("terms.sec5Title")}
          </h3>
          <p>
            {t("terms.sec5Text")}
          </p>
        </div>
      </div>
    </Modal>
  );
}
