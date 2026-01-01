// App Store and Play Store language code mapping
// iOS (App Store Connect) and Android (Google Play) use different formats

export const languages = [
  // English variants
  { name: "English (U.S.)", ios: "en-US", android: "en-US", code: "en" },
  { name: "English (Australia)", ios: "en-AU", android: "en-AU", code: "en-AU" },
  { name: "English (Canada)", ios: "en-CA", android: "en-CA", code: "en-CA" },
  { name: "English (U.K.)", ios: "en-GB", android: "en-GB", code: "en-GB" },
  { name: "English (India)", ios: "en-GB", android: "en-IN", code: "en-IN" },
  { name: "English (Singapore)", ios: "en-GB", android: "en-SG", code: "en-SG" },
  { name: "English (South Africa)", ios: "en-GB", android: "en-ZA", code: "en-ZA" },

  // Spanish variants
  { name: "Spanish (Spain)", ios: "es-ES", android: "es-ES", code: "es" },
  { name: "Spanish (Latin America)", ios: "es-MX", android: "es-419", code: "es-419" },
  { name: "Spanish (U.S.)", ios: "es-MX", android: "es-US", code: "es-US" },

  // Portuguese variants
  { name: "Portuguese (Brazil)", ios: "pt-BR", android: "pt-BR", code: "pt-BR" },
  { name: "Portuguese (Portugal)", ios: "pt-PT", android: "pt-PT", code: "pt-PT" },

  // Chinese variants
  { name: "Chinese (Simplified)", ios: "zh-Hans", android: "zh-CN", code: "zh-CN" },
  { name: "Chinese (Traditional)", ios: "zh-Hant", android: "zh-TW", code: "zh-TW" },
  { name: "Chinese (Hong Kong)", ios: "zh-Hant", android: "zh-HK", code: "zh-HK" },

  // French variants
  { name: "French", ios: "fr-FR", android: "fr-FR", code: "fr" },
  { name: "French (Canada)", ios: "fr-CA", android: "fr-CA", code: "fr-CA" },

  // Persian variants
  { name: "Persian", ios: null, android: "fa", code: "fa" },
  { name: "Persian (UAE)", ios: null, android: "fa-AE", code: "fa-AE" },
  { name: "Persian (Afghanistan)", ios: null, android: "fa-AF", code: "fa-AF" },
  { name: "Persian (Iran)", ios: null, android: "fa-IR", code: "fa-IR" },

  // Major languages
  { name: "Arabic", ios: "ar-SA", android: "ar", code: "ar" },
  { name: "German", ios: "de-DE", android: "de-DE", code: "de" },
  { name: "Italian", ios: "it", android: "it-IT", code: "it" },
  { name: "Japanese", ios: "ja", android: "ja-JP", code: "ja" },
  { name: "Korean", ios: "ko", android: "ko-KR", code: "ko" },
  { name: "Russian", ios: "ru", android: "ru-RU", code: "ru" },
  { name: "Turkish", ios: "tr", android: "tr-TR", code: "tr" },
  { name: "Dutch", ios: "nl-NL", android: "nl-NL", code: "nl" },
  { name: "Polish", ios: "pl", android: "pl-PL", code: "pl" },
  { name: "Swedish", ios: "sv", android: "sv-SE", code: "sv" },
  { name: "Norwegian", ios: "no", android: "no-NO", code: "no" },
  { name: "Danish", ios: "da", android: "da-DK", code: "da" },
  { name: "Finnish", ios: "fi", android: "fi-FI", code: "fi" },
  { name: "Greek", ios: "el", android: "el-GR", code: "el" },
  { name: "Hebrew", ios: "he", android: "iw-IL", code: "he" },
  { name: "Hindi", ios: "hi", android: "hi-IN", code: "hi" },
  { name: "Hungarian", ios: "hu", android: "hu-HU", code: "hu" },
  { name: "Indonesian", ios: "id", android: "id", code: "id" },
  { name: "Thai", ios: "th", android: "th", code: "th" },
  { name: "Vietnamese", ios: "vi", android: "vi", code: "vi" },
  { name: "Czech", ios: "cs", android: "cs-CZ", code: "cs" },
  { name: "Romanian", ios: "ro", android: "ro", code: "ro" },
  { name: "Slovak", ios: "sk", android: "sk", code: "sk" },
  { name: "Ukrainian", ios: "uk", android: "uk", code: "uk" },
  { name: "Croatian", ios: "hr", android: "hr", code: "hr" },
  { name: "Catalan", ios: "ca", android: "ca", code: "ca" },
  { name: "Malay", ios: "ms", android: "ms", code: "ms" },
  { name: "Malay (Malaysia)", ios: null, android: "ms-MY", code: "ms-MY" },

  // Additional languages (Android only - ios: null)
  { name: "Afrikaans", ios: null, android: "af", code: "af" },
  { name: "Amharic", ios: null, android: "am", code: "am" },
  { name: "Azerbaijani", ios: null, android: "az-AZ", code: "az" },
  { name: "Belarusian", ios: null, android: "be", code: "be" },
  { name: "Bulgarian", ios: null, android: "bg", code: "bg" },
  { name: "Bengali", ios: null, android: "bn-BD", code: "bn" },
  { name: "Estonian", ios: null, android: "et", code: "et" },
  { name: "Basque", ios: null, android: "eu-ES", code: "eu" },
  { name: "Filipino", ios: null, android: "fil", code: "fil" },
  { name: "Galician", ios: null, android: "gl-ES", code: "gl" },
  { name: "Gujarati", ios: null, android: "gu", code: "gu" },
  { name: "Armenian", ios: null, android: "hy-AM", code: "hy" },
  { name: "Icelandic", ios: null, android: "is-IS", code: "is" },
  { name: "Georgian", ios: null, android: "ka-GE", code: "ka" },
  { name: "Kazakh", ios: null, android: "kk", code: "kk" },
  { name: "Khmer", ios: null, android: "km-KH", code: "km" },
  { name: "Kannada", ios: null, android: "kn-IN", code: "kn" },
  { name: "Kyrgyz", ios: null, android: "ky-KG", code: "ky" },
  { name: "Lao", ios: null, android: "lo-LA", code: "lo" },
  { name: "Lithuanian", ios: null, android: "lt", code: "lt" },
  { name: "Latvian", ios: null, android: "lv", code: "lv" },
  { name: "Macedonian", ios: null, android: "mk-MK", code: "mk" },
  { name: "Malayalam", ios: null, android: "ml-IN", code: "ml" },
  { name: "Marathi", ios: null, android: "mr-IN", code: "mr" },
  { name: "Burmese", ios: null, android: "my-MM", code: "my" },
  { name: "Nepali", ios: null, android: "ne-NP", code: "ne" },
  { name: "Romansh", ios: null, android: "rm", code: "rm" },
  { name: "Slovenian", ios: null, android: "sl", code: "sl" },
  { name: "Albanian", ios: null, android: "sq", code: "sq" },
  { name: "Serbian", ios: null, android: "sr", code: "sr" },
  { name: "Swahili", ios: null, android: "sw", code: "sw" },
  { name: "Tamil", ios: null, android: "ta-IN", code: "ta" },
  { name: "Telugu", ios: null, android: "te-IN", code: "te" },
  { name: "Zulu", ios: null, android: "zu", code: "zu" },
  { name: "Mongolian", ios: null, android: "mn-MN", code: "mn" },
  { name: "Punjabi", ios: null, android: "pa", code: "pa" },
  { name: "Sinhala", ios: null, android: "si-LK", code: "si" },
  { name: "Urdu", ios: null, android: "ur", code: "ur" },
];

// Helper to select specific languages only
export function filterLanguages(codes) {
  if (!codes || codes.length === 0) return languages;
  return languages.filter(lang =>
    codes.includes(lang.code) ||
    codes.includes(lang.ios) ||
    codes.includes(lang.android)
  );
}

// Get iOS supported languages (ios != null)
export function getIOSLanguages() {
  return languages.filter(l => l.ios !== null);
}

// Get Android supported languages
export function getAndroidLanguages() {
  return languages;
}

// List language names
export function getLanguageNames() {
  return languages.map(l => l.name);
}

export default languages;
