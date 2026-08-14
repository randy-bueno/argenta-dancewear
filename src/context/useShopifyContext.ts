import { create } from "zustand";
import { persist } from "zustand/middleware";

interface LocalizationState {
  country: string;
  language: string;

  setCountry: (country: string) => void;
  setLanguage: (language: string) => void;

  resetLocalization: () => void;
}

const DEFAULT_COUNTRY = "US";
const DEFAULT_LANGUAGE = "EN";

const normalizeCode = (value: string) => {
  return value.trim().toUpperCase();
};

export const useLocalizationStore = create<LocalizationState>()(
  persist(
    (set) => ({
      country: DEFAULT_COUNTRY,
      language: DEFAULT_LANGUAGE,

      setCountry: (country) =>
        set({
          country: normalizeCode(country),
        }),

      setLanguage: (language) =>
        set({
          language: normalizeCode(language),
        }),

      resetLocalization: () =>
        set({
          country: DEFAULT_COUNTRY,
          language: DEFAULT_LANGUAGE,
        }),
    }),
    {
      name: "shopify-localization",
    },
  ),
);
