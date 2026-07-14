"""
FollowUp Model
Tracks follow-up actions for interactions
Links to specific interactions with status tracking
"""
from sqlalchemy import Column, String, Integer, DateTime, Date, Text, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base


class FollowUp(Base):
    __tablename__ = "follow_ups"

    id = Column(Integer, primary_key=True, index=True)
    interaction_id = Column(Integer, ForeignKey("interactions.id"), nullable=False)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)

    follow_up_date = Column(Date, nullable=False, index=True)
    action_type = Column(String(100), nullable=True)  # e.g., "Send literature", "Schedule call"
    description = Column(Text, nullable=True)
    priority = Column(String(20), default="medium")  # low, medium, high
    is_completed = Column(Boolean, default=False)
    completed_at = Column(DateTime(timezone=True), nullable=True)

    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    interaction = relationship("Interaction", backref="follow_ups")
    user = relationship("User", backref="follow_ups")

    def __repr__(self):
        return f"<FollowUp(id={self.id}, date='{self.follow_up_date}', completed={self.is_completed})>"
