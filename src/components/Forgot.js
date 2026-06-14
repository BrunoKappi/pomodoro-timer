import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Mail } from "lucide-react";
import Modal from "./Modal";
import Input from "./Input";
import Button from "./Button";
import { resetarSenha } from "../firebase/auth";

export default function Forgot() {
  const navigate = useNavigate();
  const user = useSelector((state) => state.timer.user);
  
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (user?.uid) {
      navigate("/");
    }
  }, [user, navigate]);

  const handleReset = () => {
    if (email) {
      resetarSenha(email.toLowerCase().trim())
        .then(() => {
          setMessage("Um e-mail de redefinição de senha foi enviado para a sua caixa de entrada. Por favor, verifique e siga as instruções.");
        })
        .catch(() => {
          setError("E-mail inválido ou não encontrado.");
          setTimeout(() => setError(""), 4000);
        });
    } else {
      setError("Por favor, preencha o campo de e-mail.");
      setTimeout(() => setError(""), 3000);
    }
  };

  return (
    <Modal className="max-w-md">
      <div className="p-6 md:p-8 flex flex-col">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-6 text-center select-none">
          Redefinir Senha
        </h2>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/50 text-xs font-semibold text-red-600 dark:text-red-400 text-center animate-in fade-in slide-in-from-top-1 duration-150">
            {error}
          </div>
        )}

        {message && (
          <div className="mb-4 p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/50 text-xs font-semibold text-emerald-600 dark:text-emerald-400 text-center leading-relaxed animate-in fade-in slide-in-from-top-1 duration-150">
            {message}
          </div>
        )}

        <div className="flex flex-col gap-4">
          <Input
            id="email"
            label="E-mail"
            placeholder="exemplo@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="flex items-center justify-start mt-3 mb-6">
          <Link to="/login" className="text-xs font-semibold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:underline transition-all">
            Voltar para o Login
          </Link>
        </div>

        <div className="flex flex-col">
          <Button 
            onClick={handleReset}
            className="w-full h-11 bg-slate-900 hover:bg-slate-800 text-white dark:bg-slate-100 dark:hover:bg-slate-200 dark:text-slate-950 font-bold rounded-lg text-sm shadow-sm"
          >
            <Mail className="w-4 h-4 mr-1.5" />
            Enviar Link
          </Button>
        </div>
      </div>
    </Modal>
  );
}
