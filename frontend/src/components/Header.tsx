"use client";

import React, { useEffect, useState } from "react";
import { ShieldCheck, Activity, Sparkles, CreditCard, TrendingUp } from "lucide-react";

interface HeaderProps {
  activeTab: "credit" | "advisor" | "samples";
  setActiveTab: (tab: "credit" | "advisor" | "samples") => void;
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  const [apiStatus, setApiStatus] = useState<"checking" | "online" | "offline">("checking");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/health")
      .then((res) => (res.ok ? setApiStatus("online") : setApiStatus("offline")))
      .catch(() => setApiStatus("offline"));
  }, []);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-900/80 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Brand Title */}
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-gradient-to-tr from-sky-500 to-indigo-600 rounded-xl shadow-lg shadow-sky-500/20">
            <CreditCard className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                FinSight AI
              </h1>
              <span className="px-2 py-0.5 text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-full flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Prototype
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Transparent Credit Scoring & AI Micro-Investment Advisor
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 p-1.5 bg-slate-800/80 border border-slate-700/60 rounded-xl">
          <button
            onClick={() => setActiveTab("credit")}
            className={`flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all ${
              activeTab === "credit"
                ? "bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-md shadow-sky-500/20"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-700/50"
            }`}
          >
            <ShieldCheck className="w-4 h-4" /> Credit Engine
          </button>
          
          <button
            onClick={() => setActiveTab("advisor")}
            className={`flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all ${
              activeTab === "advisor"
                ? "bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-md shadow-sky-500/20"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-700/50"
            }`}
          >
            <TrendingUp className="w-4 h-4" /> Investment Advisor
          </button>

          <button
            onClick={() => setActiveTab("samples")}
            className={`flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all ${
              activeTab === "samples"
                ? "bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-md shadow-sky-500/20"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-700/50"
            }`}
          >
            <Activity className="w-4 h-4" /> Sample Profiles
          </button>
        </nav>

        {/* API Connection Indicator */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-slate-800/80 border border-slate-700/50">
          <span
            className={`w-2 h-2 rounded-full ${
              apiStatus === "online"
                ? "bg-emerald-400 animate-pulse"
                : apiStatus === "offline"
                ? "bg-amber-400"
                : "bg-slate-400"
            }`}
          />
          <span className="text-slate-300">
            FastAPI: {apiStatus === "online" ? "Online" : apiStatus === "offline" ? "Offline (Fallback)" : "Checking..."}
          </span>
        </div>

      </div>
    </header>
  );
}
