import React from "react";
import { Link } from "react-router-dom";
import { Timer } from "lucide-react";

export default function Logo() {
  return (
    <h1 className="py-2 text-xl font-bold tracking-tight text-white/90 hover:text-white transition-colors">
      <Link to="/" className="flex items-center gap-2">
        <Timer className="w-5 h-5" />
        <span>Pomodoro</span>
      </Link>
    </h1>
  );
}
