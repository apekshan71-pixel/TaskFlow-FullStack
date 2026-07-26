import os
from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager

from database import close_db, init_db
from routes.auth import auth_bp
from routes.tasks import tasks_bp

app = Flask(__name__)
app.config["JWT_SECRET_KEY"] = "taskflow-secret-key"
app.config["JSON_SORT_KEYS"] = False

CORS(app, resources={r"/api/*": {"origins": "*"}})
JWTManager(app)

app.register_blueprint(auth_bp, url_prefix="/api/auth")
app.register_blueprint(tasks_bp, url_prefix="/api/tasks")

app.teardown_appcontext(close_db)

with app.app_context():
    init_db()


if __name__ == "__main__":
    import os

    port = int(os.environ.get("PORT", 5000))

    app.run(
        host="0.0.0.0",
        port=port,
        debug=False
    )