export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescriptor: string;
  price: number;
  collection: string;
  category: string;
  mainImageUrl: string;
  isNew: boolean;
  isBestSeller: boolean;
  inStock: boolean;
  createdAt: Date;
  updatedAt: Date;
  createdByUserId: string | null;
};

export type ProductVariant = {
  id: string;
  productId: string;
  size: string;
  colorName: string;
  colorHex: string;
  imageUrl: string;
  stockQuantity: number;
  createdAt: Date;
  updatedAt: Date;
  createdByUserId: string | null;
};

export type CartItem = {
  id: string;
  variantId: string;
  quantity: number;
  createdAt: Date;
  updatedAt: Date;
  createdByUserId: string | null;
};

export type Review = {
  id: string;
  productId: string;
  rating: number;
  comment: string;
  createdAt: Date;
  updatedAt: Date;
  createdByUserId: string | null;
};

export type Order = {
  id: string;
  totalAmount: number;
  status: string;
  shippingAddress: string;
  contactEmail: string;
  createdAt: Date;
  updatedAt: Date;
  createdByUserId: string | null;
};

export type NewsletterSubscription = {
  id: string;
  email: string;
  consent: boolean;
  createdAt: Date;
  updatedAt: Date;
  createdByUserId: string | null;
};

export type FilterState = {
  search: string;
  collection: string;
  sizes: string[];
  colors: string[];
  priceRange: [number, number];
  sort: string;
  inStockOnly: boolean;
};

export type CartLine = {
  cartItem: CartItem;
  variant?: ProductVariant;
  product?: Product;
};
