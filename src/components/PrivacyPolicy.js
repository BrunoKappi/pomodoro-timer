import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Modal from "./Modal";
import { timerService } from "../services/timerService";
import { logout } from "../firebase/auth";
import { auth } from "../firebase/index";
import { Download, Trash2, ShieldCheck, AlertTriangle } from "lucide-react";

export default function PrivacyPolicy() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const timerState = useSelector((state) => state.timer);
  const { user } = timerState;
  const [loading, setLoading] = useState(false);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);

  const handleExportData = () => {
    try {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(timerState, null, 2));
      const downloadAnchor = document.createElement("a");
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `pomodoro-dados-${user.uid || "local"}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
    } catch (error) {
      console.error("Erro ao exportar dados:", error);
    }
  };

  const handleDeleteAccount = async () => {
    setLoading(true);
    try {
      if (user.uid && user.docID) {
        // Logged in: delete Firestore record
        await timerService.deleteRemoteUser(user.docID);

        // Try to delete Firebase Auth user
        const currentUser = auth.currentUser;
        if (currentUser) {
          try {
            await currentUser.delete();
          } catch (authError) {
            console.warn("Auth deletion failed (requires recent login).", authError);
            alert("Seus dados de uso foram removidos. Para deletar sua conta de e-mail definitivamente, refaça o login recentemente e tente excluir novamente.");
          }
        }
        await logout();
      } else {
        // Anonymous user: clear local storage
        localStorage.removeItem("timerState");
      }
      
      alert("Todos os seus dados foram excluídos com sucesso.");
      navigate("/");
      window.location.reload();
    } catch (error) {
      console.error("Erro ao excluir dados:", error);
      alert("Ocorreu um erro ao tentar excluir seus dados. Por favor, tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal className="max-w-xl">
      <div className="p-6">
        <h2 className="text-xl font-bold mb-4 text-slate-800 dark:text-slate-100 border-b pb-2 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-500" />
          {t("privacy.title")}
        </h2>
        
        <div className="mt-2 max-h-[50vh] overflow-y-auto pr-1 text-sm text-slate-600 dark:text-slate-300 space-y-4">
          <p>
            {t("privacy.introduction")}
          </p>

          <h3 className="text-base font-semibold text-slate-800 dark:text-slate-200">
            {t("privacy.dataTitle")}
          </h3>
          <p>
            {t("privacy.dataText")}
          </p>

          <h3 className="text-base font-semibold text-slate-800 dark:text-slate-200">
            {t("privacy.lgpdTitle")}
          </h3>
          <p>
            {t("privacy.lgpdText")}
          </p>

          <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-lg border border-slate-100 dark:border-slate-800 space-y-3">
            <h4 className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5 text-xs uppercase tracking-wider">
              Painel de Controle de Dados Pessoais
            </h4>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleExportData}
                className="flex items-center justify-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-xs font-semibold shadow transition-colors w-full sm:w-auto"
              >
                <Download className="w-3.5 h-3.5" />
                Exportar Meus Dados (JSON)
              </button>

              <button
                onClick={() => setShowConfirmDelete(true)}
                className="flex items-center justify-center gap-2 px-4 py-2 bg-rose-500 hover:bg-rose-600 text-white rounded-lg text-xs font-semibold shadow transition-colors w-full sm:w-auto"
              >
                <Trash2 className="w-3.5 h-3.5" />
                {t("privacy.deleteButton")}
              </button>
            </div>

            {showConfirmDelete && (
              <div className="mt-3 p-3 bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/50 rounded-lg text-rose-800 dark:text-rose-300">
                <p className="font-medium text-xs flex items-center gap-1.5 mb-2">
                  <AlertTriangle className="w-4 h-4 text-rose-500 flex-shrink-0" />
                  {t("privacy.deleteConfirm")}
                </p>
                <div className="flex justify-end gap-2 text-xs">
                  <button
                    onClick={() => setShowConfirmDelete(false)}
                    className="px-3 py-1 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded"
                    disabled={loading}
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleDeleteAccount}
                    className="px-3 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded font-medium"
                    disabled={loading}
                  >
                    {loading ? "Excluindo..." : "Confirmar Exclusão"}
                  </button>
                </div>
              </div>
            )}
          </div>

          <h3 className="text-base font-semibold text-slate-800 dark:text-slate-200">
            {t("privacy.securityTitle")}
          </h3>
          <p>
            {t("privacy.securityText")}
          </p>
        </div>
      </div>
    </Modal>
  );
}
