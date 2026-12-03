export type CategoryId = 'pizza' | 'burgers' | 'shawarma' | 'fried';

export type SizeKey = 'S' | 'M' | 'L';

export interface ProductPrices {
  base?: number;
  S?: number;
  M?: number;
  L?: number;
}

export interface MenuItem {
  id: string;
  name: string;
  cat: CategoryId;
  img: string;
  prices: ProductPrices;
  desc: string;
  isDeal?: boolean;
  included?: string[];
  available: boolean;
}

export interface CartItem {
  id: string;
  name: string;
  size: string;
  extras: string[];
  price: number;
  qty: number;
  img: string;
}

export type OrderStatus = 'New' | 'Preparing' | 'Out for Delivery' | 'Delivered' | 'Cancelled';

export interface OrderRecord {
  id: string;
  customer: string;
  phone: string;
  mode: 'delivery' | 'pickup';
  address: string;
  area: 'Canal Gardens' | 'Other Area';
  notes?: string;
  paymentMethod: string;
  itemsSummary: string;
  total: number;
  status: OrderStatus;
  createdAt: string;
}

export interface CustomerRecord {
  id: string;
  name: string;
  phone: string;
  ordersCount: number;
  area: string;
}

export interface DealOffer {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  active: boolean;
  productName: string;
}

export interface ReviewItem {
  quote: string;
  author: string;
}

export type CustomerPageId =
  | 'home'
  | 'menu'
  | 'product'
  | 'cart'
  | 'checkout'
  | 'confirmation'
  | 'login'
  | 'about'
  | 'contact';

export type AdminPageId = 'dashboard' | 'orders' | 'menu' | 'customers' | 'offers';
