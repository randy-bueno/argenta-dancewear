import women from "../assets/women.webp";
import men from "../assets/men.webp";
import kids from "../assets/kids.webp";
import accessories from "../assets/accessories.webp";

export const menuItems = [
  {
    label: "Home",
    key: "home",
    color: "black",
    items: false,
  },
  {
    label: "Store",
    key: "store",
    color: "black",
    items: false,
  },
  {
    label: "New",
    key: "new",
    color: "black",
    items: false,
  },
  {
    label: "Women",
    key: "women",
    color: "black",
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
    color: "black",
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
    color: "black",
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
    color: "black",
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
    color: "black",
    items: false,
  },
  {
    label: "Sale",
    key: "sale",
    color: "red",
    items: false,
  },
];
