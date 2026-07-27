from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager

from database import close_db, init_db
from routes.auth import auth_bp
from routes.tasks import tasks_bp


def create_app():
    app = Flask(__name__)

    app.config["JWT_SECRET_KEY"] = "taskflow-secret-key"

    CORS(
        app,
        resources={
            r"/api/*": {
                "origins": "*"
            }
        },
        methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        allow_headers=["Content-Type", "Authorization"]
    )

    JWTManager(app)

    app.register_blueprint(auth_bp, url_prefix="/api/auth")
    app.register_blueprint(tasks_bp, url_prefix="/api/tasks")

    app.teardown_appcontext(close_db)

    with app.app_context():
        init_db()

    return app


app = create_app()