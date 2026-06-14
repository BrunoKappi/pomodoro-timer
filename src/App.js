import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Header from "./components/Header";
import Timer from "./components/Timer";
import CookieBanner from "./components/CookieBanner";

const bgClasses = {
  pomodoro: "bg-pomodoro",
  short_break: "bg-shortBreak",
  long_break: "bg-longBreak",
};

export default function App() {
  const mode = useSelector((state) => state.timer.mode);
  
  // Theme state: loaded from localStorage, default to 'light' (colored)
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  // When dark theme is active, we overlay or modify backgrounds to slate-950
  const containerClass = theme === "dark"
    ? "bg-slate-950 text-slate-100"
    : `${bgClasses[mode] || "bg-pomodoro"} text-white`;

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500 ${containerClass}`}>
      <Header toggleTheme={toggleTheme} currentTheme={theme} />
      <main className="flex-grow flex flex-col justify-center items-center px-4 py-8 max-w-2xl w-full mx-auto">
        <Timer />
      </main>
      <CookieBanner />
    </div>
  );
}
