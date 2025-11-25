import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
import joblib
import os

# Load dataset
df = pd.read_csv("./dataset/drug_interactions.csv")

X = df.drop("Risk_Level", axis=1)
y = df["Risk_Level"]

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Train model
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# Create models folder
os.makedirs("models", exist_ok=True)

# Save model and metadata
joblib.dump(model, "models/rf_ddi_model.pkl")
joblib.dump({"features": list(X.columns)}, "models/metadata.pkl")

print("✅ Model trained and saved successfully!")
