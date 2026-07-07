from flask import Flask
from flask_cors import CORS
from routes.learning import learning_bp

app = Flask(__name__)
CORS(app)

# Register Blueprint
app.register_blueprint(learning_bp)


@app.route("/")
def home():
    return {
        "message": "UniBuddy Backend Running 🚀",
        "status": "success"
    }


if __name__ == "__main__":
    app.run(debug=True)