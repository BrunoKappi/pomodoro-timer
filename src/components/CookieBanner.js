import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Cookie, X } from "lucide-react";

export default function CookieBanner() {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookieConsent");
    if (!consent) {
      // Small delay before showing the banner for a smooth entrance
      const timer = setTimeout(() => setVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = (e) => {
    e?.stopPropagation();
    localStorage.setItem("cookieConsent", "accepted");
    setVisible(false);
  };

  const handleDecline = (e) => {
    e?.stopPropagation();
    localStorage.setItem("cookieConsent", "declined");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      onMouseDown={(e) => e.stopPropagation()}
      className="fixed bottom-4 left-4 right-4 md:left-auto md:max-w-md md:right-4 z-[100] animate-in slide-in-from-bottom-5 duration-300"
    >
      <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-4 rounded-xl shadow-premium border border-slate-200/80 dark:border-slate-800 text-slate-800 dark:text-slate-200 flex flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex gap-2">
            <div className="p-1.5 bg-pomodoro/10 rounded-lg text-pomodoro flex-shrink-0 mt-0.5">
              <Cookie className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                {t("app.cookiesBannerTitle")}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                {t("app.cookiesBannerText")}{" "}
                <Link to="/privacy" className="text-pomodoro hover:underline font-medium">
                  {t("app.cookiesBannerPrivacyLink")}
                </Link>
                .
              </p>
            </div>
          </div>
          <button 
            onClick={handleDecline}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex justify-end gap-2 text-xs">
          <button
            onClick={handleDecline}
            className="px-3.5 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold rounded-lg transition-colors"
          >
            {t("app.cookiesBannerDecline")}
          </button>
          <button
            onClick={handleAccept}
            className="px-3.5 py-1.5 bg-pomodoro hover:bg-pomodoro-hover text-white font-semibold rounded-lg shadow-sm transition-colors"
          >
            {t("app.cookiesBannerAccept")}
          </button>
        </div>
      </div>
    </div>
  );
}
