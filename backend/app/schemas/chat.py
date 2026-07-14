"""
Chat Pydantic Schemas
Request/response models for AI chat endpoints
"""
from pydantic import BaseModel, Field
from typing import Optional


class ChatExtractRequest(BaseModel):
    """Request schema for AI entity extraction."""
    message: str = Field(..., min_length=1, max_length=5000)


class ExtractedData(BaseModel):
    """Extracted entities from natural language."""
    doctor_name: Optional[str] = None
    specialty: Optional[str] = None
    hospital: Optional[str] = None
    products_discussed: Optional[list[str]] = None
    interaction_type: Optional[str] = None
    interaction_date: Optional[str] = None
    duration: Optional[str] = None
    doctor_feedback: Optional[str] = None
    follow_up_date: Optional[str] = None


class ChatExtractResponse(BaseModel):
    """Response schema for AI extraction."""
    extracted_data: ExtractedData
    summary: Optional[str] = None
    suggested_action: Optional[str] = None
    raw_response: Optional[str] = None


class ChatSummarizeRequest(BaseModel):
    """Request schema for AI summarization."""
    doctor_name: Optional[str] = None
    specialty: Optional[str] = None
    hospital: Optional[str] = None
    products_discussed: Optional[list[str]] = None
    interaction_type: Optional[str] = None
    doctor_feedback: Optional[str] = None
    notes: Optional[str] = None


class ChatSummarizeResponse(BaseModel):
    """Response schema for AI summarization."""
    summary: str
