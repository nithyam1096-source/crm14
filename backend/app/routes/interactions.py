"""
Interaction CRUD Routes
Handles all CRUD operations for doctor interactions
Supports filtering, pagination, and search
"""
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from sqlalchemy import desc
from typing import Optional
from datetime import date
from app.database import get_db
from app.models.interaction import Interaction
from app.models.user import User
from app.schemas.interaction import (
    InteractionCreate,
    InteractionUpdate,
    InteractionResponse,
    InteractionListResponse,
)
from app.utils.auth import get_current_user, get_optional_user

router = APIRouter()


@router.get("", response_model=InteractionListResponse)
def list_interactions(
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    doctor_name: Optional[str] = None,
    interaction_type: Optional[str] = None,
    date_from: Optional[date] = None,
    date_to: Optional[date] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db),
):
    """
    List all interactions with optional filtering and pagination.
    - Filter by doctor name, type, date range
    - Full-text search on doctor_name, notes, feedback
    - Paginated results with total count
    """
    query = db.query(Interaction)

    # Apply filters
    if doctor_name:
        query = query.filter(Interaction.doctor_name.ilike(f"%{doctor_name}%"))
    if interaction_type:
        query = query.filter(Interaction.interaction_type == interaction_type)
    if date_from:
        query = query.filter(Interaction.interaction_date >= date_from)
    if date_to:
        query = query.filter(Interaction.interaction_date <= date_to)
    if search:
        search_pattern = f"%{search}%"
        query = query.filter(
            Interaction.doctor_name.ilike(search_pattern)
            | Interaction.notes.ilike(search_pattern)
            | Interaction.doctor_feedback.ilike(search_pattern)
        )

    # Get total count before pagination
    total = query.count()

    # Apply pagination and ordering
    interactions = (
        query.order_by(desc(Interaction.interaction_date), desc(Interaction.created_at))
        .offset((page - 1) * limit)
        .limit(limit)
        .all()
    )

    return InteractionListResponse(
        interactions=[InteractionResponse.model_validate(i) for i in interactions],
        total=total,
    )


@router.get("/{interaction_id}", response_model=InteractionResponse)
def get_interaction(interaction_id: int, db: Session = Depends(get_db)):
    """Fetch a single interaction by its ID."""
    interaction = db.query(Interaction).filter(Interaction.id == interaction_id).first()
    if not interaction:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Interaction with id {interaction_id} not found",
        )
    return InteractionResponse.model_validate(interaction)


@router.post("", response_model=InteractionResponse, status_code=status.HTTP_201_CREATED)
def create_interaction(
    data: InteractionCreate,
    db: Session = Depends(get_db),
):
    """
    Create a new interaction record.
    - Validates input data
    - Stores products as JSON array
    - Returns the created interaction
    """
    new_interaction = Interaction(
        doctor_name=data.doctor_name,
        specialty=data.specialty,
        hospital=data.hospital,
        interaction_date=data.interaction_date,
        interaction_type=data.interaction_type,
        duration=data.duration,
        products_discussed=data.products_discussed or [],
        doctor_feedback=data.doctor_feedback,
        notes=data.notes,
        follow_up_date=data.follow_up_date,
        attachments=data.attachments or [],
    )
    db.add(new_interaction)
    db.commit()
    db.refresh(new_interaction)
    return InteractionResponse.model_validate(new_interaction)


@router.put("/{interaction_id}", response_model=InteractionResponse)
def update_interaction(
    interaction_id: int,
    data: InteractionUpdate,
    db: Session = Depends(get_db),
):
    """Update an existing interaction. Only provided fields are updated."""
    interaction = db.query(Interaction).filter(Interaction.id == interaction_id).first()
    if not interaction:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Interaction with id {interaction_id} not found",
        )

    # Update only non-None fields
    update_data = data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(interaction, field, value)

    db.commit()
    db.refresh(interaction)
    return InteractionResponse.model_validate(interaction)


@router.delete("/{interaction_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_interaction(interaction_id: int, db: Session = Depends(get_db)):
    """Delete an interaction by ID."""
    interaction = db.query(Interaction).filter(Interaction.id == interaction_id).first()
    if not interaction:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Interaction with id {interaction_id} not found",
        )
    db.delete(interaction)
    db.commit()
    return None
