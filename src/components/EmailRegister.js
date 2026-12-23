import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { UserPlus } from "lucide-react";
import Modal from "./Modal";
import Input from "./Input";
import Button from "./Button";
import { registerUserWithEmailAndPassword, signInWithGoogle, getAuthErrorMessage } from "../firebase/auth";

export default function EmailRegister() {
  const navigate = useNavigate();
  const user = useSelector((state) => state.timer.user);
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [googleLoading, setGoogleLoading] = useState(false);

  useEffect(() => {
    if (user?.uid) {
      navigate("/");
    }
  }, [user, navigate]);

  const handleRegister = () => {
    if (email && password && confirmPassword) {
      if (password !== confirmPassword) {
        setError("As senhas não coincidem");
        setTimeout(() => setError(""), 3000);
        return;
      }

      registerUserWithEmailAndPassword(email.toLowerCase().trim(), password)
        .then(() => {
          setMessage("Conta criada com sucesso!");
          setTimeout(() => {
            navigate("/");
          }, 2500);
        })
        .catch((err) => {
          if (err?.code?.includes("password")) {
            setError("A senha deve ter pelo menos 6 caracteres");
          } else if (err?.code?.includes("already-in-use")) {
            setError("Usuário já cadastrado, redirecionando para Login...");
            setTimeout(() => {
              navigate("/login");
            }, 3000);
          } else if (err?.code?.includes("invalid-email")) {
            setError("E-mail inválido");
          } else {
            setError("Erro ao criar conta. Tente novamente mais tarde.");
          }
          setTimeout(() => setError(""), 4000);
        });
    } else {
      setError("Por favor, preencha todos os campos.");
      setTimeout(() => setError(""), 3000);
    }
  };

  const loginWithGoogle = async () => {
    if (googleLoading) return;
    setError("");
    setGoogleLoading(true);
    try {
      const result = await signInWithGoogle();
      if (result) {
        setMessage("Conta criada com sucesso!");
        setTimeout(() => {
          navigate("/");
        }, 2500);
      }
    } catch (error) {
      setError(getAuthErrorMessage(error));
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <Modal className="max-w-md">
      <div className="p-6 md:p-8 flex flex-col">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-6 text-center select-none">
          Criar sua Conta
        </h2>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/50 text-xs font-semibold text-red-600 dark:text-red-450 text-center animate-in fade-in slide-in-from-top-1 duration-150">
            {error}
          </div>
        )}

        {message && (
          <div className="mb-4 p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/50 text-xs font-semibold text-emerald-600 dark:text-emerald-450 text-center animate-in fade-in slide-in-from-top-1 duration-150">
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

          <Input
            id="password"
            label="Senha"
            placeholder="Mínimo 6 caracteres"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Input
            id="confirmPassword"
            label="Confirmar Senha"
            placeholder="Repita sua senha"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>

        <div className="flex items-center justify-start mt-3 mb-6">
          <Link to="/login" className="text-xs font-semibold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:underline transition-all">
            Já tem uma conta? Entrar
          </Link>
        </div>

        <div className="flex flex-col gap-3">
          <Button 
            onClick={handleRegister}
            className="w-full h-11 bg-slate-900 hover:bg-slate-800 text-white dark:bg-slate-100 dark:hover:bg-slate-200 dark:text-slate-950 font-bold rounded-lg text-sm shadow-sm"
          >
            <UserPlus className="w-4 h-4 mr-1.5" />
            Criar Conta
          </Button>

          <button 
            type="button"
            onClick={loginWithGoogle}
            disabled={googleLoading}
            className="flex items-center justify-center gap-3 w-full h-11 border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-900 active:scale-[0.99] transition-all text-sm font-semibold text-slate-700 dark:text-slate-200 shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.6 9.2c0-.6-.1-1.2-.2-1.8H9v3.4h4.8C13.6 12 13 13 12 13.6v2.2h3a8.8 8.8 0 0 0 2.6-6.6z" fill="#4285F4"/>
              <path d="M9 18c2.4 0 4.5-.8 6-2.2l-3-2.2a5.4 5.4 0 0 1-8-2.9H1V13a9 9 0 0 0 8 5z" fill="#34A853"/>
              <path d="M4 10.7a5.4 5.4 0 0 1 0-3.4V5H1a9 9 0 0 0 0 8l3-2.3z" fill="#FBBC05"/>
              <path d="M9 3.6c1.3 0 2.5.4 3.4 1.3L15 2.3A9 9 0 0 0 1 5l3 2.4a5.4 5.4 0 0 1 5-3.8z" fill="#EA4335"/>
            </svg>
            {googleLoading ? "Conectando com Google..." : "Cadastrar com Google"}
          </button>
        </div>
      </div>
    </Modal>
  );
}
