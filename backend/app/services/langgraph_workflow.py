"""
LangGraph Workflow for Interaction Processing
Implements a state machine that:
1. Receives user input
2. Extracts entities using Groq LLM
3. Validates required fields
4. Generates a summary
5. Suggests follow-up action
6. Returns structured JSON

This follows the graph:
START -> Extract Entities -> Validate Fields -> Generate Summary -> Suggest Follow-up -> END
"""
import logging
from typing import TypedDict, Optional
from datetime import date
from app.services.groq_service import groq_service

logger = logging.getLogger(__name__)


class InteractionState(TypedDict):
    """State definition for the LangGraph workflow."""
    user_message: str
    extracted_data: dict
    validation_errors: list
    summary: str
    suggested_action: str
    is_valid: bool


def extract_entities_node(state: InteractionState) -> InteractionState:
    """
    Node 1: Extract entities from natural language using Groq LLM.
    Receives user_message, populates extracted_data.
    """
    logger.info("LangGraph: Extracting entities from user input")
    user_message = state["user_message"]

    extracted = groq_service.extract_entities(user_message)

    return {
        **state,
        "extracted_data": extracted,
    }


def validate_fields_node(state: InteractionState) -> InteractionState:
    """
    Node 2: Validate that required fields are present in extracted data.
    doctor_name and interaction_type are required.
    """
    logger.info("LangGraph: Validating extracted fields")
    extracted = state.get("extracted_data", {})
    errors = []

    # Required field checks
    if not extracted.get("doctor_name"):
        errors.append("Doctor name is required but was not detected.")
    if not extracted.get("interaction_type"):
        errors.append("Interaction type could not be determined.")
    if not extracted.get("interaction_date"):
        errors.append("Interaction date could not be determined.")

    is_valid = len(errors) == 0

    return {
        **state,
        "validation_errors": errors,
        "is_valid": is_valid,
    }


def generate_summary_node(state: InteractionState) -> InteractionState:
    """
    Node 3: Generate a concise summary of the interaction.
    Uses the extracted data as context.
    """
    logger.info("LangGraph: Generating interaction summary")
    extracted = state.get("extracted_data", {})

    # If summary already exists from extraction, use it
    if extracted.get("summary"):
        return {**state, "summary": extracted["summary"]}

    summary = groq_service.generate_summary(extracted)
    return {**state, "summary": summary}


def suggest_followup_node(state: InteractionState) -> InteractionState:
    """
    Node 4: Suggest a follow-up action based on the interaction.
    """
    logger.info("LangGraph: Suggesting follow-up action")
    extracted = state.get("extracted_data", {})
    summary = state.get("summary", "")

    # If suggested action already exists, use it
    if extracted.get("suggested_action"):
        return {**state, "suggested_action": extracted["suggested_action"]}

    context = {**extracted, "summary": summary}
    suggested_action = groq_service.suggest_followup(context)

    return {**state, "suggested_action": suggested_action}


def should_continue(state: InteractionState) -> str:
    """
    Conditional edge: continue to summary only if validation passed.
    """
    if state.get("is_valid", False):
        return "continue"
    return "end_early"


class InteractionWorkflow:
    """
    Orchestrates the LangGraph-style workflow for processing interactions.
    Manages the state through each node sequentially.
    """

    def __init__(self):
        self.nodes = [
            extract_entities_node,
            validate_fields_node,
            generate_summary_node,
            suggest_followup_node,
        ]

    def process(self, user_message: str) -> dict:
        """
        Execute the full workflow pipeline.
        
        Args:
            user_message: Natural language description of the interaction
            
        Returns:
            Dict with extracted_data, summary, suggested_action, validation_errors
        """
        logger.info("Starting LangGraph workflow processing")

        # Initialize state
        state: InteractionState = {
            "user_message": user_message,
            "extracted_data": {},
            "validation_errors": [],
            "summary": "",
            "suggested_action": "",
            "is_valid": False,
        }

        # Execute nodes sequentially
        for i, node in enumerate(self.nodes):
            try:
                state = node(state)
                logger.info(f"Node {i + 1}/{len(self.nodes)} completed: {node.__name__}")
            except Exception as e:
                logger.error(f"Node {i + 1} failed: {e}")
                raise

        # Build final response
        result = {
            "extracted_data": state["extracted_data"],
            "summary": state["summary"],
            "suggested_action": state["suggested_action"],
            "validation_errors": state["validation_errors"],
            "is_valid": state["is_valid"],
        }

        logger.info(f"Workflow completed. Valid: {result['is_valid']}")
        return result


# Singleton workflow instance
interaction_workflow = InteractionWorkflow()
