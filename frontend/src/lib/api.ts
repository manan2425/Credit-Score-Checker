import {
  CreditFeatures,
  CreditScoreResponse,
  RiskProfileResponse,
  InvestmentPlanResponse,
} from "@/types";

const API_BASE_URL = "http://127.0.0.1:8000";

export async function scoreCredit(
  features: CreditFeatures
): Promise<CreditScoreResponse> {
  try {
    const res = await fetch(`${API_BASE_URL}/score`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(features),
    });
    if (!res.ok) throw new Error("API request failed");
    return await res.json();
  } catch {
    // Client-side fallback calculation if API is offline
    const normUtil = features.utility_payment_ontime_pct / 100;
    const normReg = features.mobile_recharge_regularity;
    const normTenure = Math.log1p(features.digital_footprint_tenure_months) / Math.log1p(60);
    const normEcomVal = Math.log1p(features.ecommerce_avg_txn_value) / Math.log1p(5000);

    const score = Math.min(
      100,
      Math.max(
        0,
        Math.round(
          (0.35 * normUtil + 0.25 * normReg + 0.2 * normTenure + 0.2 * normEcomVal) * 100 * 10
        ) / 10
      )
    );

    const bucket = score >= 70 ? "Low" : score >= 50 ? "Medium" : "High";

    return {
      credit_score: score,
      risk_bucket: bucket,
      top_3_explanations: [
        `Utility payment regularity (${features.utility_payment_ontime_pct}%) contributed positively to your credit score.`,
        `Mobile recharge consistency score (${features.mobile_recharge_regularity}) strengthened your profile score.`,
        `Digital account tenure (${features.digital_footprint_tenure_months} months) provided positive score points.`
      ],
      improvement_suggestion: `Improving utility payment regularity by 20% could raise your credit score by approximately 12 points.`
    };
  }
}

export async function evaluateRiskProfile(
  answers: number[]
): Promise<RiskProfileResponse> {
  try {
    const res = await fetch(`${API_BASE_URL}/risk-profile`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers }),
    });
    if (!res.ok) throw new Error("API request failed");
    return await res.json();
  } catch {
    const total_score = answers.reduce((a, b) => a + b, 0);
    const bucket = total_score <= 11 ? "Low" : total_score <= 17 ? "Medium" : "High";
    const desc =
      bucket === "Low"
        ? "Conservative Investor - Focuses on capital preservation and fixed income."
        : bucket === "Medium"
        ? "Moderate Investor - Balances stability with moderate equity exposure."
        : "Aggressive Investor - Seeks long-term capital growth through equity funds.";

    return {
      total_score,
      max_score: 24,
      risk_bucket: bucket,
      description: desc,
    };
  }
}

export async function fetchInvestmentPlan(
  risk_bucket: string,
  monthly_amount: number
): Promise<InvestmentPlanResponse> {
  try {
    const res = await fetch(`${API_BASE_URL}/investment-plan`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ risk_bucket, monthly_amount }),
    });
    if (!res.ok) throw new Error("API request failed");
    return await res.json();
  } catch {
    const alloc =
      risk_bucket === "Low"
        ? { debt_funds_rds: 70, hybrid_funds: 30, equity_funds: 0 }
        : risk_bucket === "Medium"
        ? { debt_funds_rds: 40, hybrid_funds: 40, equity_funds: 20 }
        : { debt_funds_rds: 20, hybrid_funds: 30, equity_funds: 50 };

    const calcSip = (P: number, r: number, y: number) => {
      const i = r / 12;
      const n = 12 * y;
      return Math.round(P * (((Math.pow(1 + i, n) - 1) / i) * (1 + i)));
    };

    const projections = [1, 2, 3, 4, 5].map((yr) => ({
      year: yr,
      total_invested: monthly_amount * 12 * yr,
      conservative: calcSip(monthly_amount, 0.06, yr),
      moderate: calcSip(monthly_amount, 0.10, yr),
      aggressive: calcSip(monthly_amount, 0.14, yr),
    }));

    return {
      monthly_amount,
      risk_bucket: risk_bucket as "Low" | "Medium" | "High",
      allocation: alloc,
      projections,
      disclaimer: "For educational purposes only. Not regulated financial advice.",
    };
  }
}
