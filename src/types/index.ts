// ==================== USER & AUTH ====================
export interface User {
  id: string;
  email: string;
  name: string;
  restaurantName: string;
  plan: 'free' | 'standard' | 'professional';
  maxTables: number;
  createdAt: string;
}

// ==================== MENU ====================
export interface MenuItem {
  id: string;
  categoryId: string;
  name: Record<Language, string>;
  description: Record<Language, string>;
  price: number;
  image?: string;
  prepTime: number; // minutes
  isPopular: boolean;
  isVegetarian: boolean;
  isSpicy: boolean;
  isAvailable: boolean;
}

export interface MenuCategory {
  id: string;
  name: Record<Language, string>;
  icon: string;
  order: number;
}

export type Language = 'tr' | 'en' | 'de' | 'fr' | 'ar';

// ==================== TABLES ====================
export interface Table {
  id: string;
  number: number;
  name: string;
  qrCode: string;
  isActive: boolean;
  currentOrder?: Order;
}

// ==================== ORDERS ====================
export interface OrderItem {
  id: string;
  menuItemId: string;
  name: Record<Language, string>;
  quantity: number;
  price: number;
  notes?: string;
}

export interface Order {
  id: string;
  tableId: string;
  tableNumber: number;
  items: OrderItem[];
  status: 'pending' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
  total: number;
  createdAt: string;
  updatedAt: string;
}

// ==================== CALL WAITER ====================
export interface WaiterCall {
  id: string;
  tableId: string;
  tableNumber: number;
  type: 'call' | 'bill' | 'water' | 'napkin';
  status: 'pending' | 'completed';
  createdAt: string;
}

// ==================== RESTAURANT SETTINGS ====================
export interface RestaurantSettings {
  name: string;
  logo?: string;
  address: string;
  phone: string;
  email: string;
  workingHours: {
    open: string;
    close: string;
  };
  currency: string;
  languages: Language[];
  theme: {
    primaryColor: string;
    secondaryColor: string;
  };
}

// ==================== STATS ====================
export interface DashboardStats {
  totalOrders: number;
  totalRevenue: number;
  activeTables: number;
  pendingOrders: number;
  popularItems: { name: string; count: number }[];
  dailyRevenue: { date: string; amount: number }[];
}
