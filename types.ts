
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: MenuCategory;
  imageUrl: string;
}

export enum MenuCategory {
  APPETIZERS = 'Appetizers',
  MAIN_DISHES = 'Main Dishes',
  TACOS = 'Signature Tacos',
  DRINKS = 'Beverages',
  DESSERTS = 'Desserts'
}

export interface Review {
  id: string;
  author: string;
  date: string;
  rating: number;
  content: string;
  isNegative?: boolean;
}

export interface GalleryImage {
  id: string;
  url: string;
  caption: string;
  category: 'Food' | 'Ambiance' | 'Customers';
}
