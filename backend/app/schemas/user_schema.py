from pydantic import BaseModel, EmailStr


class UserCreate(BaseModel):
    username: str
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: int
    username: str
    email: EmailStr

    class Config:
        from_attributes = True


# ---------------- LOGIN ----------------

class UserLogin(BaseModel):
    email: EmailStr
    password: str


# ---------------- TOKEN ----------------

class Token(BaseModel):
    access_token: str
    token_type: str