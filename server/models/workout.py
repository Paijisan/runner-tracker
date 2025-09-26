# server/models/workout.py
from sqlalchemy import Column, Integer, String, Text, DateTime
import datetime

from extensions import Base  # local import (no "server." prefix)

class Workout(Base):
    __tablename__ = "workouts"

    id = Column(Integer, primary_key=True, autoincrement=True)
    # keep these names EXACTLY as your API uses them
    date = Column(String, nullable=False)           # "YYYY-MM-DD" for now (simple)
    distance_m = Column(Integer, nullable=False)    # meters
    duration_s = Column(Integer, nullable=False)    # seconds
    notes = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    def to_dict(self):
        """Return a JSON-serializable dict with a derived pace field."""
        pace = None
        if self.distance_m and self.distance_m > 0:
            # seconds per km
            pace = self.duration_s / (self.distance_m / 1000.0)

        return {
            "id": self.id,
            "date": self.date,
            "distance_m": self.distance_m,
            "duration_s": self.duration_s,
            "notes": self.notes,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "pace_sec_per_km": pace,
        }

    def __repr__(self):
        return f"<Workout id={self.id} date={self.date} dist_m={self.distance_m} dur_s={self.duration_s}>"
