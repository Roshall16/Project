from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ....services.user_service import user_service
from ....schemas.user import UserLogin, Token
from ...deps import get_db

router = APIRouter()

@router.post("/login", response_model=Token)
def login(credentials: UserLogin, db: Session = Depends(get_db)):
    """
    Login endpoint to obtain access token.
    """
    return user_service.login_for_access_token(db, credentials)
