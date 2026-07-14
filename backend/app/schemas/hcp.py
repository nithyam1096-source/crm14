"""
HCP Pydantic Schemas
Request/response models for Healthcare Professional endpoints
"""
from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime


class HCPCreate(BaseModel):
    """Schema for creating a new HCP."""
    name: str = Field(..., min_length=1, max_length=200)
    specialty: Optional[str] = Field(None, max_length=100)
    hospital: Optional[str] = Field(None, max_length=200)
    clinic: Optional[str] = Field(None, max_length=200)
    email: Optional[str] = Field(None, max_length=255)
    phone: Optional[str] = Field(None, max_length=50)
    address: Optional[str] = None
    notes: Optional[str] = None


class HCPResponse(BaseModel):
    """Schema for HCP data in responses."""
    id: int
    name: str
    specialty: Optional[str] = None
    hospital: Optional[str] = None
    clinic: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    address: Optional[str] = None
    notes: Optional[str] = None
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class HCPListResponse(BaseModel):
    """Paginated HCP list response."""
    hcps: list[HCPResponse]
    total: int
