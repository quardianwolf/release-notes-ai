import OpenAI from "openai";

let openai = null;

export function initOpenAI(apiKey) {
  openai = new OpenAI({ apiKey });
}

export async function translateText(text, targetLanguage, languageName) {
  if (!openai) {
    throw new Error("OpenAI not initialized. Call initOpenAI first.");
  }

  // Skip translation if English
  if (targetLanguage === "en" || targetLanguage === "en-US") {
    return text;
  }

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: `You are a professional app store localization translator. Translate the given app release notes to ${languageName}.

Rules:
- Keep the same tone and style
- Keep technical terms if they are commonly used in ${languageName}
- Keep emojis if present
- Keep bullet points and formatting
- Do NOT add any extra text, just translate
- The translation should feel native to ${languageName} speakers
- Keep it concise as app store release notes have character limits`,
      },
      {
        role: "user",
        content: text,
      },
    ],
    temperature: 0.3,
  });

  return response.choices[0].message.content.trim();
}

// Batch translation - parallel translation to all languages (splits into chunks for rate limiting)
export async function translateToAllLanguages(text, languages, onProgress) {
  const results = [];
  const BATCH_SIZE = 5; // 5 items per batch for rate limiting

  for (let i = 0; i < languages.length; i += BATCH_SIZE) {
    const batch = languages.slice(i, i + BATCH_SIZE);

    const batchPromises = batch.map(async (lang) => {
      try {
        const translated = await translateText(text, lang.code, lang.name);
        if (onProgress) onProgress(lang.name, true);
        return { ...lang, translated, error: null };
      } catch (error) {
        if (onProgress) onProgress(lang.name, false, error.message);
        return { ...lang, translated: null, error: error.message };
      }
    });

    const batchResults = await Promise.all(batchPromises);
    results.push(...batchResults);
  }

  return results;
}

export default { initOpenAI, translateText, translateToAllLanguages };
