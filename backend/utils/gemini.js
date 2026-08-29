// Thin wrapper around the Gemini API used only to generate friendlier
// natural-language explanations. The app is fully functional without it —
// every caller passes a `fallback` string that is used whenever the key is
// missing or the request fails for any reason (offline, rate-limited, etc).

const MODEL = "gemini-1.5-flash";

async function generateWithGemini(prompt, fallback) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return fallback;

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${apiKey}`;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { maxOutputTokens: 120, temperature: 0.6 }
      })
    });

    if (!response.ok) return fallback;

    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    return text && text.trim() ? text.trim() : fallback;
  } catch (err) {
    return fallback;
  }
}

module.exports = { generateWithGemini };
