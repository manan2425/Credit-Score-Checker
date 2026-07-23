"use client";

import React, { useState } from "react";
import { HelpCircle, CheckCircle2 } from "lucide-react";

interface RiskQuizProps {
  onQuizComplete: (answers: number[]) => void;
}

const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "What is your age bracket?",
    options: [
      { label: "Under 25 years", score: 4 },
      { label: "25 - 35 years", score: 3 },
      { label: "36 - 50 years", score: 2 },
      { label: "Above 50 years", score: 1 },
    ],
  },
  {
    id: 2,
    question: "How stable is your monthly income?",
    options: [
      { label: "Fixed salary / established business", score: 4 },
      { label: "Multiple income sources", score: 3 },
      { label: "Variable monthly earnings", score: 2 },
      { label: "Daily wage / irregular gig work", score: 1 },
    ],
  },
  {
    id: 3,
    question: "How long do you plan to keep your money invested?",
    options: [
      { label: "More than 5 years", score: 4 },
      { label: "3 to 5 years", score: 3 },
      { label: "1 to 3 years", score: 2 },
      { label: "Less than 1 year", score: 1 },
    ],
  },
  {
    id: 4,
    question: "If your investment drops by 20% due to market drops, what do you do?",
    options: [
      { label: "Invest more money at lower prices", score: 4 },
      { label: "Hold and wait for market recovery", score: 3 },
      { label: "Sell a portion to reduce risk", score: 2 },
      { label: "Sell everything immediately to prevent further loss", score: 1 },
    ],
  },
  {
    id: 5,
    question: "Do you have emergency savings set aside?",
    options: [
      { label: "More than 6 months of expenses", score: 4 },
      { label: "3 to 6 months of expenses", score: 3 },
      { label: "1 to 2 months of expenses", score: 2 },
      { label: "No emergency savings", score: 1 },
    ],
  },
  {
    id: 6,
    question: "What is your primary investment goal?",
    options: [
      { label: "Aggressive wealth creation / high growth", score: 4 },
      { label: "Balanced growth with moderate income", score: 3 },
      { label: "Capital safety with mild returns", score: 2 },
      { label: "Capital preservation (zero risk)", score: 1 },
    ],
  },
];

export default function RiskQuiz({ onQuizComplete }: RiskQuizProps) {
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([3, 3, 3, 3, 3, 3]);

  const handleOptionSelect = (questionIndex: number, score: number) => {
    const updated = [...selectedAnswers];
    updated[questionIndex] = score;
    setSelectedAnswers(updated);
    onQuizComplete(updated);
  };

  return (
    <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl shadow-xl space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-indigo-400" /> 6-Question Risk Assessment
        </h3>
        <span className="text-xs text-slate-400">Total Score: {selectedAnswers.reduce((a, b) => a + b, 0)} / 24</span>
      </div>

      <div className="space-y-6">
        {QUIZ_QUESTIONS.map((q, idx) => (
          <div key={q.id} className="space-y-3">
            <h4 className="text-sm font-semibold text-slate-200">
              Q{q.id}. {q.question}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {q.options.map((opt, oIdx) => {
                const isSelected = selectedAnswers[idx] === opt.score;
                return (
                  <button
                    key={oIdx}
                    type="button"
                    onClick={() => handleOptionSelect(idx, opt.score)}
                    className={`p-3 rounded-xl text-left text-xs font-medium border transition-all flex items-center justify-between ${
                      isSelected
                        ? "bg-indigo-600/20 border-indigo-500 text-indigo-200 shadow-md shadow-indigo-500/10"
                        : "bg-slate-800/40 border-slate-700/60 text-slate-400 hover:border-slate-600 hover:bg-slate-800/80"
                    }`}
                  >
                    <span>{opt.label}</span>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
