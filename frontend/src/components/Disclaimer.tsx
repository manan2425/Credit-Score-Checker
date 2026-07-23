"use client";

import React from "react";
import { AlertTriangle } from "lucide-react";

export default function Disclaimer() {
  return (
    <div className="w-full bg-gradient-to-r from-amber-500/10 via-rose-500/10 to-amber-500/10 border border-amber-500/30 rounded-xl p-4 my-6 backdrop-blur-md flex items-center justify-center gap-3 text-amber-200 text-sm font-medium shadow-lg shadow-amber-950/20">
      <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 animate-bounce" />
      <p className="text-center">
        <strong className="text-amber-300">DISCLAIMER:</strong> For educational purposes only. Not regulated financial advice.
      </p>
    </div>
  );
}
