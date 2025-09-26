# server/app.py
from flask import Flask, jsonify, request
from flask_cors import CORS
from dotenv import load_dotenv
import os

# local imports (files live in this same server/ folder)
from extensions import engine, SessionLocal, Base
from models.workout import Workout
Base.metadata.create_all(bind=engine)

# load server/.env
load_dotenv()

def create_app():
    app = Flask(__name__)

    # Allow your React dev server to call this API
    CORS(app, resources={r"/api/*": {"origins": os.getenv("CORS_ORIGINS", "*")}})

    # Create tables on startup (SQLite file will appear in server/)
    Base.metadata.create_all(bind=engine)

    # ---- Routes ----

    @app.get("/api/health")
    def health():
        return jsonify({"status": "ok"})

    @app.get("/api/workouts")
    def get_workouts():
        db = SessionLocal()
        try:
            items = db.query(Workout).order_by(Workout.id.desc()).all()
            return jsonify({"items": [w.to_dict() for w in items]})
        finally:
            db.close()

    @app.post("/api/workouts")
    def create_workout():
        data = request.get_json(silent=True) or {}

        # basic validation
        required = ("date", "distance_m", "duration_s")
        missing = [k for k in required if k not in data]
        if missing:
            return jsonify({"error": f"Missing fields: {', '.join(missing)}"}), 400

        try:
            distance_m = int(data["distance_m"])
            duration_s = int(data["duration_s"])
        except (TypeError, ValueError):
            return jsonify({"error": "distance_m and duration_s must be numbers"}), 400

        if distance_m <= 0 or duration_s <= 0:
            return jsonify({"error": "distance_m and duration_s must be > 0"}), 400

        db = SessionLocal()
        try:
            w = Workout(
                date=data["date"],
                distance_m=distance_m,
                duration_s=duration_s,
                notes=data.get("notes"),
            )
            db.add(w)
            db.commit()
            db.refresh(w)
            return jsonify(w.to_dict()), 201
        except Exception as e:
            db.rollback()
            # Uncomment to see full traceback while debugging:
            # import traceback; traceback.print_exc()
            return jsonify({"error": str(e)}), 500
        finally:
            db.close()

    return app


app = create_app()

if __name__ == "__main__":
    # Runs on http://localhost:5000
    app.run(host="0.0.0.0", port=5000, debug=True)
