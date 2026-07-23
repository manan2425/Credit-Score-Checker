"""
Streamlit Dashboard for Transparent Credit Scoring & AI-Driven Micro-Investment Advisor.
"""

import os
import sys
import pandas as pd
import numpy as np
import streamlit as st
import plotly.graph_objects as go

# Add parent dir to path
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from model.scorer import CreditScorer
from api.utils import (
    RISK_QUESTIONNAIRE, 
    calculate_risk_bucket, 
    generate_investment_plan
)

# Page Configuration
st.set_page_config(
    page_title="Transparent FinTech Advisor",
    page_icon="💳",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Custom Styling (Dark Glassmorphism Theme)
st.markdown("""
<style>
    .main {
        background-color: #0f172a;
        color: #f8fafc;
    }
    .stApp {
        background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
    }
    .disclaimer-banner {
        background: linear-gradient(90deg, #991b1b 0%, #7f1d1d 100%);
        color: #fef2f2;
        padding: 14px 20px;
        border-radius: 10px;
        font-weight: 600;
        font-size: 0.95rem;
        text-align: center;
        margin: 15px 0 25px 0;
        box-shadow: 0 4px 12px rgba(153, 27, 27, 0.3);
        border: 1px solid #f87171;
    }
    .card {
        background: rgba(30, 41, 59, 0.7);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 12px;
        padding: 20px;
        margin-bottom: 20px;
        backdrop-filter: blur(10px);
    }
    .metric-value {
        font-size: 2.8rem;
        font-weight: 800;
        background: linear-gradient(90deg, #38bdf8 0%, #818cf8 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
    }
    .badge-low {
        background-color: #065f46;
        color: #34d399;
        padding: 6px 14px;
        border-radius: 20px;
        font-weight: 700;
        font-size: 0.85rem;
        display: inline-block;
    }
    .badge-medium {
        background-color: #854d0e;
        color: #facc15;
        padding: 6px 14px;
        border-radius: 20px;
        font-weight: 700;
        font-size: 0.85rem;
        display: inline-block;
    }
    .badge-high {
        background-color: #991b1b;
        color: #fca5a5;
        padding: 6px 14px;
        border-radius: 20px;
        font-weight: 700;
        font-size: 0.85rem;
        display: inline-block;
    }
    .explanation-box {
        background: #1e293b;
        border-left: 4px solid #38bdf8;
        padding: 12px 16px;
        margin: 8px 0;
        border-radius: 0 8px 8px 0;
    }
    .improvement-box {
        background: rgba(16, 185, 129, 0.1);
        border: 1px solid #10b981;
        padding: 16px;
        border-radius: 10px;
        color: #6ee7b7;
        margin-top: 15px;
    }
</style>
""", unsafe_allow_html=True)

# Helper function to load scorer
@st.cache_resource
def load_credit_scorer():
    try:
        return CreditScorer()
    except Exception as e:
        st.error(f"Error loading Credit Scorer model: {e}")
        return None

# Load synthetic sample dataset
@st.cache_data
def load_sample_dataset():
    data_path = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "data", "synthetic_credit_data.csv")
    if os.path.exists(data_path):
        return pd.read_csv(data_path)
    return None

scorer = load_credit_scorer()
df_samples = load_sample_dataset()

# Header
st.title("💳 Transparent Credit Scoring & Micro-Investment Advisor")
st.markdown("### Powered by Alternative Financial Data & Explainable AI (SHAP)")

# App Navigation Tabs
tab1, tab2, tab3 = st.tabs([
    "📊 Part 1: Credit Scoring Engine",
    "📈 Part 2: Micro-Investment Advisor",
    "📋 Part 3: Sample User Profiles (10 Profiles)"
])

# ==============================================================================
# TAB 1: CREDIT SCORING ENGINE
# ==============================================================================
with tab1:
    st.header("Part 1: Alternative Data Credit Scorer")
    st.markdown("Predict credit score using alternative non-traditional digital footprint metrics.")
    
    col_input, col_result = st.columns([1, 1.2])
    
    with col_input:
        st.subheader("User Input Features")
        
        utility_pct = st.slider(
            "Utility Payment On-Time (%)",
            min_value=0.0, max_value=100.0, value=85.0, step=1.0,
            help="Percentage of electricity, water, or gas bills paid on time."
        )
        
        recharge_reg = st.slider(
            "Mobile Recharge Regularity Score (0-1)",
            min_value=0.0, max_value=1.0, value=0.75, step=0.05,
            help="1.0 indicates perfect recharge interval consistency."
        )
        
        recharge_freq = st.slider(
            "Mobile Recharge Frequency (per month)",
            min_value=1, max_value=15, value=6, step=1
        )
        
        ecom_freq = st.slider(
            "E-commerce Txn Frequency (per month)",
            min_value=0, max_value=20, value=5, step=1
        )
        
        ecom_avg_val = st.number_input(
            "E-commerce Avg Txn Value (₹)",
            min_value=100.0, max_value=5000.0, value=1250.0, step=100.0
        )
        
        tenure_months = st.slider(
            "Digital Footprint Tenure (Months)",
            min_value=1, max_value=60, value=24, step=1
        )
        
        user_features = {
            "mobile_recharge_frequency": recharge_freq,
            "mobile_recharge_regularity": recharge_reg,
            "utility_payment_ontime_pct": utility_pct,
            "ecommerce_txn_frequency": ecom_freq,
            "ecommerce_avg_txn_value": ecom_avg_val,
            "digital_footprint_tenure_months": tenure_months
        }

    with col_result:
        st.subheader("Credit Prediction & SHAP Analysis")
        
        if scorer:
            res = scorer.predict_score(user_features)
            score = res["credit_score"]
            risk_bucket = res["risk_bucket"]
            
            # Badge rendering
            badge_class = f"badge-{risk_bucket.lower()}"
            risk_text = "Low Risk (High Score)" if risk_bucket == "Low" else ("Medium Risk" if risk_bucket == "Medium" else "High Risk (Low Score)")
            
            st.markdown(f"""
            <div class="card">
                <div style="font-size:1.1rem; color:#94a3b8; font-weight:600;">Predicted Credit Score</div>
                <div class="metric-value">{score} <span style="font-size:1.2rem; color:#94a3b8;">/ 100</span></div>
                <div style="margin-top:10px;">
                    <span class="{badge_class}">Credit Risk: {risk_bucket} ({risk_text})</span>
                </div>
            </div>
            """, unsafe_allow_html=True)
            
            # SHAP Top 3 Explanations
            st.markdown("#### 🔍 Top 3 Feature Contributions (SHAP)")
            explanations = scorer.get_top_3_explanations(user_features)
            for exp in explanations:
                st.markdown(f'<div class="explanation-box">💡 {exp}</div>', unsafe_allow_html=True)
                
            # Actionable Improvement Pathway
            st.markdown("#### 🎯 Actionable Improvement Pathway")
            improvement = scorer.generate_improvement_pathway(user_features)
            st.markdown(f'<div class="improvement-box">🚀 <b>Personalized Tip:</b> {improvement}</div>', unsafe_allow_html=True)
            
        else:
            st.warning("Model scorer unavailable.")


# ==============================================================================
# TAB 2: MICRO-INVESTMENT ADVISOR
# ==============================================================================
with tab2:
    # Disclaimer Banner
    st.markdown(
        '<div class="disclaimer-banner">⚠️ DISCLAIMER: For educational purposes only. Not regulated financial advice.</div>',
        unsafe_allow_html=True
    )
    
    st.header("Part 2: Risk Profiling & AI Micro-Investment Advisor")
    st.markdown("Evaluate investment risk appetite through a 6-question assessment and view customized SIP projections.")
    
    col_quiz, col_plan = st.columns([1.1, 1])
    
    with col_quiz:
        st.subheader("📝 6-Question Risk Profiling Assessment")
        
        q_scores = []
        for i, q in enumerate(RISK_QUESTIONNAIRE):
            labels = [opt["label"] for opt in q["options"]]
            selected = st.radio(
                f"**Q{i+1}: {q['question']}**",
                options=labels,
                key=f"quiz_q_{i}"
            )
            # Find matching score
            score = next(opt["score"] for opt in q["options"] if opt["label"] == selected)
            q_scores.append(score)
            
        risk_profile_res = calculate_risk_bucket(q_scores)
        
    with col_plan:
        st.subheader("🎯 Risk Profile & Asset Allocation")
        
        user_risk_bucket = risk_profile_res["risk_bucket"]
        total_score = risk_profile_res["total_score"]
        
        badge_class = f"badge-{user_risk_bucket.lower()}"
        st.markdown(f"""
        <div class="card">
            <div style="font-size:1.0rem; color:#94a3b8;">Risk Score: <b>{total_score} / 24</b></div>
            <div style="margin: 10px 0;">
                <span class="{badge_class}">Appetite: {user_risk_bucket} Risk</span>
            </div>
            <div style="font-size:0.95rem; color:#cbd5e1;">{risk_profile_res['description']}</div>
        </div>
        """, unsafe_allow_html=True)
        
        # Monthly investment amount input
        st.markdown("#### 💰 Monthly Micro-Investment Amount")
        monthly_inv = st.slider(
            "Select Monthly Investment (₹)",
            min_value=500, max_value=5000, value=2000, step=250
        )
        
        inv_plan = generate_investment_plan(user_risk_bucket, monthly_inv)
        alloc = inv_plan["allocation"]
        
        st.markdown("#### 📊 Recommended Asset Allocation")
        st.write(f"- 🏦 **Debt Funds / RDs**: `{alloc['debt_funds_rds']}%`")
        st.write(f"- ⚖️ **Hybrid Funds**: `{alloc['hybrid_funds']}%`")
        st.write(f"- 📈 **Equity Funds**: `{alloc['equity_funds']}%`")
        
        # Pie chart of allocation
        fig_pie = go.Figure(data=[go.Pie(
            labels=['Debt / RDs', 'Hybrid Funds', 'Equity Funds'],
            values=[alloc['debt_funds_rds'], alloc['hybrid_funds'], alloc['equity_funds']],
            hole=.4,
            marker_colors=['#38bdf8', '#818cf8', '#f43f5e']
        )])
        fig_pie.update_layout(
            margin=dict(t=20, b=20, l=20, r=20),
            height=220,
            paper_bgcolor='rgba(0,0,0,0)',
            plot_bgcolor='rgba(0,0,0,0)',
            font=dict(color='#f8fafc')
        )
        st.plotly_chart(fig_pie, use_container_width=True)

    st.markdown("---")
    st.subheader("📈 1-to-5 Year Growth Projection Scenarios")
    
    proj_df = pd.DataFrame(inv_plan["projections"])
    
    # Plotly line chart
    fig_line = go.Figure()
    fig_line.add_trace(go.Scatter(
        x=proj_df["year"], y=proj_df["total_invested"],
        mode='lines+markers', name='Total Invested Capital',
        line=dict(color='#94a3b8', width=3, dash='dash')
    ))
    fig_line.add_trace(go.Scatter(
        x=proj_df["year"], y=proj_df["conservative"],
        mode='lines+markers', name='Conservative Scenario (6% p.a.)',
        line=dict(color='#38bdf8', width=3)
    ))
    fig_line.add_trace(go.Scatter(
        x=proj_df["year"], y=proj_df["moderate"],
        mode='lines+markers', name='Moderate Scenario (10% p.a.)',
        line=dict(color='#10b981', width=3)
    ))
    fig_line.add_trace(go.Scatter(
        x=proj_df["year"], y=proj_df["aggressive"],
        mode='lines+markers', name='Aggressive Scenario (14% p.a.)',
        line=dict(color='#f43f5e', width=3)
    ))
    
    fig_line.update_layout(
        title=f"SIP Projection for ₹{monthly_inv:,.0f} / month over 5 Years",
        xaxis_title="Investment Horizon (Years)",
        yaxis_title="Portfolio Value (₹)",
        hovermode="x unified",
        paper_bgcolor='rgba(0,0,0,0)',
        plot_bgcolor='rgba(15,23,42,0.6)',
        font=dict(color='#f8fafc'),
        height=400
    )
    
    st.plotly_chart(fig_line, use_container_width=True)
    
    # Table representation of growth projection
    st.dataframe(
        proj_df.rename(columns={
            "year": "Year",
            "total_invested": "Invested Amount (₹)",
            "conservative": "Conservative (6%) ₹",
            "moderate": "Moderate (10%) ₹",
            "aggressive": "Aggressive (14%) ₹"
        }),
        use_container_width=True
    )


# ==============================================================================
# TAB 3: 10 SAMPLE USER PROFILES
# ==============================================================================
with tab3:
    st.header("Part 3: Representative Sample Profiles Across Risk Buckets")
    st.markdown("Displaying 10 sample user profiles spanning Low, Medium, and High risk buckets with predicted scores and SHAP driver explanations.")
    
    if df_samples is not None and scorer is not None:
        # Select 10 diverse sample profiles
        low_samples = df_samples[df_samples["credit_score"] >= 70].head(4)
        med_samples = df_samples[(df_samples["credit_score"] >= 50) & (df_samples["credit_score"] < 70)].head(3)
        high_samples = df_samples[df_samples["credit_score"] < 50].head(3)
        
        sample_subset = pd.concat([low_samples, med_samples, high_samples]).reset_index(drop=True)
        
        display_data = []
        for idx, row in sample_subset.iterrows():
            feats = {
                "mobile_recharge_frequency": row["mobile_recharge_frequency"],
                "mobile_recharge_regularity": row["mobile_recharge_regularity"],
                "utility_payment_ontime_pct": row["utility_payment_ontime_pct"],
                "ecommerce_txn_frequency": row["ecommerce_txn_frequency"],
                "ecommerce_avg_txn_value": row["ecommerce_avg_txn_value"],
                "digital_footprint_tenure_months": row["digital_footprint_tenure_months"]
            }
            
            score_res = scorer.predict_score(feats)
            exps = scorer.get_top_3_explanations(feats)
            pathway = scorer.generate_improvement_pathway(feats)
            
            display_data.append({
                "User ID": f"USER-{1000+idx}",
                "Credit Score": score_res["credit_score"],
                "Risk Bucket": score_res["risk_bucket"],
                "Utility On-Time %": f"{row['utility_payment_ontime_pct']}%",
                "Recharge Reg.": row["mobile_recharge_regularity"],
                "Tenure (Mos)": row["digital_footprint_tenure_months"],
                "Top SHAP Explanations": " | ".join(exps[:2]),
                "Improvement Pathway": pathway
            })
            
        st.dataframe(pd.DataFrame(display_data), use_container_width=True)
    else:
        st.warning("Sample dataset or model not available.")

# Footer
st.markdown("---")
st.markdown(
    "<div style='text-align: center; color: #64748b;'>Built for Hackathon: <b>Transparent Credit Scoring & AI-Driven Micro-Investment Advisor</b></div>",
    unsafe_allow_html=True
)
