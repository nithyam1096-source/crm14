"""
Interaction Pydantic Schemas
Request/response models for interaction CRUD endpoints
"""
from pydantic import BaseModel, Field
from typing import Optional
from datetime import date, datetime
from enum import Enum


class InteractionType(str, Enum):
    """Valid interaction types."""
    IN_PERSON = "In-person"
    CALL = "Call"
    VIDEO = "Video"
    EMAIL = "Email"


class InteractionCreate(BaseModel):
    """Schema for creating a new interaction."""
    doctor_name: str = Field(..., min_length=1, max_length=200)
    specialty: Optional[str] = Field(None, max_length=100)
    hospital: Optional[str] = Field(None, max_length=200)
    interaction_date: date
    interaction_type: str = Field(..., max_length=50)
    duration: Optional[str] = Field(None, max_length=20)
    products_discussed: Optional[list[str]] = None
    doctor_feedback: Optional[str] = None
    notes: Optional[str] = None
    follow_up_date: Optional[date] = None
    attachments: Optional[list[str]] = None


class InteractionUpdate(BaseModel):
    """Schema for updating an interaction (all fields optional)."""
    doctor_name: Optional[str] = Field(None, max_length=200)
    specialty: Optional[str] = Field(None, max_length=100)
    hospital: Optional[str] = Field(None, max_length=200)
    interaction_date: Optional[date] = None
    interaction_type: Optional[str] = Field(None, max_length=50)
    duration: Optional[str] = Field(None, max_length=20)
    products_discussed: Optional[list[str]] = None
    doctor_feedback: Optional[str] = None
    notes: Optional[str] = None
    follow_up_date: Optional[date] = None
    attachments: Optional[list[str]] = None


class InteractionResponse(BaseModel):
    """Schema for interaction data in responses."""
    id: int
    user_id: Optional[int] = None
    hcp_id: Optional[int] = None
    doctor_name: str
    specialty: Optional[str] = None
    hospital: Optional[str] = None
    interaction_date: date
    interaction_type: str
    duration: Optional[str] = None
    products_discussed: Optional[list[str]] = None
    doctor_feedback: Optional[str] = None
    notes: Optional[str] = None
    summary: Optional[str] = None
    follow_up_date: Optional[date] = None
    attachments: Optional[list[str]] = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class InteractionListResponse(BaseModel):
    """Paginated interaction list response."""
    interactions: list[InteractionResponse]
    total: int
