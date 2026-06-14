import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";

export default function Modal({ children, className }) {
  const modalRef = useRef(null);
  const navigate = useNavigate();
  
  const back = (e) => {
    e.stopPropagation();
    navigate("/");
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        navigate("/");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [navigate]);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex justify-center items-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="absolute inset-0 cursor-pointer" onClick={back} />
      <div 
        className={`relative w-full max-w-md bg-white dark:bg-slate-900 rounded-xl shadow-premium border border-slate-200/80 dark:border-slate-800 text-slate-900 dark:text-slate-50 overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200 ${className || ""}`} 
        ref={modalRef}
      >
        {children}
        <button 
          className="absolute right-4 top-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" 
          onClick={back}
          aria-label="Close dialog"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
