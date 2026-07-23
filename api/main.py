"""
FastAPI Backend Application for Credit Scoring & Micro-Investment Advisor.
"""

import os
import sys
from typing import List, Dict, Any
from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

# Ensure parent directory is in python path
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from model.scorer import CreditScorer
from api.utils import calculate_risk_bucket, generate_investment_plan, RISK_QUESTIONNAIRE

app = FastAPI(
    title="Transparent Credit Scoring & AI-Driven Micro-Investment API",
    description="API for alternative data credit scoring with SHAP explainability and micro-investment planning.",
    version="1.0.0"
)

# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Lazy initialize scorer artifact
_scorer = None

def get_scorer() -> CreditScorer:
    global _scorer
    if _scorer is None:
        try:
            _scorer = CreditScorer()
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Failed to initialize CreditScorer model: {str(e)}"
            )
    return _scorer

# Request Schemas
class FeatureInput(BaseModel):
    mobile_recharge_frequency: float = Field(..., ge=1, le=15, description="Mobile recharges per month")
    mobile_recharge_regularity: float = Field(..., ge=0.0, le=1.0, description="Consistency score (0.0 - 1.0)")
    utility_payment_ontime_pct: float = Field(..., ge=0.0, le=100.0, description="Utility bills paid on time %")
    ecommerce_txn_frequency: float = Field(..., ge=0.0, le=20.0, description="E-commerce purchases per month")
    ecommerce_avg_txn_value: float = Field(..., ge=100.0, le=5000.0, description="Average order value in INR")
    digital_footprint_tenure_months: int = Field(..., ge=1, le=60, description="Digital account tenure in months")

class RiskProfileInput(BaseModel):
    answers: List[int] = Field(
        ..., 
        min_items=6, 
        max_items=6, 
        description="List of 6 integers (each between 1 and 4) representing quiz responses."
    )

class InvestmentPlanInput(BaseModel):
    risk_bucket: str = Field(..., description="Investment risk appetite bucket ('Low', 'Medium', or 'High')")
    monthly_amount: float = Field(..., ge=500.0, le=5000.0, description="Monthly investment amount in INR")

# Response Schemas
class CreditScoreResponse(BaseModel):
    credit_score: float
    risk_bucket: str
    top_3_explanations: List[str]
    improvement_suggestion: str

class RiskProfileResponse(BaseModel):
    total_score: int
    max_score: int
    risk_bucket: str
    description: str

class InvestmentPlanResponse(BaseModel):
    monthly_amount: float
    risk_bucket: str
    allocation: Dict[str, float]
    projections: List[Dict[str, Any]]
    disclaimer: str

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "FinTech Credit & Investment API"}

@app.get("/questionnaire")
def get_questionnaire():
    return {"questionnaire": RISK_QUESTIONNAIRE}

@app.post("/score", response_model=CreditScoreResponse)
def score_credit(features: FeatureInput):
    """
    Computes transparent credit score (0-100), risk bucket, top-3 SHAP driver explanations,
    and a personalized actionable improvement pathway.
    """
    scorer = get_scorer()
    feat_dict = features.model_dump()
    
    score_res = scorer.predict_score(feat_dict)
    explanations = scorer.get_top_3_explanations(feat_dict)
    improvement = scorer.generate_improvement_pathway(feat_dict)

    return CreditScoreResponse(
        credit_score=score_res["credit_score"],
        risk_bucket=score_res["risk_bucket"],
        top_3_explanations=explanations,
        improvement_suggestion=improvement
    )

@app.post("/risk-profile", response_model=RiskProfileResponse)
def evaluate_risk_profile(data: RiskProfileInput):
    """
    Evaluates 6-question questionnaire answers to bucket user into Low, Medium, or High risk appetite.
    """
    try:
        res = calculate_risk_bucket(data.answers)
        return RiskProfileResponse(**res)
    except ValueError as ve:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(ve))

@app.post("/investment-plan", response_model=InvestmentPlanResponse)
def get_investment_plan(data: InvestmentPlanInput):
    """
    Generates recommended instrument allocation and 1-5 year compound interest SIP growth projections.
    """
    try:
        res = generate_investment_plan(data.risk_bucket, data.monthly_amount)
        return InvestmentPlanResponse(**res)
    except ValueError as ve:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(ve))
