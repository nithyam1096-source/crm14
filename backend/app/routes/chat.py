"""
AI Chat Routes
Handles AI-powered entity extraction and summarization endpoints
Uses LangGraph workflow and Groq LLM for processing
"""
from fastapi import APIRouter, HTTPException, status
from app.schemas.chat import (
    ChatExtractRequest,
    ChatExtractResponse,
    ChatSummarizeRequest,
    ChatSummarizeResponse,
    ExtractedData,
)
from app.services.langgraph_workflow import interaction_workflow
from app.services.groq_service import groq_service

router = APIRouter()


@router.post("/extract", response_model=ChatExtractResponse)
async def extract_interaction_data(request: ChatExtractRequest):
    """
    Process a natural language interaction description through the AI workflow.
    
    Pipeline (LangGraph):
    1. Receive user input
    2. Extract entities (doctor, products, type, etc.)
    3. Validate required fields
    4. Generate summary
    5. Suggest follow-up action
    
    Returns structured data for user confirmation before saving.
    """
    try:
        result = interaction_workflow.process(request.message)

        # Build extracted data object
        raw = result.get("extracted_data", {})
        extracted = ExtractedData(
            doctor_name=raw.get("doctor_name"),
            specialty=raw.get("specialty"),
            hospital=raw.get("hospital"),
            products_discussed=raw.get("products_discussed", []),
            interaction_type=raw.get("interaction_type"),
            interaction_date=raw.get("interaction_date"),
            duration=raw.get("duration"),
            doctor_feedback=raw.get("doctor_feedback"),
            follow_up_date=raw.get("follow_up_date"),
        )

        return ChatExtractResponse(
            extracted_data=extracted,
            summary=result.get("summary"),
            suggested_action=result.get("suggested_action"),
            raw_response=str(raw),
        )

    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"AI extraction failed: {str(e)}",
        )


@router.post("/summarize", response_model=ChatSummarizeResponse)
async def summarize_interaction(request: ChatSummarizeRequest):
    """
    Generate an AI summary for given interaction data.
    Useful when creating or editing interactions via the structured form.
    """
    try:
        interaction_data = request.model_dump()
        summary = groq_service.generate_summary(interaction_data)
        return ChatSummarizeResponse(summary=summary)
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Summarization failed: {str(e)}",
        )
