"use client";

import React from "react";
import { SampleProfile } from "@/types";
import { Users, Sparkles, Lightbulb } from "lucide-react";

const SAMPLE_PROFILES: SampleProfile[] = [
  {
    id: "USER-1001",
    credit_score: 83.5,
    risk_bucket: "Low",
    utility_pct: 95.0,
    regularity: 0.92,
    tenure: 48,
    top_explanations: [
      "Utility payment regularity (95.0%) contributed positively to credit score (+12.4 pts).",
      "Mobile recharge consistency score (0.92) boosted financial score (+8.1 pts)."
    ],
    improvement: "Maintaining digital footprint tenure for another 6 months could raise score by ~2.5 pts."
  },
  {
    id: "USER-1002",
    credit_score: 79.2,
    risk_bucket: "Low",
    utility_pct: 92.0,
    regularity: 0.88,
    tenure: 36,
    top_explanations: [
      "High utility payment on-time rate (92.0%) added positive score points (+10.5 pts).",
      "Longer digital account tenure (36 mos) provided positive baseline (+6.2 pts)."
    ],
    improvement: "Increasing e-commerce transaction size by ₹500 could raise credit score by ~3.1 pts."
  },
  {
    id: "USER-1003",
    credit_score: 74.8,
    risk_bucket: "Low",
    utility_pct: 88.0,
    regularity: 0.85,
    tenure: 30,
    top_explanations: [
      "Consistent mobile recharge habits (score 0.85) boosted credit score (+7.5 pts).",
      "Utility payment regularity (88.0%) contributed positively to score (+7.1 pts)."
    ],
    improvement: "Improving utility payment regularity from 88% to 100% could raise score by ~4.2 pts."
  },
  {
    id: "USER-1004",
    credit_score: 71.0,
    risk_bucket: "Low",
    utility_pct: 82.0,
    regularity: 0.80,
    tenure: 24,
    top_explanations: [
      "Utility payment regularity (82.0%) contributed positively to credit score (+5.8 pts).",
      "Account tenure (24 mos) provided stable baseline (+4.3 pts)."
    ],
    improvement: "Boosting mobile recharge regularity score from 0.80 to 1.00 could raise score by ~5.0 pts."
  },
  {
    id: "USER-1005",
    credit_score: 64.5,
    risk_bucket: "Medium",
    utility_pct: 70.0,
    regularity: 0.65,
    tenure: 18,
    top_explanations: [
      "Utility payment regularity (70.0%) had neutral-to-positive contribution (+2.1 pts).",
      "Moderate digital account tenure (18 mos) restricted rapid score expansion (-3.2 pts)."
    ],
    improvement: "Improving utility payment regularity by 20% (70% to 90%) could raise credit score by ~11.5 pts."
  },
  {
    id: "USER-1006",
    credit_score: 58.2,
    risk_bucket: "Medium",
    utility_pct: 62.0,
    regularity: 0.60,
    tenure: 12,
    top_explanations: [
      "Inconsistent mobile recharge frequency (score 0.60) pulled down credit score (-5.4 pts).",
      "Short digital footprint tenure (12 mos) restricted score growth (-4.1 pts)."
    ],
    improvement: "Boosting mobile recharge regularity score from 0.60 to 0.85 could raise credit score by ~8.4 pts."
  },
  {
    id: "USER-1007",
    credit_score: 52.0,
    risk_bucket: "Medium",
    utility_pct: 55.0,
    regularity: 0.52,
    tenure: 10,
    top_explanations: [
      "Utility payment on-time rate (55.0%) impacted credit score negatively (-6.8 pts).",
      "Mobile recharge regularity (0.52) pulled down credit rating (-5.2 pts)."
    ],
    improvement: "Improving utility payment regularity by 20% (55% to 75%) could raise score by ~13.8 pts."
  },
  {
    id: "USER-1008",
    credit_score: 45.8,
    risk_bucket: "High",
    utility_pct: 42.0,
    regularity: 0.40,
    tenure: 6,
    top_explanations: [
      "Low utility payment regularity (42.0%) severely penalized credit score (-12.5 pts).",
      "Short account history (6 mos) limited overall financial confidence (-8.3 pts)."
    ],
    improvement: "Improving utility payment regularity from 42% to 62% could raise credit score by ~16.2 pts."
  },
  {
    id: "USER-1009",
    credit_score: 38.4,
    risk_bucket: "High",
    utility_pct: 35.0,
    regularity: 0.32,
    tenure: 4,
    top_explanations: [
      "Low utility payment regularity (35.0%) dragged down credit score (-15.1 pts).",
      "Irregular recharge patterns (score 0.32) lowered creditworthiness score (-10.4 pts)."
    ],
    improvement: "Improving utility payment regularity from 35% to 55% could raise credit score by ~18.5 pts."
  },
  {
    id: "USER-1010",
    credit_score: 29.5,
    risk_bucket: "High",
    utility_pct: 20.0,
    regularity: 0.20,
    tenure: 2,
    top_explanations: [
      "Poor utility bill payment history (20.0%) heavily penalized score (-19.2 pts).",
      "Limited digital tenure (2 mos) provided minimal data footprint (-12.0 pts)."
    ],
    improvement: "Improving utility payment regularity from 20% to 40% could raise credit score by ~21.0 pts."
  }
];

export default function SampleProfiles() {
  return (
    <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl shadow-xl space-y-6 py-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-indigo-400" /> Representative User Profiles (10 Profiles)
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Displaying sample profiles spanning Low, Medium, and High risk buckets with SHAP feature drivers & improvement pathways.
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm text-slate-300">
          <thead className="bg-slate-800/80 text-slate-400 uppercase font-semibold text-xs border-b border-slate-700">
            <tr>
              <th className="p-3">User ID</th>
              <th className="p-3">Credit Score</th>
              <th className="p-3">Risk Bucket</th>
              <th className="p-3">Utility %</th>
              <th className="p-3">Recharge Reg.</th>
              <th className="p-3">Tenure</th>
              <th className="p-3">Top SHAP Drivers</th>
              <th className="p-3">Improvement Pathway</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {SAMPLE_PROFILES.map((profile) => (
              <tr key={profile.id} className="hover:bg-slate-800/40 transition-colors">
                <td className="p-3 font-bold text-white whitespace-nowrap">{profile.id}</td>
                
                <td className="p-3 font-extrabold text-sky-400">{profile.credit_score}</td>
                
                <td className="p-3 whitespace-nowrap">
                  {profile.risk_bucket === "Low" ? (
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      🟢 Low Risk
                    </span>
                  ) : profile.risk_bucket === "Medium" ? (
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      🟡 Medium Risk
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                      🔴 High Risk
                    </span>
                  )}
                </td>

                <td className="p-3 text-slate-200">{profile.utility_pct}%</td>
                <td className="p-3 text-slate-200">{profile.regularity}</td>
                <td className="p-3 text-slate-200">{profile.tenure} mos</td>
                
                <td className="p-3 max-w-xs text-xs text-slate-300 space-y-1">
                  {profile.top_explanations.map((exp, idx) => (
                    <div key={idx} className="flex items-start gap-1">
                      <Sparkles className="w-3 h-3 text-sky-400 shrink-0 mt-0.5" />
                      <span>{exp}</span>
                    </div>
                  ))}
                </td>

                <td className="p-3 max-w-xs text-xs text-emerald-300">
                  <div className="flex items-start gap-1">
                    <Lightbulb className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{profile.improvement}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
