
import { MenuItem, MenuCategory, Review, GalleryImage } from './types';

export const RESTAURANT_INFO = {
  name: "Jalisco Mexican Restaurante",
  address: "1614 Douglas Ave, Brewton, AL 36426",
  phone: "(251) 809-0244",
  hours: "Mon - Sun: 11:00 am - 9:00 pm",
  yearsInBusiness: 31,
  website: "http://www.facebook.com/Jalisco-Cafe-295355567183553"
};

export const REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Liana L.',
    date: '05/05/2023',
    rating: 5,
    content: "Jalisco's Brewton! I love coming to this Jalisco's! They have great food, the people there are always nice and wanting to help!! You should definitely take a lunch or dinner @ Brewton Jalisco's!!"
  },
  {
    id: '2',
    author: 'Sarah Jenkins',
    date: '08/12/2023',
    rating: 5,
    content: "Absolutely authentic flavors! The enchiladas were smothered in the most delicious sauce I've ever tasted. The staff made us feel like family from the moment we walked in."
  },
  {
    id: '3',
    author: 'David W.',
    date: '01/22/2024',
    rating: 5,
    content: "Best Mexican spot in town, hands down. The salsa is fresh and has the perfect kick. I highly recommend the Sizzling Beef Fajitas - the meat was incredibly tender!",
    isNegative: false
  }
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'a1',
    name: 'Fresh Guacamole & Chips',
    description: 'Hand-mashed avocado with lime, onion, and cilantro. Served with our house-made warm chips.',
    price: '$8.99',
    category: MenuCategory.APPETIZERS,
    imageUrl: 'https://images.unsplash.com/photo-1541288097308-7b8e3f58c4c6?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'a2',
    name: 'Cheese Queso Dip',
    description: 'Our secret blend of melted Mexican cheeses with a hint of jalapeño.',
    price: '$6.50',
    category: MenuCategory.APPETIZERS,
    imageUrl: 'https://images.unsplash.com/photo-1593560734563-f176a2eb61db?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'a3',
    name: 'Nachos Supreme',
    description: 'Crispy chips piled high with beans, cheese, jalapeños, sour cream, and your choice of beef or chicken.',
    price: '$11.99',
    category: MenuCategory.APPETIZERS,
    imageUrl: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=600&q=80'
  }, ,
  {
    id: 'm1',
    name: 'Enchiladas Jalisco',
    description: 'Three corn tortillas filled with seasoned chicken, topped with our authentic red mole and queso fresco.',
    price: '$14.99',
    category: MenuCategory.MAIN_DISHES,
    imageUrl: 'https://images.unsplash.com/photo-1534352956279-b4230ad74304?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'm2',
    name: 'Sizzling Beef Fajitas',
    description: 'Marinated flank steak grilled with bell peppers and onions. Served with rice, beans, and tortillas.',
    price: '$17.50',
    category: MenuCategory.MAIN_DISHES,
    imageUrl: 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'm3',
    name: 'Carne Asada',
    description: 'Tender grilled skirt steak served with rice, beans, grilled onions, and fresh tortillas.',
    price: '$18.99',
    category: MenuCategory.MAIN_DISHES,
    imageUrl: 'https://images.unsplash.com/photo-1606850893136-1e0f065363e1?auto=format&fit=crop&w=600&q=80'
  }, ,
  {
    id: 't1',
    name: 'Street Tacos Trio',
    description: 'Three authentic tacos: Al Pastor, Carne Asada, and Pollo. Topped with onion and cilantro.',
    price: '$12.99',
    category: MenuCategory.TACOS,
    imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 't2',
    name: 'Baja Fish Tacos',
    description: 'Crispy beer-battered white fish, cabbage slaw, and spicy chipotle cream sauce.',
    price: '$13.50',
    category: MenuCategory.TACOS,
    imageUrl: 'https://images.unsplash.com/photo-1512838243191-e81e8f66f1fd?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 't3',
    name: 'Spicy Shrimp Tacos',
    description: 'Grilled shrimp tossed in spicy diablo sauce, served with avocado and pico de gallo.',
    price: '$14.99',
    category: MenuCategory.TACOS,
    imageUrl: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=600&q=80'
  }, ,
  {
    id: 'd1',
    name: 'Horchata',
    description: 'Traditional Mexican rice milk with cinnamon and vanilla. Refreshing and sweet.',
    price: '$3.50',
    category: MenuCategory.DRINKS,
    imageUrl: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'd2',
    name: 'Classic Margarita',
    description: 'Our signature blend of tequila, lime juice, and agave. Served on the rocks with salt.',
    price: '$9.00',
    category: MenuCategory.DRINKS,
    imageUrl: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'd3',
    name: 'Jarritos & Mexican Coke',
    description: 'Assorted flavors of traditional Mexican sodas.',
    price: '$3.00',
    category: MenuCategory.DRINKS,
    imageUrl: 'https://images.unsplash.com/photo-1588147775551-3251e06fa9d8?auto=format&fit=crop&w=600&q=80'
  }, ,
  {
    id: 'ds1',
    name: 'Churros Con Chocolate',
    description: 'Golden fried pastry dough dusted with cinnamon sugar, served with warm chocolate dipping sauce.',
    price: '$6.99',
    category: MenuCategory.DESSERTS,
    imageUrl: 'https://images.unsplash.com/photo-1561347981-969c80cf4463?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'ds2',
    name: 'Authentic Tres Leches',
    description: 'Spongy cake soaked in three kinds of milk, topped with whipped cream and fresh strawberries.',
    price: '$7.50',
    category: MenuCategory.DESSERTS,
    imageUrl: 'https://images.unsplash.com/photo-1543508282-5c1f427f023f?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'ds3',
    name: 'Traditional Caramel Flan',
    description: 'Creamy vanilla custard topped with a sweet caramel glaze.',
    price: '$5.99',
    category: MenuCategory.DESSERTS,
    imageUrl: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=600&q=80'
  }
];

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: 'g1', url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80', caption: 'Signature Tacos', category: 'Food' },
  { id: 'g2', url: 'https://images.unsplash.com/photo-1512838243191-e81e8f66f1fd?auto=format&fit=crop&w=800&q=80', caption: 'Fresh Fish Tacos', category: 'Food' },
  { id: 'g3', url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80', caption: 'Our Warm Dining Room', category: 'Ambiance' },
  { id: 'g4', url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80', caption: 'Freshly Prepared Meals', category: 'Food' },
  { id: 'g5', url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80', caption: 'Cozy Atmosphere', category: 'Ambiance' },
  { id: 'g6', url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80', caption: 'Happy Customers Sharing a Meal', category: 'Customers' },
  { id: 'g7', url: 'https://images.unsplash.com/photo-1530243627473-b31c17242d76?auto=format&fit=crop&w=800&q=80', caption: 'Family Dinner Night', category: 'Customers' },
  { id: 'g8', url: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80', caption: 'Refreshing Cocktails', category: 'Food' },
];
