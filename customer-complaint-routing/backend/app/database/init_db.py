from app.database.db import engine, Base

# Import models so SQLAlchemy registers them
from app.models.complaint import Complaint
from app.models.user import User


def create_tables():
    Base.metadata.create_all(bind=engine)