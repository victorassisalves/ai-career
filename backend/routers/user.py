from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from .. import crud, schemas
from ..database import get_db

router = APIRouter(prefix="/user", tags=["user"])


@router.get("/{user_id}", response_model=schemas.User)
def read_user(user_id: str, db: Session = Depends(get_db)):
    db_user = crud.get_user(db, user_id=user_id)
    if not db_user:
        return crud.create_user(db, schemas.UserCreate(id=user_id))
    return db_user


@router.post("/{user_id}/progress", response_model=schemas.Progress)
def update_progress(
    user_id: str, progress: schemas.ProgressCreate, db: Session = Depends(get_db)
):
    return crud.update_progress(
        db,
        user_id=user_id,
        industry=progress.industry,
        completed_items=progress.completed_items,
    )


@router.post("/{user_id}/portfolio", response_model=schemas.Portfolio)
def create_portfolio_item(
    user_id: str, item: schemas.PortfolioCreate, db: Session = Depends(get_db)
):
    return crud.create_portfolio_item(db, user_id=user_id, item=item)


@router.delete("/{user_id}/portfolio/{item_id}")
def delete_portfolio_item(user_id: str, item_id: int, db: Session = Depends(get_db)):
    success = crud.delete_portfolio_item(db, user_id=user_id, item_id=item_id)
    if not success:
        raise HTTPException(status_code=404, detail="Item not found")
    return {"status": "success"}
