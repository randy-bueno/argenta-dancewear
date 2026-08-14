/* ============================================================
   TYPES
============================================================ */

type MenuColumn = {
  title: string;
  items: string[];
};

type MegaMenuItem = {
  label: string;
  columns: MenuColumn[];
};

/* ============================================================
   DATA
============================================================ */

export const menuItems: MegaMenuItem[] = [
  {
    label: "Products",
    columns: [
      {
        title: "PRODUCTS",
        items: ["Motion", "Motion Studio", "Motion+", "Motion One"],
      },
      {
        title: "FEATURES",
        items: ["Animation", "Gestures", "Scroll", "Layout"],
      },
      {
        title: "EXPLORE",
        items: ["Examples", "Templates", "Showcase", "Docs"],
      },
    ],
  },
  {
    label: "Solutions",
    columns: [
      {
        title: "SOLUTIONS",
        items: ["Designers", "Developers", "Startups", "Enterprise"],
      },
      {
        title: "WORKFLOWS",
        items: ["Prototyping", "Interaction", "Web apps", "Marketing"],
      },
      {
        title: "DISCOVER",
        items: ["Customers", "Resources", "Partners", "Stories"],
      },
    ],
  },
  {
    label: "Developers",
    columns: [
      {
        title: "DEVELOPERS",
        items: ["Documentation", "React", "JavaScript", "TypeScript"],
      },
      {
        title: "BUILD",
        items: ["Animate", "Layout", "Gestures", "Scroll"],
      },
      {
        title: "COMMUNITY",
        items: ["GitHub", "Discord", "Examples", "Changelog"],
      },
    ],
  },
  {
    label: "Company",
    columns: [
      {
        title: "COMPANY",
        items: ["About", "Careers", "Contact", "Press"],
      },
      {
        title: "LEARN",
        items: ["Blog", "News", "Guides", "Updates"],
      },
      {
        title: "MORE",
        items: ["Privacy", "Terms", "Security", "Brand"],
      },
    ],
  },
];
