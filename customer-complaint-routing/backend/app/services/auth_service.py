from sqlalchemy.orm import Session

from app.models.user import User


def login_user(
    email: str,
    password: str,
    db: Session
):
    return db.query(User).filter(
        User.email == email,
        User.password == password
    ).first()