export interface CreditFeatures {
  mobile_recharge_frequency: number;
  mobile_recharge_regularity: number;
  utility_payment_ontime_pct: number;
  ecommerce_txn_frequency: number;
  ecommerce_avg_txn_value: number;
  digital_footprint_tenure_months: number;
}

export interface CreditScoreResponse {
  credit_score: number;
  risk_bucket: "Low" | "Medium" | "High";
  top_3_explanations: string[];
  improvement_suggestion: string;
}

export interface RiskProfileResponse {
  total_score: number;
  max_score: number;
  risk_bucket: "Low" | "Medium" | "High";
  description: string;
}

export interface ProjectionScenario {
  year: number;
  total_invested: number;
  conservative: number;
  moderate: number;
  aggressive: number;
}

export interface InvestmentPlanResponse {
  monthly_amount: number;
  risk_bucket: "Low" | "Medium" | "High";
  allocation: {
    debt_funds_rds: number;
    hybrid_funds: number;
    equity_funds: number;
  };
  projections: ProjectionScenario[];
  disclaimer: string;
}

export interface SampleProfile {
  id: string;
  credit_score: number;
  risk_bucket: "Low" | "Medium" | "High";
  utility_pct: number;
  regularity: number;
  tenure: number;
  top_explanations: string[];
  improvement: string;
}
