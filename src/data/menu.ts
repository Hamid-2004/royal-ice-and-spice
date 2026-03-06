export type MenuCategoryId =
  | "bbq"
  | "chinese"
  | "burgers"
  | "steaks"
  | "sandwiches"
  | "desserts"
  | "drinks";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategoryId;
  imageUrl: string;
  featured?: boolean;
};

export const menuItems: MenuItem[] = [
  {
    id: "masala-broast",
    name: "Masala Broast",
    description: "Crispy, spiced broast served with fries, coleslaw and garlic mayo.",
    price: 890,
    category: "bbq",
    imageUrl:
      "https://images.unsplash.com/photo-1608038509085-8a492771f7a3?auto=format&fit=crop&w=1200&q=80",
    featured: true
  },
  {
    id: "bbq-platter",
    name: "BBQ Platter",
    description:
      "Assorted seekh kabab, malai boti, tikka and reshmi kabab served with naan and chutneys.",
    price: 2150,
    category: "bbq",
    imageUrl:
      "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=1200&q=80",
    featured: true
  },
  {
    id: "chicken-shashlik-rice",
    name: "Chicken Shashlik with Rice",
    description:
      "Smoky chicken skewers tossed in tangy sauce, served with vegetable fried rice.",
    price: 1290,
    category: "chinese",
    imageUrl:
      "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=1200&q=80",
    featured: true
  },
  {
    id: "chicken-jalfrezi-rice",
    name: "Chicken Jalfrezi with Rice",
    description: "Stir-fried chicken with peppers in a spicy gravy, served with steamed rice.",
    price: 1180,
    category: "chinese",
    imageUrl:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "zinger-burger",
    name: "Zinger Burger",
    description:
      "Crispy fried chicken fillet, iceberg lettuce and special sauce in a toasted bun.",
    price: 790,
    category: "burgers",
    imageUrl:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80",
    featured: true
  },
  {
    id: "club-sandwich",
    name: "Club Sandwich",
    description:
      "Triple-decker sandwich with chicken, fried egg, cheese and vegetables, served with fries.",
    price: 920,
    category: "sandwiches",
    imageUrl:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80",
    featured: true
  },
  {
    id: "mushroom-chicken-steak",
    name: "Mushroom Chicken Steak",
    description: "Grilled chicken fillet topped with creamy mushroom sauce, served with sides.",
    price: 1680,
    category: "steaks",
    imageUrl:
      "https://images.unsplash.com/photo-1604908176997-1251884b08a3?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "kunafa-dessert",
    name: "Kunafa Dessert",
    description: "Warm arabic kunafa with sweet cheese and pistachios, served with sugar syrup.",
    price: 780,
    category: "desserts",
    imageUrl:
      "https://images.unsplash.com/photo-1607920591413-4ec007e70059?auto=format&fit=crop&w=1200&q=80",
    featured: true
  },
  {
    id: "blueberry-cheesecake",
    name: "Blueberry Cheesecake",
    description: "Baked cheesecake topped with a tangy blueberry compote.",
    price: 690,
    category: "desserts",
    imageUrl:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "falooda",
    name: "Royal Falooda",
    description:
      "Classic falooda with kulfi, vermicelli, basil seeds and rose syrup served chilled.",
    price: 550,
    category: "desserts",
    imageUrl:
      "https://images.unsplash.com/photo-1542444257-870d8a238c25?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "kitkat-shake",
    name: "KitKat Shake",
    description: "Creamy chocolate milkshake blended with KitKat and topped with whipped cream.",
    price: 590,
    category: "drinks",
    imageUrl:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80"
  }
];

export const categories: { id: MenuCategoryId; label: string }[] = [
  { id: "bbq", label: "BBQ" },
  { id: "chinese", label: "Chinese" },
  { id: "burgers", label: "Burgers" },
  { id: "steaks", label: "Steaks" },
  { id: "sandwiches", label: "Sandwiches" },
  { id: "desserts", label: "Desserts" },
  { id: "drinks", label: "Drinks" }
];

