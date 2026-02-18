from sqlalchemy import Column, Integer, String, Text, ForeignKey, JSON
from sqlalchemy.orm import relationship
from .database import Base


class User(Base):
    __tablename__ = "users"
    id = Column(String, primary_key=True, index=True)

    progress = relationship("UserProgress", back_populates="user", uselist=False)
    portfolio = relationship("PortfolioItem", back_populates="user")


class UserProgress(Base):
    __tablename__ = "user_progress"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(String, ForeignKey("users.id"), unique=True)
    industry = Column(String, nullable=True)
    # Store completed items as a JSON object: { "industry_id": ["item_id_1", "item_id_2"] }
    completed_items = Column(JSON, default=dict)

    user = relationship("User", back_populates="progress")


class PortfolioItem(Base):
    __tablename__ = "portfolio_items"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(String, ForeignKey("users.id"))
    title = Column(String)
    description = Column(Text)
    date = Column(String)
    phase_id = Column(String)
    industry = Column(String)

    user = relationship("User", back_populates="portfolio")
