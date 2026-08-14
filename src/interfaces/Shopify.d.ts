// =====================================================
// GET MENU
// =====================================================

export interface MenuResource {
  __typename: "Product" | "Collection" | "Page" | "Article" | "Blog";
  id: string;
  handle: string;
}

export interface MenuItem {
  id: string;
  title: string;
  type: string;
  url: string;
  resource: MenuResource | null;
  items: MenuItem[];
}

export interface Menu {
  id: string;
  title: string;
  handle: string;
  items: MenuItem[];
}