from flask import Blueprint, request, jsonify
from services.study_planner_service import generate_study_plan
import traceback

study_bp = Blueprint("study_planner", __name__)

@study_bp.route("/study-plan", methods=["POST"])
def study_plan():
    try:
        data = request.get_json()

        print("Received Data:", data)

        result = generate_study_plan(data)

        return jsonify({
            "success": True,
            "study_plan": result
        })

    except Exception as e:
        traceback.print_exc()

        return jsonify({
            "success": False,
            "error": str(e)
        }), 500