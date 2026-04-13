from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from ..crud import user as crud_user
from ..schemas.user import UserCreate, UserLogin
from ..core.security import verify_password, create_access_token

class UserService:
    @staticmethod
    def register_user(db: Session, user_in: UserCreate):
        if crud_user.get_user_by_email(db, email=user_in.email):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already exists",
            )
        if crud_user.get_user_by_username(db, username=user_in.username):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Username already exists",
            )
        return crud_user.create_user(db, user_in=user_in)

    @staticmethod
    def authenticate_user(db: Session, credentials: UserLogin):
        user = crud_user.get_user_by_email(db, email=credentials.email)
        if not user or not verify_password(credentials.password, user.password):
            return None
        return user

    @staticmethod
    def login_for_access_token(db: Session, credentials: UserLogin):
        user = UserService.authenticate_user(db, credentials)
        if not user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid credentials",
                headers={"WWW-Authenticate": "Bearer"},
            )
        access_token = create_access_token(data={"sub": user.email})
        return {"access_token": access_token, "token_type": "bearer"}

user_service = UserService()
