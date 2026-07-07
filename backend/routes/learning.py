from flask import Blueprint, jsonify
import pandas as pd

from services.persona_predictor import predict_persona
from services.pathway_generator import pathway_gen

# Blueprint
learning_bp = Blueprint("learning", __name__)


@learning_bp.route("/generate", methods=["GET"])
def generate_learning_path():

    # Load dataset
    df = pd.read_csv("data/student_performance.csv")

    # Select first student
    student = df.iloc[0]

    # Features used for prediction
    student_features = [
        student["StudyHours"],
        student["Attendance"],
        student["Resources"],
        student["Extracurricular"],
        student["Motivation"],
        student["LearningStyle"],
        student["OnlineCourses"],
        student["Discussions"],
        student["AssignmentCompletion"],
        student["EduTech"],
        student["StressLevel"]
    ]

    # Predict Persona
    persona = predict_persona(student_features)

    # Convert to dictionary
    student_dict = student.to_dict()
    student_dict["Persona"] = persona

    # Generate AI Learning Pathway
    pathway = pathway_gen(student_dict)

    # Return JSON Response
    return jsonify({
        "status": "success",
        "persona": persona,
        "pathway": pathway
    })