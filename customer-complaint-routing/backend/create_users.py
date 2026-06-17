from app.database.db import SessionLocal

from app.models.user import User


db = SessionLocal()

admin = User(
    name="Admin",
    email="admin@.com",
    password="password123",
    role="admin"
)

customer1 = User(
    name="John",
    email="john@gmail.com",
    password="123456",
    role="customer"
)

customer2 = User(
    name="Ava",
    email="ava@gmail.com",
    password="123456",
    role="customer"
)

customer3 = User(
    name="Smith",
    email="smith@gmail.com",
    password="123456",
    role="customer"
)

db.add(admin)
db.add(customer1)
db.add(customer2)
db.add(customer3)

db.commit()

print("Users created")