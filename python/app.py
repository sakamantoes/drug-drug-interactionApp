from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import joblib
import os

app = Flask(__name__)
CORS(app)

MODEL_PATH = os.path.join("models", "rf_ddi_model.pkl")
META_PATH = os.path.join("models", "metadata.pkl")

model = joblib.load(MODEL_PATH)
metadata = joblib.load(META_PATH)

@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json()

    try:
        features = np.array([[ 
            data["DrugA_Potency"],
            data["DrugB_Potency"],
            data["DrugA_Toxicity"],
            data["DrugB_Toxicity"],
            data["Combined_Enzyme_Effect"],
            data["Shared_Target"]
        ]])
    except KeyError as e:
        return jsonify({"error": f"Missing field {e}"}), 400

    prediction = model.predict(features)[0]

    message = "⚠️ Harmful Interaction Detected!" if prediction == 1 else "✅ Safe Combination."

    return jsonify({
        "interaction": int(prediction),
        "message": message
    })

if __name__ == "__main__":
    app.run(port=5000, debug=True)
