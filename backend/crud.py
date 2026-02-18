from sqlalchemy.orm import Session
from . import models, schemas
from sqlalchemy.dialects.sqlite import insert


def get_user(db: Session, user_id: str):
    return db.query(models.User).filter(models.User.id == user_id).first()


def create_user(db: Session, user: schemas.UserCreate):
    db_user = models.User(id=user.id)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user


def get_progress(db: Session, user_id: str):
    return (
        db.query(models.UserProgress)
        .filter(models.UserProgress.user_id == user_id)
        .first()
    )


def update_progress(db: Session, user_id: str, industry: str, completed_items: dict):
    # Upsert logic for Progress
    progress = (
        db.query(models.UserProgress)
        .filter(models.UserProgress.user_id == user_id)
        .first()
    )
    if not progress:
        progress = models.UserProgress(
            user_id=user_id, industry=industry, completed_items=completed_items
        )
        db.add(progress)
    else:
        progress.industry = industry
        progress.completed_items = completed_items
    db.commit()
    db.refresh(progress)
    return progress


def create_portfolio_item(db: Session, user_id: str, item: schemas.PortfolioCreate):
    db_item = models.PortfolioItem(
        user_id=user_id,
        title=item.title,
        description=item.description,
        date=item.date,
        phase_id=item.phase_id,
        industry=item.industry,
    )
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item


def delete_portfolio_item(db: Session, user_id: str, item_id: int):
    item = (
        db.query(models.PortfolioItem)
        .filter(
            models.PortfolioItem.id == item_id, models.PortfolioItem.user_id == user_id
        )
        .first()
    )
    if item:
        db.delete(item)
        db.commit()
        return True
    return False
