from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from app.database.db import get_db

from app.schemas.auth_schema import LoginRequest

from app.services.auth_service import login_user


router = APIRouter(
    tags=["Authentication"]
)


@router.post("/login")
def login(

    request: LoginRequest,
    db: Session = Depends(get_db)
):
    print("=" * 50)
    print("LOGIN API HIT")
    print("EMAIL:", request.email)
    print("=" * 50)
    user = login_user(
        request.email,
        request.password,
        db
    )

    if not user:
        raise HTTPException(
            status_code=401,
            detail="Invalid credentials"
        )

    return {
        "id": user.id,
        "name": user.name,
        "email": user.email,
        "role": user.role
    }