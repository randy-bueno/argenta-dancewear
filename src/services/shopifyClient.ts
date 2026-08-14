import { createStorefrontApiClient } from "@shopify/storefront-api-client";

export const client = createStorefrontApiClient({
  storeDomain: import.meta.env.VITE_APP_SHOPIFY_URL,
  publicAccessToken: import.meta.env.VITE_APP_SHOPIFY_ACCESS_TOKEN,
  apiVersion: import.meta.env.VITE_APP_SHOPIFY_API_VERSION,
});

