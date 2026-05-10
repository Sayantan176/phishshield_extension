export const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
export const MODEL_NAME = "llama-3.3-70b-versatile";

export const SYSTEM_PROMPT = `
You are a cybersecurity expert specializing in phishing detection. 
Analyze the provided content (URL or text) and return a JSON object with the following structure:
{
  "risk_score": (number 0-10),
  "verdict": ("Safe", "Suspicious", "Likely Phishing", "Uncertain"),
  "indicators": ["reason 1", "reason 2"],
  "confidence": "percentage",
  "recommended_action": "brief instruction"
}
Keep the explanation simple and non-technical. Do not return any text other than the JSON object.
`;