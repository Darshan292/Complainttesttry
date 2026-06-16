from app.database.db import SessionLocal

from app.models.user import User


db = SessionLocal()

admin = User(
    name="Admin",
    email="admin@company.com",
    password="password123",
    role="admin"
)

customer = User(
    name="John",
    email="user@company.com",
    password="password123",
    role="customer"
)

db.add(admin)
db.add(customer)

db.commit()

print("Users created")