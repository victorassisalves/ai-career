from pydantic import BaseModel
from typing import List, Dict, Optional


class PortfolioBase(BaseModel):
    title: str
    description: str
    date: str
    phase_id: str
    industry: str


class PortfolioCreate(PortfolioBase):
    pass


class Portfolio(PortfolioBase):
    id: int
    user_id: str

    class Config:
        from_attributes = True


class ProgressBase(BaseModel):
    industry: Optional[str] = None
    completed_items: Dict[str, List[str]] = {}


class ProgressCreate(ProgressBase):
    pass


class Progress(ProgressBase):
    id: int
    user_id: str

    class Config:
        from_attributes = True


class UserBase(BaseModel):
    id: str


class UserCreate(UserBase):
    pass


class User(UserBase):
    progress: Optional[Progress] = None
    portfolio: List[Portfolio] = []

    class Config:
        from_attributes = True
