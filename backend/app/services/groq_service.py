"""
Groq LLM Service
Handles all interactions with the Groq API for text generation
Uses gemma2-9b-it as primary model with llama-3.3-70b-versatile as fallback
"""
import json
import logging
from groq import Groq
from app.config import settings

logger = logging.getLogger(__name__)


class GroqService:
    """
    Service class for interacting with Groq's LLM API.
    Handles entity extraction, summarization, and follow-up suggestions.
    """

    def __init__(self):
        self.client = Groq(api_key=settings.GROQ_API_KEY)
        self.model = settings.GROQ_MODEL
        self.fallback_model = settings.GROQ_FALLBACK_MODEL

    def _call_llm(self, messages: list, model: str = None) -> str:
        """
        Make a request to the Groq API with fallback model support.
        Args:
            messages: List of message dicts with role and content
            model: Model to use (defaults to primary model)
        Returns:
            Generated text response
        """
        use_model = model or self.model
        try:
            response = self.client.chat.completions.create(
                model=use_model,
                messages=messages,
                temperature=0.1,       # Low temperature for consistent extraction
                max_tokens=2048,
                top_p=0.9,
                stream=False,
            )
            return response.choices[0].message.content
        except Exception as e:
            logger.warning(f"Primary model {use_model} failed: {e}")
            # Try fallback model
            if use_model != self.fallback_model:
                logger.info(f"Trying fallback model: {self.fallback_model}")
                return self._call_llm(messages, model=self.fallback_model)
            raise

    def extract_entities(self, user_message: str) -> dict:
        """
        Extract structured entities from a natural language interaction description.
        
        Args:
            user_message: Free-form text describing a doctor interaction
            
        Returns:
            Dict with extracted entities, summary, and suggested action
        """
        system_prompt = """You are an AI assistant for a pharmaceutical CRM system. 
Extract structured data from the user's natural language description of a doctor interaction.

You MUST return a valid JSON object with these exact fields:
{
    "doctor_name": "string - full name of the doctor (with Dr. prefix if present)",
    "specialty": "string - medical specialty if mentioned, otherwise null",
    "hospital": "string - hospital or clinic name if mentioned, otherwise null",
    "products_discussed": ["array of product names discussed"],
    "interaction_type": "string - one of: In-person, Call, Video, Email. Infer from context.",
    "interaction_date": "string - date in YYYY-MM-DD format, infer from context (use today if vague)",
    "duration": "string - duration if mentioned, otherwise null",
    "doctor_feedback": "string - any feedback, concerns, or requests from the doctor",
    "follow_up_date": "string - follow-up date in YYYY-MM-DD format if mentioned, otherwise null",
    "summary": "string - a concise 2-3 sentence summary of the interaction",
    "suggested_action": "string - a recommended next action based on the conversation"
}

Rules:
- Return ONLY valid JSON, no markdown, no explanation
- If a field is not mentioned, use null
- Products should be extracted as exact names mentioned
- Infer interaction type from context (met = In-person, called = Call, etc.)
- For vague dates like "today", use the current date
- For "next Tuesday", calculate the actual date"""

        messages = [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_message},
        ]

        response_text = self._call_llm(messages)

        # Parse JSON from response
        try:
            # Try to extract JSON from the response (handle markdown code blocks)
            cleaned = response_text.strip()
            if cleaned.startswith("```"):
                cleaned = cleaned.split("\n", 1)[1] if "\n" in cleaned else cleaned[3:]
                if cleaned.endswith("```"):
                    cleaned = cleaned[:-3]
            return json.loads(cleaned)
        except json.JSONDecodeError as e:
            logger.error(f"Failed to parse LLM response as JSON: {e}\nResponse: {response_text}")
            # Return a default structure with the raw text
            return {
                "doctor_name": None,
                "specialty": None,
                "hospital": None,
                "products_discussed": [],
                "interaction_type": "In-person",
                "interaction_date": None,
                "duration": None,
                "doctor_feedback": None,
                "follow_up_date": None,
                "summary": user_message[:200],
                "suggested_action": "Please review and complete the extracted data manually.",
            }

    def generate_summary(self, interaction_data: dict) -> str:
        """
        Generate a concise summary for an interaction.
        
        Args:
            interaction_data: Dict containing interaction details
            
        Returns:
            Generated summary string
        """
        system_prompt = """You are an AI assistant for a pharmaceutical CRM.
Generate a concise, professional summary (2-3 sentences) of a doctor interaction.
Focus on key outcomes, products discussed, and any action items.
Be factual and objective."""

        user_content = f"""
Doctor: {interaction_data.get('doctor_name', 'N/A')}
Specialty: {interaction_data.get('specialty', 'N/A')}
Hospital: {interaction_data.get('hospital', 'N/A')}
Type: {interaction_data.get('interaction_type', 'N/A')}
Products: {', '.join(interaction_data.get('products_discussed', []))}
Feedback: {interaction_data.get('doctor_feedback', 'N/A')}
Notes: {interaction_data.get('notes', 'N/A')}
"""

        messages = [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_content},
        ]

        return self._call_llm(messages)

    def suggest_followup(self, interaction_data: dict) -> str:
        """
        Suggest a follow-up action based on interaction context.
        
        Args:
            interaction_data: Dict containing interaction details
            
        Returns:
            Suggested follow-up action string
        """
        system_prompt = """You are an AI assistant for a pharmaceutical CRM.
Based on the doctor interaction details, suggest ONE specific, actionable next step.
Be concise (1 sentence) and professional."""

        user_content = f"""
Doctor: {interaction_data.get('doctor_name', 'N/A')}
Products: {', '.join(interaction_data.get('products_discussed', []))}
Feedback: {interaction_data.get('doctor_feedback', 'N/A')}
Summary: {interaction_data.get('summary', 'N/A')}
"""

        messages = [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_content},
        ]

        return self._call_llm(messages)


# Singleton instance
groq_service = GroqService()
