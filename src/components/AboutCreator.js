import React from "react";
import { useTranslation } from "react-i18next";
import Modal from "./Modal";
import { Linkedin, Globe, Rss, Code2 } from "lucide-react";

export default function AboutCreator() {
  const { t } = useTranslation();

  return (
    <Modal className="max-w-md">
      <div className="p-6">
        <h2 className="text-xl font-bold mb-4 text-slate-800 dark:text-slate-100 border-b pb-2 flex items-center gap-2">
          <Code2 className="w-5 h-5 text-pomodoro" />
          {t("about.title")}
        </h2>
        
        <div className="flex flex-col items-center text-center mt-2 space-y-4">
          <div className="relative">
            <img 
              src="https://cdn.bkappi.com/BrunoKappi/Images/ProfilePicture.jpg" 
              alt="Bruno Kappi" 
              className="w-24 h-24 rounded-full object-cover border-2 border-pomodoro shadow-md"
              onError={(e) => {
                // Fallback photo if image load fails
                e.target.src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80";
              }}
            />
          </div>

          <div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
              Bruno Kappi
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Fullstack Developer & Systems Analyst
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500">
              Novo Hamburgo, Rio Grande do Sul, Brazil
            </p>
          </div>

          <p className="text-sm text-slate-655 dark:text-slate-300 px-2 leading-relaxed">
            {t("about.bio")}
          </p>
          <p className="text-sm text-slate-655 dark:text-slate-350 px-2 leading-relaxed">
            {t("about.quote")}
          </p>

          <div className="flex justify-center gap-3 w-full pt-4 border-t border-slate-100 dark:border-slate-800">
            <a 
              href="https://myportfolio.bkappi.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-semibold shadow-sm transition-colors"
            >
              <Globe className="w-3.5 h-3.5" />
              {t("about.portfolio")}
            </a>

            <a 
              href="https://www.linkedin.com/in/brunokappi/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 dark:bg-blue-950/20 hover:bg-blue-100 dark:hover:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg text-xs font-semibold shadow-sm transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
              {t("about.linkedin")}
            </a>

            <a 
              href="https://blog.bkappi.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 bg-orange-50 dark:bg-orange-950/20 hover:bg-orange-100 dark:hover:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-lg text-xs font-semibold shadow-sm transition-colors"
            >
              <Rss className="w-3.5 h-3.5" />
              {t("about.blog")}
            </a>
          </div>
        </div>
      </div>
    </Modal>
  );
}
