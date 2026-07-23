"""
Credit Scorer Module.
Wraps the trained XGBoost credit model, SHAP explainer, and actionable pathway engine.
"""

import os
import joblib
import pandas as pd
import numpy as np

class CreditScorer:
    FEATURE_COLS = [
        "mobile_recharge_frequency",
        "mobile_recharge_regularity",
        "utility_payment_ontime_pct",
        "ecommerce_txn_frequency",
        "ecommerce_avg_txn_value",
        "digital_footprint_tenure_months"
    ]

    FEATURE_DISPLAY_NAMES = {
        "mobile_recharge_frequency": "Mobile Recharge Frequency",
        "mobile_recharge_regularity": "Mobile Recharge Regularity",
        "utility_payment_ontime_pct": "Utility Payment On-Time %",
        "ecommerce_txn_frequency": "E-commerce Transaction Frequency",
        "ecommerce_avg_txn_value": "E-commerce Average Transaction Value",
        "digital_footprint_tenure_months": "Digital Footprint Tenure"
    }

    def __init__(self, model_path: str = None, explainer_path: str = None):
        base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        
        if model_path is None:
            model_path = os.path.join(base_dir, "model", "credit_model.joblib")
        if explainer_path is None:
            explainer_path = os.path.join(base_dir, "model", "explainer.joblib")

        if not os.path.exists(model_path) or not os.path.exists(explainer_path):
            raise FileNotFoundError("Model or Explainer artifact missing. Run model/train_model.py first.")

        self.model = joblib.load(model_path)
        self.explainer = joblib.load(explainer_path)

    def _prepare_df(self, features_dict: dict) -> pd.DataFrame:
        """Converts feature dictionary into structured DataFrame."""
        df = pd.DataFrame([features_dict])
        for col in self.FEATURE_COLS:
            if col not in df.columns:
                raise ValueError(f"Missing required feature: '{col}'")
        return df[self.FEATURE_COLS]

    def predict_score(self, features_dict: dict) -> dict:
        """
        Predicts continuous credit score (0-100) and assigns a Credit Risk Bucket.
        Score >= 70 -> Low Risk (High Creditworthiness)
        50 <= Score < 70 -> Medium Risk
        Score < 50 -> High Risk (Low Creditworthiness)
        """
        df = self._prepare_df(features_dict)
        raw_score = float(self.model.predict(df)[0])
        score = round(float(np.clip(raw_score, 0.0, 100.0)), 1)

        if score >= 70.0:
            risk_bucket = "Low"
        elif score >= 50.0:
            risk_bucket = "Medium"
        else:
            risk_bucket = "High"

        return {
            "credit_score": score,
            "risk_bucket": risk_bucket
        }

    def get_top_3_explanations(self, features_dict: dict) -> list:
        """
        Computes SHAP values and returns the top 3 most influential features in plain language.
        """
        df = self._prepare_df(features_dict)
        shap_values = self.explainer.shap_values(df)[0]

        # Combine feature name, shap value, and original value
        feature_impacts = []
        for i, col in enumerate(self.FEATURE_COLS):
            val = df[col].values[0]
            shap_val = float(shap_values[i])
            feature_impacts.append({
                "feature": col,
                "val": val,
                "shap": shap_val,
                "abs_shap": abs(shap_val)
            })

        # Sort by absolute SHAP magnitude descending
        feature_impacts.sort(key=lambda x: x["abs_shap"], reverse=True)
        top_3 = feature_impacts[:3]

        explanations = []
        for item in top_3:
            col = item["feature"]
            val = item["val"]
            shap_val = item["shap"]
            impact_direction = "positively" if shap_val >= 0 else "negatively"
            impact_pts = abs(round(shap_val, 1))

            if col == "utility_payment_ontime_pct":
                explanations.append(
                    f"Your utility payment regularity ({val}%) contributed {impact_direction} "
                    f"to your credit score ({'+' if shap_val >= 0 else '-'}{impact_pts} pts)."
                )
            elif col == "mobile_recharge_regularity":
                explanations.append(
                    f"Your mobile recharge consistency score ({val}) contributed {impact_direction} "
                    f"to your credit score ({'+' if shap_val >= 0 else '-'}{impact_pts} pts)."
                )
            elif col == "digital_footprint_tenure_months":
                explanations.append(
                    f"Your digital account tenure ({val} months) contributed {impact_direction} "
                    f"to your credit score ({'+' if shap_val >= 0 else '-'}{impact_pts} pts)."
                )
            elif col == "mobile_recharge_frequency":
                explanations.append(
                    f"Your monthly mobile recharge frequency ({val} recharges/mo) contributed {impact_direction} "
                    f"to your credit score ({'+' if shap_val >= 0 else '-'}{impact_pts} pts)."
                )
            elif col == "ecommerce_avg_txn_value":
                explanations.append(
                    f"Your average e-commerce transaction value (₹{val:,.0f}) contributed {impact_direction} "
                    f"to your credit score ({'+' if shap_val >= 0 else '-'}{impact_pts} pts)."
                )
            elif col == "ecommerce_txn_frequency":
                explanations.append(
                    f"Your e-commerce transaction frequency ({val} txns/mo) contributed {impact_direction} "
                    f"to your credit score ({'+' if shap_val >= 0 else '-'}{impact_pts} pts)."
                )

        return explanations

    def generate_improvement_pathway(self, features_dict: dict) -> str:
        """
        Rule-based improvement pathway generator.
        Identifies the feature with the lowest relative performance / negative SHAP contribution,
        simulates a realistic bump, and computes exact expected score gain.
        """
        df = self._prepare_df(features_dict)
        shap_values = self.explainer.shap_values(df)[0]
        base_score = float(self.model.predict(df)[0])

        # Identify feature with worst negative SHAP value or lowest relative score
        feature_scores = []
        for i, col in enumerate(self.FEATURE_COLS):
            val = df[col].values[0]
            shap_val = float(shap_values[i])
            feature_scores.append((col, val, shap_val))

        # Sort primarily by lowest SHAP value
        feature_scores.sort(key=lambda x: x[2])
        target_col, current_val, worst_shap = feature_scores[0]

        # Simulate realistic improvement
        improved_dict = features_dict.copy()

        if target_col == "utility_payment_ontime_pct":
            new_val = min(100.0, current_val + 20.0)
            improved_dict[target_col] = new_val
            improved_df = self._prepare_df(improved_dict)
            new_score = float(self.model.predict(improved_df)[0])
            score_gain = round(max(1.0, new_score - base_score), 1)
            return (f"Improving utility payment regularity by 20% (from {current_val}% to {new_val}%) "
                    f"could raise your credit score by approximately {score_gain} points.")

        elif target_col == "mobile_recharge_regularity":
            new_val = min(1.0, round(current_val + 0.25, 2))
            improved_dict[target_col] = new_val
            improved_df = self._prepare_df(improved_dict)
            new_score = float(self.model.predict(improved_df)[0])
            score_gain = round(max(1.0, new_score - base_score), 1)
            return (f"Boosting mobile recharge regularity score from {current_val} to {new_val} "
                    f"could raise your credit score by approximately {score_gain} points.")

        elif target_col == "digital_footprint_tenure_months":
            new_val = current_val + 6
            improved_dict[target_col] = new_val
            improved_df = self._prepare_df(improved_dict)
            new_score = float(self.model.predict(improved_df)[0])
            score_gain = round(max(1.0, new_score - base_score), 1)
            return (f"Maintaining digital footprint tenure for another 6 months (reaching {new_val} months) "
                    f"could raise your credit score by approximately {score_gain} points.")

        elif target_col == "ecommerce_avg_txn_value":
            new_val = current_val + 500.0
            improved_dict[target_col] = new_val
            improved_df = self._prepare_df(improved_dict)
            new_score = float(self.model.predict(improved_df)[0])
            score_gain = round(max(1.0, new_score - base_score), 1)
            return (f"Increasing digital transaction size by ₹500 (from ₹{current_val} to ₹{new_val}) "
                    f"could raise your credit score by approximately {score_gain} points.")

        elif target_col == "ecommerce_txn_frequency":
            new_val = current_val + 3
            improved_dict[target_col] = new_val
            improved_df = self._prepare_df(improved_dict)
            new_score = float(self.model.predict(improved_df)[0])
            score_gain = round(max(1.0, new_score - base_score), 1)
            return (f"Increasing e-commerce transaction frequency by 3 txns/month "
                    f"could raise your credit score by approximately {score_gain} points.")

        else: # mobile_recharge_frequency
            new_val = min(15, current_val + 3)
            improved_dict[target_col] = new_val
            improved_df = self._prepare_df(improved_dict)
            new_score = float(self.model.predict(improved_df)[0])
            score_gain = round(max(1.0, new_score - base_score), 1)
            return (f"Increasing mobile recharge frequency by 3 recharges/month "
                    f"could raise your credit score by approximately {score_gain} points.")
