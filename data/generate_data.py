"""
Synthetic Data Generation Script for Credit Scoring Engine.
Generates 3,000 realistic user profiles with alternative financial & digital data features.
"""

import os
import numpy as np
import pandas as pd

def generate_synthetic_data(n_samples: int = 3000, seed: int = 42) -> pd.DataFrame:
    """
    Generates synthetic user profiles with alternative data metrics correlated to creditworthiness.
    
    Features:
    - mobile_recharge_frequency: Recharges per month (1 to 15)
    - mobile_recharge_regularity: Consistency of recharge intervals (0.0 to 1.0)
    - utility_payment_ontime_pct: Percentage of utility bills paid on time (0.0 to 100.0)
    - ecommerce_txn_frequency: E-commerce purchases per month (0 to 20)
    - ecommerce_avg_txn_value: Average e-commerce order value in INR (100 to 5000)
    - digital_footprint_tenure_months: Account age in months (1 to 60)
    
    Target:
    - credit_score: Realistic continuous score (0 to 100) with non-linear terms and noise.
    """
    np.random.seed(seed)
    
    # 1. Generate base features with realistic distributions
    digital_footprint_tenure_months = np.random.randint(1, 61, size=n_samples)
    
    # Utility payment on-time % (skewed towards higher values for realistic behavior)
    utility_payment_ontime_pct = np.clip(np.random.beta(a=5, b=2, size=n_samples) * 100, 0, 100)
    
    # Mobile recharge regularity correlated slightly with utility payment
    base_regularity = utility_payment_ontime_pct / 100.0
    mobile_recharge_regularity = np.clip(
        0.7 * base_regularity + 0.3 * np.random.uniform(0, 1, size=n_samples) + np.random.normal(0, 0.05, size=n_samples),
        0.0, 1.0
    )
    
    # Mobile recharge frequency (1 to 15 times a month)
    mobile_recharge_frequency = np.random.poisson(lam=5, size=n_samples) + 1
    mobile_recharge_frequency = np.clip(mobile_recharge_frequency, 1, 15)
    
    # E-commerce transaction frequency and average value
    ecommerce_txn_frequency = np.random.poisson(lam=4, size=n_samples)
    ecommerce_txn_frequency = np.clip(ecommerce_txn_frequency, 0, 20)
    
    # Average transaction value (log-normal distribution)
    ecommerce_avg_txn_value = np.random.lognormal(mean=6.5, sigma=0.6, size=n_samples)
    ecommerce_avg_txn_value = np.clip(ecommerce_avg_txn_value, 100, 5000)
    
    # 2. Synthesize continuous ground-truth credit score (0-100) using non-linear formula
    # Feature normalizations for score formula
    norm_utility = utility_payment_ontime_pct / 100.0  # 0 to 1
    norm_regularity = mobile_recharge_regularity       # 0 to 1
    norm_tenure = np.log1p(digital_footprint_tenure_months) / np.log1p(60) # 0 to 1 (log scale)
    norm_recharge_freq = np.clip(mobile_recharge_frequency / 15.0, 0, 1)   # 0 to 1
    norm_ecom_val = np.log1p(ecommerce_avg_txn_value) / np.log1p(5000)      # 0 to 1
    norm_ecom_freq = np.clip(ecommerce_txn_frequency / 20.0, 0, 1)          # 0 to 1
    
    # Interaction terms and weights
    interaction_recharge = norm_regularity * norm_recharge_freq
    
    raw_score = (
        0.35 * norm_utility +
        0.20 * norm_regularity +
        0.15 * norm_tenure +
        0.10 * interaction_recharge +
        0.10 * norm_ecom_val +
        0.10 * norm_ecom_freq
    ) * 100.0
    
    # Add non-linear sinusoidal factor and Gaussian noise (std = 4.5)
    non_linear_factor = 3.0 * np.sin(norm_utility * np.pi)
    gaussian_noise = np.random.normal(loc=0, scale=4.5, size=n_samples)
    
    final_credit_score = np.clip(raw_score + non_linear_factor + gaussian_noise, 0.0, 100.0)
    
    # 3. Create DataFrame
    df = pd.DataFrame({
        "mobile_recharge_frequency": mobile_recharge_frequency,
        "mobile_recharge_regularity": np.round(mobile_recharge_regularity, 3),
        "utility_payment_ontime_pct": np.round(utility_payment_ontime_pct, 1),
        "ecommerce_txn_frequency": ecommerce_txn_frequency,
        "ecommerce_avg_txn_value": np.round(ecommerce_avg_txn_value, 2),
        "digital_footprint_tenure_months": digital_footprint_tenure_months,
        "credit_score": np.round(final_credit_score, 1)
    })
    
    return df

if __name__ == "__main__":
    output_dir = os.path.dirname(os.path.abspath(__file__))
    output_path = os.path.join(output_dir, "synthetic_credit_data.csv")
    
    print("Generating 3,000 synthetic credit scoring profiles...")
    df = generate_synthetic_data(n_samples=3000, seed=42)
    df.to_csv(output_path, index=False)
    print(f"Data successfully generated and saved to: {output_path}")
    print(f"Dataset shape: {df.shape}")
    print("\nSample records:")
    print(df.head())
    print("\nCredit score statistics:")
    print(df["credit_score"].describe())
