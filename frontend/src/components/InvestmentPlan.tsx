"use client";

import React, { useState, useEffect } from "react";
import { evaluateRiskProfile, fetchInvestmentPlan } from "@/lib/api";
import { RiskProfileResponse, InvestmentPlanResponse } from "@/types";
import RiskQuiz from "./RiskQuiz";
import Disclaimer from "./Disclaimer";
import { Target, PieChart, TrendingUp, DollarSign } from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

export default function InvestmentPlanComponent() {
  const [answers, setAnswers] = useState<number[]>([3, 3, 3, 3, 3, 3]);
  const [riskProfile, setRiskProfile] = useState<RiskProfileResponse | null>(null);
  const [monthlyAmount, setMonthlyAmount] = useState<number>(2000);
  const [plan, setPlan] = useState<InvestmentPlanResponse | null>(null);

  useEffect(() => {
    let isMounted = true;
    evaluateRiskProfile(answers).then((profile) => {
      if (isMounted) {
        setRiskProfile(profile);
        fetchInvestmentPlan(profile.risk_bucket, monthlyAmount).then((planData) => {
          if (isMounted) setPlan(planData);
        });
      }
    });
    return () => {
      isMounted = false;
    };
  }, [answers, monthlyAmount]);

  return (
    <div className="space-y-8 py-4">
      {/* Prominent Educational Disclaimer Banner */}
      <Disclaimer />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Risk Questionnaire */}
        <div className="lg:col-span-7">
          <RiskQuiz onQuizComplete={(newAnswers) => setAnswers(newAnswers)} />
        </div>

        {/* Right: Risk Result & Asset Allocation */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Risk Appetite Result Card */}
          <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Target className="w-5 h-5 text-indigo-400" /> Risk Appetite Profile
              </h3>
              <span className="text-xs font-semibold text-slate-400">
                Score: {riskProfile?.total_score} / 24
              </span>
            </div>

            <div>
              {riskProfile?.risk_bucket === "Low" ? (
                <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 inline-block mb-2">
                  🛡️ Low Risk Appetite (Conservative)
                </span>
              ) : riskProfile?.risk_bucket === "Medium" ? (
                <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20 inline-block mb-2">
                  ⚖️ Medium Risk Appetite (Moderate)
                </span>
              ) : (
                <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20 inline-block mb-2">
                  🚀 High Risk Appetite (Aggressive)
                </span>
              )}

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {riskProfile?.description}
              </p>
            </div>
          </div>

          {/* Monthly Investment Slider */}
          <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl shadow-xl space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-sm font-bold text-white flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-emerald-400" /> Monthly Investment Amount
              </label>
              <span className="text-base font-black text-emerald-400">
                ₹{monthlyAmount.toLocaleString()} / mo
              </span>
            </div>
            <input
              type="range"
              min="500"
              max="5000"
              step="250"
              value={monthlyAmount}
              onChange={(e) => setMonthlyAmount(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
          </div>

          {/* Suggested Asset Allocation */}
          <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl shadow-xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
              <PieChart className="w-5 h-5 text-sky-400" /> Suggested Asset Allocation
            </h3>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                  <span>🏦 Debt Funds / RDs</span>
                  <span className="text-sky-400">{plan?.allocation.debt_funds_rds}%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-sky-500 transition-all duration-500"
                    style={{ width: `${plan?.allocation.debt_funds_rds}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                  <span>⚖️ Hybrid Funds</span>
                  <span className="text-indigo-400">{plan?.allocation.hybrid_funds}%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-500 transition-all duration-500"
                    style={{ width: `${plan?.allocation.hybrid_funds}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                  <span>📈 Equity Funds</span>
                  <span className="text-rose-400">{plan?.allocation.equity_funds}%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-rose-500 transition-all duration-500"
                    style={{ width: `${plan?.allocation.equity_funds}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* 1-to-5 Year Growth Projection Recharts Line Chart */}
      <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-400" /> 1-to-5 Year SIP Growth Projection Scenarios
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Comparing Conservative (6%), Moderate (10%), and Aggressive (14% p.a.) compounding curves for ₹{monthlyAmount.toLocaleString()}/mo.
            </p>
          </div>
        </div>

        <div className="h-80 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={plan?.projections || []}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
              <XAxis dataKey="year" stroke="#94a3b8" tickFormatter={(v) => `Year ${v}`} />
              <YAxis stroke="#94a3b8" tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
              <Tooltip
                contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: "12px" }}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                formatter={(val: any) => [`₹${Number(val || 0).toLocaleString()}`, ""]}
                labelFormatter={(lbl) => `Year ${lbl}`}
              />
              <Legend />
              <Line type="monotone" dataKey="total_invested" name="Total Invested" stroke="#94a3b8" strokeDasharray="5 5" strokeWidth={2} />
              <Line type="monotone" dataKey="conservative" name="Conservative (6% p.a.)" stroke="#38bdf8" strokeWidth={3} />
              <Line type="monotone" dataKey="moderate" name="Moderate (10% p.a.)" stroke="#10b981" strokeWidth={3} />
              <Line type="monotone" dataKey="aggressive" name="Aggressive (14% p.a.)" stroke="#f43f5e" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}
