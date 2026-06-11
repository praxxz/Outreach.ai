/**
 * Sends a generation request to Google Gemini API
 * @param {Object} params - Input data from the user form
 * @param {string} apiKey - Google Gemini API Key
 * @returns {Promise<{subject: string, message: string}>}
 */
export async function generateOutreach(params, apiKey) {
  const {
    senderName,
    senderSkills,
    clientName,
    clientCompany,
    clientRole,
    project,
    painPoint,
    platform,
  } = params;

  if (!apiKey) {
    throw new Error("API Key is missing. Please enter your Gemini API Key.");
  }

  const isEmail = platform.toLowerCase() === 'email';

  // Construct prompt
  const prompt = `
You are an expert freelancer/developer who writes highly engaging, short cold outreach messages that get replies.
Write a personalized message from ${senderName} to ${clientName} (${clientRole} at ${clientCompany}).
The goal is to help them build: "${project}" while solving their main pain point: "${painPoint}".

Use these rules:
1. SENDER NAME: ${senderName}
2. SENDER SKILLS: ${senderSkills}
3. PLATFORM: ${platform}
4. TONE: Real person, casual, direct, value-focused, and helpful. NOT a sales bot. NEVER use corporate templates or cheesy intros like "I hope this email finds you well" or "As an expert in...". Keep it friendly, peer-to-peer, and collaborative.
5. LENGTH: Strictly maximum 80 words. Be short, punchy, and save their time.
6. CALL TO ACTION (CTA): Make it low-friction. (e.g., "Would you be open to seeing a quick Loom video of how I'd solve this?", "Let me know if you want to chat about it.", "No worries if you're busy, just thought I'd share.")

Platform specific advice:
- Email: Needs a subject line.
- LinkedIn: Professional but friendly, low pressure, directly in their inbox. No subject line.
- Twitter/X: Extremely punchy, casual, direct, short. No subject line.
- Reddit: Highly collaborative, casual, peer-to-peer, conversational. No subject line.

Format your output as a JSON object matching this schema. Output ONLY the JSON block. Do not include markdown code wrappers (like \`\`\`json), explanations, or introduction. 

{
  "subject": "Catchy, low-friction subject line (only generate if platform is Email; otherwise return empty string)",
  "message": "Highly personalized outreach message (strictly under 80 words)"
}
`;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
          generationConfig: {
            temperature: 0.8,
            maxOutputTokens: 300,
          },
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const errorMessage = errorData.error?.message || `HTTP ${response.status} Error`;
      throw new Error(errorMessage);
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!text) {
      throw new Error("No response returned from the AI model. Please try again.");
    }

    // Clean markdown code blocks if the model wrapped it in \`\`\`json ... \`\`\`
    let cleanText = text.trim();
    if (cleanText.includes("```json")) {
      cleanText = cleanText.split("```json")[1].split("```")[0];
    } else if (cleanText.includes("```")) {
      cleanText = cleanText.split("```")[1].split("```")[0];
    }
    cleanText = cleanText.trim();

    const result = JSON.parse(cleanText);
    return {
      subject: result.subject || "",
      message: result.message || "",
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
}
