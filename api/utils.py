"""
Helper utilities for Risk Profiling and Micro-Investment Planning.
"""

from typing import Dict, List, Any

# 6-Question Assessment Config
RISK_QUESTIONNAIRE = [
    {
        "id": "q1_age",
        "question": "What is your age group?",
        "options": [
            {"label": "Under 25 years", "score": 4},
            {"label": "25 - 35 years", "score": 3},
            {"label": "36 - 50 years", "score": 2},
            {"label": "Above 50 years", "score": 1}
        ]
    },
    {
        "id": "q2_income_stability",
        "question": "How stable is your monthly income?",
        "options": [
            {"label": "Fixed monthly salary / established business", "score": 4},
            {"label": "Multiple income sources", "score": 3},
            {"label": "Variable monthly earnings / commission-based", "score": 2},
            {"label": "Daily wage / irregular gig work", "score": 1}
        ]
    },
    {
        "id": "q3_horizon",
        "question": "How long do you plan to keep your money invested?",
        "options": [
            {"label": "More than 5 years", "score": 4},
            {"label": "3 to 5 years", "score": 3},
            {"label": "1 to 3 years", "score": 2},
            {"label": "Less than 1 year", "score": 1}
        ]
    },
    {
        "id": "q4_market_drop_reaction",
        "question": "If your investment drops by 20% due to market fluctuations, what would you do?",
        "options": [
            {"label": "Invest more money to take advantage of lower prices", "score": 4},
            {"label": "Hold and wait for market recovery", "score": 3},
            {"label": "Sell a portion to reduce risk", "score": 2},
            {"label": "Sell everything immediately to prevent further loss", "score": 1}
        ]
    },
    {
        "id": "q5_emergency_savings",
        "question": "Do you have emergency savings set aside?",
        "options": [
            {"label": "More than 6 months of living expenses", "score": 4},
            {"label": "3 to 6 months of living expenses", "score": 3},
            {"label": "1 to 2 months of living expenses", "score": 2},
            {"label": "No emergency savings", "score": 1}
        ]
    },
    {
        "id": "q6_goal",
        "question": "What is your primary investment goal?",
        "options": [
            {"label": "Aggressive wealth creation / maximum long-term growth", "score": 4},
            {"label": "Balanced growth with moderate income", "score": 3},
            {"label": "Capital safety with mild returns", "score": 2},
            {"label": "Capital preservation (zero risk)", "score": 1}
        ]
    }
]

# Risk Bucket Mapping
ALLOCATIONS = {
    "Low": {
        "debt_funds_rds": 70,
        "hybrid_funds": 30,
        "equity_funds": 0
    },
    "Medium": {
        "debt_funds_rds": 40,
        "hybrid_funds": 40,
        "equity_funds": 20
    },
    "High": {
        "debt_funds_rds": 20,
        "hybrid_funds": 30,
        "equity_funds": 50
    }
}

def calculate_risk_bucket(answers_scores: List[int]) -> Dict[str, Any]:
    """
    Calculates total risk score (6-24) and maps to Low / Medium / High risk appetite bucket.
    """
    if len(answers_scores) != 6:
        raise ValueError("Exactly 6 answer scores are required.")
    
    for s in answers_scores:
        if s not in [1, 2, 3, 4]:
            raise ValueError("Each score must be an integer between 1 and 4.")
            
    total_score = sum(answers_scores)
    
    if total_score <= 11:
        bucket = "Low"
        description = "Conservative Investor - Focuses on capital preservation and low-risk fixed income."
    elif total_score <= 17:
        bucket = "Medium"
        description = "Moderate Investor - Balances stability with moderate equity growth exposure."
    else:
        bucket = "High"
        description = "Aggressive Investor - Seeks high long-term wealth accumulation through equity."

    return {
        "total_score": total_score,
        "max_score": 24,
        "risk_bucket": bucket,
        "description": description
    }

def calculate_sip_growth(monthly_amount: float, annual_rate: float, years: int) -> float:
    """
    Calculates future value of Systematic Investment Plan (SIP) compounded monthly.
    Formula: FV = P * [((1 + i)^n - 1) / i] * (1 + i)
    where P = monthly investment, i = annual_rate / 12, n = 12 * years.
    """
    i = annual_rate / 12.0
    n = 12 * years
    if i == 0:
        return monthly_amount * n
    fv = monthly_amount * (((1 + i) ** n - 1) / i) * (1 + i)
    return round(fv, 2)

def generate_investment_plan(risk_bucket: str, monthly_amount: float) -> Dict[str, Any]:
    """
    Generates asset allocation and 1-to-5 year growth projections under 3 scenarios:
    - Conservative (6% p.a.)
    - Moderate (10% p.a.)
    - Aggressive (14% p.a.)
    """
    if risk_bucket not in ALLOCATIONS:
        raise ValueError(f"Invalid risk_bucket '{risk_bucket}'. Expected Low, Medium, or High.")

    allocation = ALLOCATIONS[risk_bucket]
    
    scenarios_rates = {
        "conservative": 0.06,
        "moderate": 0.10,
        "aggressive": 0.14
    }

    projections = []
    for yr in range(1, 6):
        total_invested = round(monthly_amount * 12 * yr, 2)
        consv_val = calculate_sip_growth(monthly_amount, scenarios_rates["conservative"], yr)
        mod_val = calculate_sip_growth(monthly_amount, scenarios_rates["moderate"], yr)
        aggr_val = calculate_sip_growth(monthly_amount, scenarios_rates["aggressive"], yr)

        projections.append({
            "year": yr,
            "total_invested": total_invested,
            "conservative": consv_val,
            "moderate": mod_val,
            "aggressive": aggr_val
        })

    return {
        "monthly_amount": monthly_amount,
        "risk_bucket": risk_bucket,
        "allocation": allocation,
        "projections": projections,
        "disclaimer": "For educational purposes only. Not regulated financial advice."
    }
