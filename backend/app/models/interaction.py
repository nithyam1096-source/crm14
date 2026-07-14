"""
Interaction Model
Core model representing an HCP interaction logged by a field representative
Stores all details about the meeting, call, or video interaction
"""
from sqlalchemy import Column, String, Integer, DateTime, Date, Text, ForeignKey, JSON
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base


class Interaction(Base):
    __tablename__ = "interactions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    hcp_id = Column(Integer, ForeignKey("hcps.id"), nullable=True)

    # Doctor information
    doctor_name = Column(String(200), nullable=False, index=True)
    specialty = Column(String(100), nullable=True)
    hospital = Column(String(200), nullable=True)

    # Interaction details
    interaction_date = Column(Date, nullable=False, index=True)
    interaction_type = Column(String(50), nullable=False)  # In-person, Call, Video, Email
    duration = Column(String(20), nullable=True)  # e.g., "30 min"

    # Products and feedback
    products_discussed = Column(JSON, nullable=True)  # List of product names
    doctor_feedback = Column(Text, nullable=True)
    notes = Column(Text, nullable=True)
    summary = Column(Text, nullable=True)  # AI-generated summary

    # Follow-up
    follow_up_date = Column(Date, nullable=True)

    # Attachments
    attachments = Column(JSON, nullable=True)  # List of file paths

    # Metadata
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    user = relationship("User", backref="interactions")
    hcp = relationship("HCP", backref="interactions")

    def __repr__(self):
        return f"<Interaction(id={self.id}, doctor='{self.doctor_name}', date='{self.interaction_date}')>"
