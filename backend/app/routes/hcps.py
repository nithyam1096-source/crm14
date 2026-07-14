"""
HCP (Healthcare Professional) Routes
Handles listing and creating HCP records
"""
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from sqlalchemy import desc
from typing import Optional
from app.database import get_db
from app.models.hcp import HCP
from app.schemas.hcp import HCPCreate, HCPResponse, HCPListResponse

router = APIRouter()


@router.get("", response_model=HCPListResponse)
def list_hcps(
    page: int = Query(1, ge=1),
    limit: int = Query(50, ge=1, le=100),
    search: Optional[str] = None,
    specialty: Optional[str] = None,
    db: Session = Depends(get_db),
):
    """
    List all HCPs with optional filtering.
    - Search by name, hospital, or email
    - Filter by specialty
    - Paginated results
    """
    query = db.query(HCP)

    if search:
        pattern = f"%{search}%"
        query = query.filter(
            HCP.name.ilike(pattern)
            | HCP.hospital.ilike(pattern)
            | HCP.email.ilike(pattern)
        )
    if specialty:
        query = query.filter(HCP.specialty.ilike(specialty))

    total = query.count()
    hcps = (
        query.order_by(HCP.name)
        .offset((page - 1) * limit)
        .limit(limit)
        .all()
    )

    return HCPListResponse(
        hcps=[HCPResponse.model_validate(h) for h in hcps],
        total=total,
    )


@router.get("/{hcp_id}", response_model=HCPResponse)
def get_hcp(hcp_id: int, db: Session = Depends(get_db)):
    """Fetch a single HCP by ID."""
    hcp = db.query(HCP).filter(HCP.id == hcp_id).first()
    if not hcp:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"HCP with id {hcp_id} not found",
        )
    return HCPResponse.model_validate(hcp)


@router.post("", response_model=HCPResponse, status_code=status.HTTP_201_CREATED)
def create_hcp(data: HCPCreate, db: Session = Depends(get_db)):
    """Create a new HCP record."""
    new_hcp = HCP(**data.model_dump())
    db.add(new_hcp)
    db.commit()
    db.refresh(new_hcp)
    return HCPResponse.model_validate(new_hcp)
