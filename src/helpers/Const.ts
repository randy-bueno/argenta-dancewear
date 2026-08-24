import women from "../assets/women.webp";
import men from "../assets/men.webp";
import kids from "../assets/kids.webp";
import accessories from "../assets/accessories.webp";
import type { IMenuItems } from "../interfaces/Menu";

export const menuItems: IMenuItems[] = [
  {
    label: "Home",
    key: "home",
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
