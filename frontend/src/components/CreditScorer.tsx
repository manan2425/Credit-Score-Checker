"use client";

import React, { useState, useEffect } from "react";
import { CreditFeatures, CreditScoreResponse } from "@/types";
import { scoreCredit } from "@/lib/api";
import { Shield, Sparkles, TrendingUp, Lightbulb, Zap, Smartphone, ShoppingCart, Calendar } from "lucide-react";

export default function CreditScorer() {
  const [features, setFeatures] = useState<CreditFeatures>({
    mobile_recharge_frequency: 6,
    mobile_recharge_regularity: 0.75,
    utility_payment_ontime_pct: 85,
    ecommerce_txn_frequency: 5,
    ecommerce_avg_txn_value: 1250,
    digital_footprint_tenure_months: 24,
  });

  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<CreditScoreResponse | null>(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    scoreCredit(features).then((data) => {
      if (isMounted) {
        setResult(data);
        setLoading(false);
      }
    });
    return () => {
      isMounted = false;
    };
  }, [features]);

  const handleChange = (field: keyof CreditFeatures, value: number) => {
    setFeatures((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-6">
      
      {/* Left Column: Interactive Feature Sliders */}
      <div className="lg:col-span-6 space-y-6 bg-slate-900/60 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Zap className="w-5 h-5 text-sky-400" /> Alternative Data Inputs
          </h2>
          <span className="text-xs text-slate-400">Real-time XGBoost Evaluation</span>
        </div>

        {/* Feature 1: Utility Payment On-Time % */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <label className="font-medium text-slate-300 flex items-center gap-2">
              <Zap className="w-4 h-4 text-emerald-400" /> Utility Payment On-Time (%)
            </label>
            <span className="font-semibold text-sky-400">{features.utility_payment_ontime_pct}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            step="1"
            value={features.utility_payment_ontime_pct}
            onChange={(e) => handleChange("utility_payment_ontime_pct", parseFloat(e.target.value))}
            className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-500"
          />
        </div>

        {/* Feature 2: Mobile Recharge Regularity */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <label className="font-medium text-slate-300 flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-indigo-400" /> Mobile Recharge Regularity Score (0-1)
            </label>
            <span className="font-semibold text-sky-400">{features.mobile_recharge_regularity}</span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={features.mobile_recharge_regularity}
            onChange={(e) => handleChange("mobile_recharge_regularity", parseFloat(e.target.value))}
            className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
          />
        </div>

        {/* Feature 3: Mobile Recharge Frequency */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <label className="font-medium text-slate-300 flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-purple-400" /> Mobile Recharge Frequency (per month)
            </label>
            <span className="font-semibold text-purple-400">{features.mobile_recharge_frequency} recharges</span>
          </div>
          <input
            type="range"
            min="1"
            max="15"
            step="1"
            value={features.mobile_recharge_frequency}
            onChange={(e) => handleChange("mobile_recharge_frequency", parseInt(e.target.value))}
            className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
          />
        </div>

        {/* Feature 4: E-Commerce Txn Frequency */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <label className="font-medium text-slate-300 flex items-center gap-2">
              <ShoppingCart className="w-4 h-4 text-rose-400" /> E-commerce Txn Frequency (per month)
            </label>
            <span className="font-semibold text-rose-400">{features.ecommerce_txn_frequency} txns</span>
          </div>
          <input
            type="range"
            min="0"
            max="20"
            step="1"
            value={features.ecommerce_txn_frequency}
            onChange={(e) => handleChange("ecommerce_txn_frequency", parseInt(e.target.value))}
            className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-500"
          />
        </div>

        {/* Feature 5: E-Commerce Avg Txn Value */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <label className="font-medium text-slate-300 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-amber-400" /> E-commerce Avg Txn Value (₹)
            </label>
            <span className="font-semibold text-amber-400">₹{features.ecommerce_avg_txn_value.toLocaleString()}</span>
          </div>
          <input
            type="range"
            min="100"
            max="5000"
            step="100"
            value={features.ecommerce_avg_txn_value}
            onChange={(e) => handleChange("ecommerce_avg_txn_value", parseFloat(e.target.value))}
            className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
          />
        </div>

        {/* Feature 6: Digital Footprint Tenure */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <label className="font-medium text-slate-300 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-teal-400" /> Digital Footprint Tenure (Months)
            </label>
            <span className="font-semibold text-teal-400">{features.digital_footprint_tenure_months} months</span>
          </div>
          <input
            type="range"
            min="1"
            max="60"
            step="1"
            value={features.digital_footprint_tenure_months}
            onChange={(e) => handleChange("digital_footprint_tenure_months", parseInt(e.target.value))}
            className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-teal-500"
          />
        </div>

      </div>

      {/* Right Column: Prediction Score Meter & SHAP Insights */}
      <div className="lg:col-span-6 space-y-6">
        
        {/* Score Card */}
        <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Shield className="w-5 h-5 text-indigo-400" /> Predicted Credit Score
            </h3>
            {loading && <span className="text-xs text-sky-400 animate-pulse">Calculating SHAP...</span>}
          </div>

          <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-6">
            
            {/* Score Metric */}
            <div>
              <div className="text-5xl font-black tracking-tight bg-gradient-to-r from-sky-400 via-indigo-300 to-teal-300 bg-clip-text text-transparent">
                {result ? result.credit_score : "--"}
                <span className="text-xl font-medium text-slate-500"> / 100</span>
              </div>

              {/* Risk Category Badge */}
              <div className="mt-3">
                {result?.risk_bucket === "Low" ? (
                  <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    🟢 Low Credit Risk (High Score)
                  </span>
                ) : result?.risk_bucket === "Medium" ? (
                  <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    🟡 Medium Credit Risk
                  </span>
                ) : (
                  <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                    🔴 High Credit Risk (Low Score)
                  </span>
                )}
              </div>
            </div>

            {/* Circular Progress Gauge */}
            <div className="relative w-28 h-28 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-slate-800"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className={`${
                    result?.risk_bucket === "Low"
                      ? "text-emerald-400"
                      : result?.risk_bucket === "Medium"
                      ? "text-amber-400"
                      : "text-rose-400"
                  } transition-all duration-500`}
                  strokeDasharray={`${result ? result.credit_score : 0}, 100`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute font-bold text-slate-200 text-sm">
                {result ? `${result.credit_score}%` : "0%"}
              </div>
            </div>

          </div>
        </div>

        {/* SHAP Feature Driver Explanations */}
        <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl shadow-xl space-y-3">
          <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-sky-400" /> Top 3 Feature Contributions (SHAP)
          </h4>

          {result?.top_3_explanations.map((exp, idx) => (
            <div
              key={idx}
              className="p-3 bg-slate-800/60 border-l-4 border-sky-500 rounded-r-xl text-xs sm:text-sm text-slate-300 flex items-start gap-2"
            >
              <span className="text-sky-400 shrink-0">💡</span>
              <p>{exp}</p>
            </div>
          ))}
        </div>

        {/* Actionable Improvement Pathway Box */}
        <div className="bg-gradient-to-r from-emerald-950/40 to-teal-950/40 border border-emerald-500/30 p-5 rounded-2xl shadow-xl space-y-2">
          <div className="flex items-center gap-2 text-emerald-400 text-sm font-bold">
            <Lightbulb className="w-5 h-5 text-emerald-400 animate-pulse" />
            <span>Actionable Improvement Pathway</span>
          </div>
          <p className="text-xs sm:text-sm text-emerald-200 leading-relaxed">
            {result?.improvement_suggestion}
          </p>
        </div>

      </div>

    </div>
  );
}
