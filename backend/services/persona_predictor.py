# backend/services/persona_predictor.py

import joblib
from utils.persona_mapping import persona_types

# Load trained ML model
kmeans = joblib.load("models/kmeans_model.pkl")
scaler = joblib.load("models/scaler.pkl")


def predict_persona(student_features):
    """
    Predict learner persona using trained KMeans model.
    """

    scaled_features = scaler.transform([student_features])
    cluster = kmeans.predict(scaled_features)[0]

    return persona_types.get(cluster, "Unknown Learner")