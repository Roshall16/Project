from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from ....services.user_service import user_service
from ....schemas.user import UserCreate, UserOut
from ...deps import get_db, get_current_user
from ....models.user import User

router = APIRouter()

@router.post("/register", response_model=UserOut, status_code=status.HTTP_201_CREATED)
def register(user_in: UserCreate, db: Session = Depends(get_db)):
    """
    Register a new user.
    """
    return user_service.register_user(db, user_in=user_in)

@router.get("/profile", response_model=UserOut)
def profile(current_user: User = Depends(get_current_user)):
    """
    Get current user profile.
    """
    return current_user
