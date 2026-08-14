export const DEFAULT_COUNTRY = "US";
export const DEFAULT_LANGUAGE = "EN";

export const normalizeCountryCode = (country?: string) => {
  return (country || DEFAULT_COUNTRY).trim().toUpperCase();
};

export const normalizeLanguageCode = (language?: string) => {
  return (language || DEFAULT_LANGUAGE).trim().toUpperCase();
};

export const shopifyContext = (country?: string, language?: string) => {
  const countryCode = normalizeCountryCode(country);
  const languageCode = normalizeLanguageCode(language);

  return `@inContext(country: ${countryCode}, language: ${languageCode})`;
};
