import { shopifyContext } from "../context/shopifyContext";
import type { Menu } from "../interfaces/Shopify";
import { client } from "../services/shopifyClient";

export const getHeaderMenu = async (
  handles: string[],
  country?: string,
  language?: string,
): Promise<Menu[]> => {
  if (!handles.length) {
    return [];
  }

  const query = `
    query getHeaderMenu ${shopifyContext(country, language)} {
      ${handles
        .map(
          (handle, index) => `
        menu${index}: menu(handle: "${handle}") {
          id
          title
          handle

          items {
            id
            title
            type
            url

            resource {
              __typename

              ... on Product {
                id
                handle
              }

              ... on Collection {
                id
                handle
              }

              ... on Page {
                id
                handle
              }

              ... on Article {
                id
                handle
              }

              ... on Blog {
                id
                handle
              }
            }

            items {
              id
              title
              type
              url

              resource {
                __typename

                ... on Product {
                  id
                  handle
                }

                ... on Collection {
                  id
                  handle
                }

                ... on Page {
                  id
                  handle
                }

                ... on Article {
                  id
                  handle
                }

                ... on Blog {
                  id
                  handle
                }
              }
            }
          }
        }
      `,
        )
        .join("\n")}
    }
  `;

  const { data, errors } = await client.request(query);
  if (errors) {
    throw new Error(JSON.stringify(errors, null, 2));
  }

  return handles
    .map((_, index) => (data as Record<string, Menu | null>)[`menu${index}`])
    .filter((menu): menu is Menu => menu !== null);
};
