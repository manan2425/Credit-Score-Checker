"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import CreditScorer from "@/components/CreditScorer";
import InvestmentPlanComponent from "@/components/InvestmentPlan";
import SampleProfiles from "@/components/SampleProfiles";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"credit" | "advisor" | "samples">("credit");

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 selection:bg-sky-500 selection:text-white">
      
      {/* Sticky Header with Navigation Tabs */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {activeTab === "credit" && (
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-4">
              <h2 className="text-2xl font-black bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                Alternative Data Credit Scoring & SHAP Explainability
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Evaluate non-traditional digital footprint metrics, view top-3 SHAP driver cards, and receive personalized actionable improvement pathways.
              </p>
            </div>
            <CreditScorer />
          </div>
        )}

        {activeTab === "advisor" && (
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-4">
              <h2 className="text-2xl font-black bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                Risk Profiling & AI Micro-Investment Advisor
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Evaluate risk appetite through a 6-question questionnaire, review suggested asset allocations, and simulate 1-to-5 year compound interest SIP growth projections.
              </p>
            </div>
            <InvestmentPlanComponent />
          </div>
        )}

        {activeTab === "samples" && (
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-4">
              <h2 className="text-2xl font-black bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                Representative Sample Profiles Browser
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Explore 10 representative user profiles across Low, Medium, and High risk buckets with predicted scores and SHAP driver explanations.
              </p>
            </div>
            <SampleProfiles />
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/80 backdrop-blur-md py-6 text-center text-xs text-slate-500">
        <p>
          FinTech Hackathon Prototype: <strong className="text-slate-400">Transparent Credit Scoring & AI Micro-Investment Advisor</strong>
        </p>
      </footer>

    </div>
  );
}
