"""
Model Training Script for Credit Scoring Engine.
Trains an XGBoost Regressor and builds a SHAP TreeExplainer artifact.
"""

import os
import pandas as pd
import numpy as np
import joblib
from xgboost import XGBRegressor
import shap
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error, r2_score, mean_absolute_error

def train_credit_scoring_model():
    # File paths
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    data_path = os.path.join(base_dir, "data", "synthetic_credit_data.csv")
    model_path = os.path.join(base_dir, "model", "credit_model.joblib")
    explainer_path = os.path.join(base_dir, "model", "explainer.joblib")
    
    if not os.path.exists(data_path):
        raise FileNotFoundError(f"Dataset not found at {data_path}. Run data/generate_data.py first.")
        
    print(f"Loading data from {data_path}...")
    df = pd.read_csv(data_path)
    
    feature_cols = [
        "mobile_recharge_frequency",
        "mobile_recharge_regularity",
        "utility_payment_ontime_pct",
        "ecommerce_txn_frequency",
        "ecommerce_avg_txn_value",
        "digital_footprint_tenure_months"
    ]
    target_col = "credit_score"
    
    X = df[feature_cols]
    y = df[target_col]
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    print("Training XGBoost Regressor model...")
    model = XGBRegressor(
        n_estimators=150,
        max_depth=4,
        learning_rate=0.08,
        subsample=0.8,
        colsample_bytree=0.8,
        random_state=42
    )
    model.fit(X_train, y_train)
    
    # Model evaluation
    y_pred = model.predict(X_test)
    r2 = r2_score(y_test, y_pred)
    rmse = np.sqrt(mean_squared_error(y_test, y_pred))
    mae = mean_absolute_error(y_test, y_pred)
    
    print(f"\nModel Evaluation Metrics:")
    print(f"  R^2 Score: {r2:.4f}")
    print(f"  RMSE:      {rmse:.4f}")
    print(f"  MAE:       {mae:.4f}")
    
    # SHAP Explainer
    print("\nBuilding SHAP TreeExplainer artifact...")
    explainer = shap.TreeExplainer(model)
    
    # Save model and explainer
    os.makedirs(os.path.dirname(model_path), exist_ok=True)
    joblib.dump(model, model_path)
    joblib.dump(explainer, explainer_path)
    
    print(f"Model successfully saved to: {model_path}")
    print(f"Explainer successfully saved to: {explainer_path}")

if __name__ == "__main__":
    train_credit_scoring_model()
