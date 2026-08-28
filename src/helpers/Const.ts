import women from "../assets/women.webp";
import men from "../assets/men.webp";
import kids from "../assets/kids.webp";
import accessories from "../assets/accessories.webp";
import type { IMenuItems } from "../interfaces/Menu";

export const menuItems: IMenuItems[] = [
  {
    label: "Home",
    key: "/",
    color: "white",
    items: false,
  },
  {
    label: "Store",
    key: "store",
    color: "white",
    items: false,
  },
  {
    label: "New",
    key: "new",
    color: "white",
    items: false,
  },
  {
    label: "Women",
    key: "women",
    color: "white",
    items: true,
    image: {
      img: women,
      title: "Made to Move",
      description: `Ballet essentials for grace and performance.`,
      label: "Shop Women",
    },
  },
  {
    label: "Men",
    key: "men",
    color: "white",
    items: true,
    image: {
      img: men,
      title: "Men's Dancewear",
      description: `Refined essentials made to move with you.`,
      label: "Shop Men",
    },
  },
  {
    label: "Kids",
    key: "children",
    color: "white",
    items: true,
    image: {
      img: kids,
      title: "Made for Little Dancers",
      description: `Ballet essentials for every little step.`,
      label: "Shop Kids",
    },
  },
  {
    label: "Accessories",
    key: "accessories",
    color: "white",
    items: true,
    image: {
      img: accessories,
      title: "Little Details, Big Style",
      description: `The perfect accessories for every little look.`,
      label: "Shop Accessories",
    },
  },
  {
    label: "Catalog",
    key: "catalog",
    color: "white",
    items: false,
  },
];

export const cards = [
  {
    id: 1,
    image:
      "https://www.apple.com/v/apple-watch-ultra-3/b/images/overview/highlights/highlights_satellite__ftgl6qyfpkia_large.jpg",
    alt: "Item 1",
  },
  {
    id: 2,
    image:
      "https://www.apple.com/v/apple-watch-ultra-3/b/images/overview/highlights/highlights_running_endframe__2zvbvddxn0ie_large.jpg",
    alt: "Item 2",
  },
  {
    id: 3,
    image:
      "https://www.apple.com/v/apple-watch-ultra-3/b/images/overview/highlights/highlights_display__bnt03ajxbbw2_large.jpg",
    alt: "Item 3",
  },
  {
    id: 4,
    image:
      "https://www.apple.com/v/apple-watch-ultra-3/b/images/overview/highlights/highlights_health__e7pfz5oyade2_large.jpg",
    alt: "Item 4",
  },
  {
    id: 5,
    image:
      "https://www.apple.com/v/apple-watch-ultra-3/b/images/overview/highlights/highlights_sleep_score__dl1y2j6kkouq_large.jpg",
    alt: "Item 5",
  },
];
