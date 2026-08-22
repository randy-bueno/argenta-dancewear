export interface IMenuItems {
  label: string;
  key: string;
  color: string;
  items: boolean;
  image?: {
    img: string;
    title: string;
    description: string;
    label: string;
  };
}
