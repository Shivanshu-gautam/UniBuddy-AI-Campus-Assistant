from flask import Flask
from flask_cors import CORS

from routes.learning import learning_bp
from routes.study_planner import study_bp

app = Flask(__name__)
CORS(app)

# Register Blueprints
app.register_blueprint(learning_bp)
app.register_blueprint(study_bp)

@app.route("/")
def home():
    return {
        "message": "UniBuddy Backend Running 🚀",
        "status": "success"
    }

if __name__ == "__main__":
    app.run(debug=True)