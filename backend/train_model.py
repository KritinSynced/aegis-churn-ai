import os
import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, accuracy_score
import joblib

def generate_synthetic_data(n_samples=1500):
    np.random.seed(42)
    
    # Generate Customer IDs
    customer_ids = [f"CUST-{1000 + i}" for i in range(n_samples)]
    
    # Generate Features
    gender = np.random.choice(["Male", "Female"], n_samples)
    senior_citizen = np.random.choice([0, 1], n_samples, p=[0.85, 0.15])
    partner = np.random.choice(["Yes", "No"], n_samples)
    dependents = np.random.choice(["Yes", "No"], n_samples, p=[0.7, 0.3])
    
    # Tenure (1 to 72 months)
    tenure = np.random.randint(1, 73, n_samples)
    
    phone_service = np.random.choice(["Yes", "No"], n_samples, p=[0.9, 0.1])
    multiple_lines = []
    for p in phone_service:
        if p == "Yes":
            multiple_lines.append(np.random.choice(["Yes", "No"], p=[0.4, 0.6]))
        else:
            multiple_lines.append("No phone service")
            
    internet_service = np.random.choice(["DSL", "Fiber optic", "No"], n_samples, p=[0.3, 0.5, 0.2])
    
    online_security = []
    online_backup = []
    device_protection = []
    tech_support = []
    streaming_tv = []
    streaming_movies = []
    
    for i_serv in internet_service:
        if i_serv != "No":
            online_security.append(np.random.choice(["Yes", "No"], p=[0.4, 0.6]))
            online_backup.append(np.random.choice(["Yes", "No"], p=[0.45, 0.55]))
            device_protection.append(np.random.choice(["Yes", "No"], p=[0.4, 0.6]))
            tech_support.append(np.random.choice(["Yes", "No"], p=[0.35, 0.65]))
            streaming_tv.append(np.random.choice(["Yes", "No"], p=[0.5, 0.5]))
            streaming_movies.append(np.random.choice(["Yes", "No"], p=[0.5, 0.5]))
        else:
            online_security.append("No internet service")
            online_backup.append("No internet service")
            device_protection.append("No internet service")
            tech_support.append("No internet service")
            streaming_tv.append("No internet service")
            streaming_movies.append("No internet service")
            
    contract = np.random.choice(["Month-to-month", "One year", "Two year"], n_samples, p=[0.55, 0.20, 0.25])
    paperless_billing = np.random.choice(["Yes", "No"], n_samples, p=[0.6, 0.4])
    payment_method = np.random.choice([
        "Electronic check", "Mailed check", "Bank transfer (automatic)", "Credit card (automatic)"
    ], n_samples, p=[0.4, 0.2, 0.2, 0.2])
    
    # Support Tickets Raised (last 30 days) - highly correlated with churn!
    # Month-to-month contracts and Fiber Optic users tend to raise more support tickets
    support_tickets = []
    for c, i_serv in zip(contract, internet_service):
        base_lambda = 0.5
        if c == "Month-to-month":
            base_lambda += 1.2
        if i_serv == "Fiber optic":
            base_lambda += 0.8
        tickets = np.random.poisson(base_lambda)
        support_tickets.append(min(tickets, 9)) # Cap at 9 tickets
        
    support_tickets = np.array(support_tickets)
    
    # Usage Frequency - high usage reduces churn!
    usage_frequency = np.random.choice(["Daily", "Weekly", "Monthly", "Rarely"], n_samples, p=[0.4, 0.35, 0.15, 0.1])
    
    # Monthly Charges based on services
    monthly_charges = []
    for i_serv, p_serv, t_sup in zip(internet_service, phone_service, tech_support):
        charge = 20.0 # Base cost
        if p_serv == "Yes":
            charge += 15.0
        if i_serv == "DSL":
            charge += 30.0
        elif i_serv == "Fiber optic":
            charge += 50.0
            
        if t_sup == "Yes":
            charge += 10.0
            
        # Add random noise
        charge += np.random.normal(0, 5)
        monthly_charges.append(round(max(charge, 18.0), 2))
        
    monthly_charges = np.array(monthly_charges)
    total_charges = np.round(monthly_charges * tenure * np.random.uniform(0.95, 1.05, n_samples), 2)
    
    # Mathematically determine logical churn label
    # We construct log-odds logic to make predictions realistic and sensible
    log_odds = (
        -1.8  # baseline constant
        - 0.045 * tenure                  # longer tenure reduces churn
        + 1.35 * (contract == "Month-to-month") # Month-to-month is highly risky
        - 0.85 * (contract == "Two year")      # Two-year is highly stable
        - 0.30 * (contract == "One year")
        + 0.55 * support_tickets           # tickets dramatically increase churn risk
        + 0.90 * (usage_frequency == "Rarely") # disengaged usage increases churn
        - 0.60 * (usage_frequency == "Daily")  # active usage decreases churn
        + 0.40 * (internet_service == "Fiber optic") # fiber is fast but has higher churn (correlation)
        - 0.70 * (tech_support == "Yes")       # Tech support keeps customers
        + 0.008 * (monthly_charges - 60)   # Higher cost slightly increases churn sensitivity
    )
    
    # Churn probability using logistic function
    churn_prob = 1.0 / (1.0 + np.exp(-log_odds))
    
    # Generate labels (1 = Churned, 0 = Active)
    churn = np.random.binomial(1, churn_prob)
    
    # Create DataFrame
    df = pd.DataFrame({
        "CustomerID": customer_ids,
        "Gender": gender,
        "SeniorCitizen": senior_citizen,
        "Partner": partner,
        "Dependents": dependents,
        "Tenure": tenure,
        "PhoneService": phone_service,
        "MultipleLines": multiple_lines,
        "InternetService": internet_service,
        "OnlineSecurity": online_security,
        "OnlineBackup": online_backup,
        "DeviceProtection": device_protection,
        "TechSupport": tech_support,
        "StreamingTV": streaming_tv,
        "StreamingMovies": streaming_movies,
        "Contract": contract,
        "PaperlessBilling": paperless_billing,
        "PaymentMethod": payment_method,
        "MonthlyCharges": monthly_charges,
        "TotalCharges": total_charges,
        "SupportTickets": support_tickets,
        "UsageFrequency": usage_frequency,
        "Churn": churn
    })
    
    return df

def train_model():
    print("Generating synthetic telco customer churn dataset...")
    df = generate_synthetic_data(1800)
    
    # Define features and label
    X = df.drop(columns=["CustomerID", "Churn"])
    y = df["Churn"]
    
    # Identify numerical and categorical features
    numerical_cols = ["Tenure", "MonthlyCharges", "TotalCharges", "SupportTickets"]
    categorical_cols = [
        "Gender", "SeniorCitizen", "Partner", "Dependents", "PhoneService", "MultipleLines",
        "InternetService", "OnlineSecurity", "OnlineBackup", "DeviceProtection", "TechSupport",
        "StreamingTV", "StreamingMovies", "Contract", "PaperlessBilling", "PaymentMethod", "UsageFrequency"
    ]
    
    # Preprocessing pipelines
    numeric_transformer = Pipeline(steps=[
        ("scaler", StandardScaler())
    ])
    
    categorical_transformer = Pipeline(steps=[
        ("onehot", OneHotEncoder(handle_unknown="ignore", sparse_output=False))
    ])
    
    preprocessor = ColumnTransformer(
        transformers=[
            ("num", numeric_transformer, numerical_cols),
            ("cat", categorical_transformer, categorical_cols)
        ]
    )
    
    # Complete Pipeline with a Random Forest model
    pipeline = Pipeline(steps=[
        ("preprocessor", preprocessor),
        ("classifier", RandomForestClassifier(n_estimators=100, max_depth=10, random_state=42))
    ])
    
    # Train-test split
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    print("Training Random Forest Classifier...")
    pipeline.fit(X_train, y_train)
    
    # Evaluate model
    y_pred = pipeline.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)
    print(f"Model trained successfully. Accuracy: {accuracy:.4f}")
    print("\nClassification Report:\n", classification_report(y_test, y_pred))
    
    # Extract Feature Importances
    classifier = pipeline.named_steps["classifier"]
    preprocessor_transformer = pipeline.named_steps["preprocessor"]
    
    # Get feature names after one-hot encoding
    cat_encoder = preprocessor_transformer.named_transformers_["cat"].named_steps["onehot"]
    encoded_cat_cols = list(cat_encoder.get_feature_names_out(categorical_cols))
    all_feature_names = numerical_cols + encoded_cat_cols
    
    importances = classifier.feature_importances_
    
    # Aggregate one-hot encoded categorical importances back to their base category names
    feature_importance_map = {}
    
    # First assign numerical ones
    for num_col in numerical_cols:
        idx = all_feature_names.index(num_col)
        feature_importance_map[num_col] = float(importances[idx])
        
    # Process categorical ones
    for idx, feature_name in enumerate(all_feature_names):
        if feature_name in numerical_cols:
            continue
        # Find which base categorical column this encoded feature belongs to
        for base_cat in categorical_cols:
            if feature_name.startswith(base_cat):
                feature_importance_map[base_cat] = feature_importance_map.get(base_cat, 0.0) + float(importances[idx])
                break
                
    # Sort and structure importances
    sorted_importances = sorted(feature_importance_map.items(), key=lambda x: x[1], reverse=True)
    feature_importances_dict = {k: v for k, v in sorted_importances}
    
    # Create directory if it doesn't exist
    os.makedirs("model", exist_ok=True)
    
    # Save model artifact
    model_data = {
        "pipeline": pipeline,
        "feature_cols": list(X.columns),
        "numerical_cols": numerical_cols,
        "categorical_cols": categorical_cols,
        "feature_importances": feature_importances_dict,
        "accuracy": float(accuracy),
        "baseline_churn_rate": float(y.mean()),
        "total_records": len(df)
    }
    
    joblib.dump(model_data, "model/churn_model.joblib")
    print("Saved trained model data to 'model/churn_model.joblib'")

if __name__ == "__main__":
    train_model()
