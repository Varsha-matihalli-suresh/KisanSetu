"""
services/gemini_service.py — Gemini AI integration for crop diagnosis + community chat
"""
import google.generativeai as genai
from PIL import Image
import json, re
from utils.config import settings

genai.configure(api_key=settings.GEMINI_API_KEY)
_vision_model = genai.GenerativeModel("gemini-1.5-flash")
_chat_model   = genai.GenerativeModel("gemini-1.5-flash")


# ── Crop Diagnosis ────────────────────────────────────────────────────────────

DIAGNOSIS_PROMPT = """You are an expert agricultural AI trained to identify crop diseases from images.

Analyze this crop image and respond ONLY with a valid JSON object in this exact format:
{{
  "disease": "Disease name (be specific)",
  "confidence": 88,
  "severity": "Mild|Moderate|Severe",
  "cure": "Specific pesticide or treatment name",
  "cure_cost": "₹XXX/kg or ₹XXX/litre",
  "grade": "Grade A|Grade B|Grade C|Grade D",
  "explanation": "2-3 sentence explanation in {language}"
}}

Rules:
- confidence is a number 70-99
- grade reflects overall crop quality (A=excellent, D=poor)
- If the image is not a crop, set disease to "Not a crop image" and confidence to 0
- Respond ONLY with JSON, no markdown, no extra text
"""


async def diagnose_crop_image(image_path: str, language: str = "English") -> dict:
    """Send image to Gemini Vision and return structured diagnosis."""
    try:
        img = Image.open(image_path)
        prompt = DIAGNOSIS_PROMPT.format(language=language)
        response = _vision_model.generate_content([prompt, img])
        text = response.text.strip()
        # Strip markdown code blocks if present
        text = re.sub(r"```json\s*|\s*```", "", text).strip()
        result = json.loads(text)
        return result
    except json.JSONDecodeError:
        # Fallback if AI returns non-JSON
        return {
            "disease": "Analysis Error",
            "confidence": 0,
            "severity": "Unknown",
            "cure": "Please retry with a clearer image",
            "cure_cost": "—",
            "grade": "Grade C",
            "explanation": "Could not parse AI response. Please try again.",
        }
    except Exception as e:
        return {
            "disease": "Service Unavailable",
            "confidence": 0,
            "severity": "Unknown",
            "cure": "Try again later",
            "cure_cost": "—",
            "grade": "Grade C",
            "explanation": str(e),
        }


# ── Community Chat ────────────────────────────────────────────────────────────

SYSTEM_PROMPT = """You are KisanMitra, a friendly and knowledgeable agricultural assistant for Indian farmers.
You help with crop diseases, irrigation schedules, weather-based farming advice, market prices, 
government schemes, and general farming questions.

Always respond in {language}. Keep answers practical and under 150 words.
Use simple language a farmer can understand. Use emojis sparingly.
"""


async def community_chat(
    message: str,
    history: list[dict],
    language: str = "English",
) -> str:
    """Send a message to Gemini and get a farming assistant response."""
    try:
        system = SYSTEM_PROMPT.format(language=language)
        # Build history in Gemini format
        gemini_history = []
        for h in history[-10:]:  # last 10 messages for context
            gemini_history.append({
                "role": "user" if h["role"] == "user" else "model",
                "parts": [h["content"]],
            })

        chat = _chat_model.start_chat(history=gemini_history)
        full_prompt = f"{system}\n\nFarmer's question: {message}"
        response = await chat.send_message_async(full_prompt)
        return response.text
    except Exception as e:
        return f"Sorry, I couldn't process your question right now. Please try again. ({str(e)[:50]})"
