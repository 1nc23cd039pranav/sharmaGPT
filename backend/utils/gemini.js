import "dotenv/config";

const geminiApiResponse = async (message) => {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    const model = (process.env.model || "gemini-2.5-flash").trim();

    if (!apiKey) {
        throw new Error("GEMINI_API_KEY is missing or not loaded from .env");
    }

    const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-goog-api-key": apiKey,
            },
            body: JSON.stringify({
                contents: [{ parts: [{ text: message }] }],
            }),
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(`Gemini ${response.status}: ${data.error?.message || JSON.stringify(data)}`);
    }

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) {
        throw new Error(`Empty Gemini reply: ${JSON.stringify(data)}`);
    }

    return text;
};

export default geminiApiResponse;