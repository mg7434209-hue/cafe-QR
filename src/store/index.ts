import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { 
  User, 
  MenuItem, 
  MenuCategory, 
  Table, 
  Order, 
  WaiterCall,
  RestaurantSettings,
  Language 
} from '@/types';

// ==================== AUTH STORE ====================
interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (data: { email: string; password: string; name: string; restaurantName: string }) => Promise<boolean>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: async (email, password) => {
        // Mock login - gerçek uygulamada API çağrısı
        if (email === 'demo@menuqr.pro' && password === 'demo123') {
          set({
            user: {
              id: '1',
              email: 'demo@menuqr.pro',
              name: 'Demo Kullanıcı',
              restaurantName: 'Köşe Başı',
              plan: 'free',
              maxTables: 5,
              createdAt: new Date().toISOString()
            },
            isAuthenticated: true
          });
          return true;
        }
        return false;
      },
      logout: () => set({ user: null, isAuthenticated: false }),
      register: async (data) => {
        // Mock register
        set({
          user: {
            id: Date.now().toString(),
            email: data.email,
            name: data.name,
            restaurantName: data.restaurantName,
            plan: 'free',
            maxTables: 5,
            createdAt: new Date().toISOString()
          },
          isAuthenticated: true
        });
        return true;
      }
    }),
    { name: 'auth-storage' }
  )
);

// ==================== MENU STORE ====================
interface MenuState {
  categories: MenuCategory[];
  items: MenuItem[];
  selectedLanguage: Language;
  addCategory: (category: Omit<MenuCategory, 'id'>) => void;
  updateCategory: (id: string, category: Partial<MenuCategory>) => void;
  deleteCategory: (id: string) => void;
  addItem: (item: Omit<MenuItem, 'id'>) => void;
  updateItem: (id: string, item: Partial<MenuItem>) => void;
  deleteItem: (id: string) => void;
  setLanguage: (lang: Language) => void;
  reorderCategories: (categories: MenuCategory[]) => void;
}

const defaultCategories: MenuCategory[] = [
  { id: '1', name: { tr: 'Başlangıçlar', en: 'Starters', de: 'Vorspeisen', fr: 'Entrées', ar: 'المقبلات' }, icon: '🥗', order: 0 },
  { id: '2', name: { tr: 'Ana Yemekler', en: 'Main Courses', de: 'Hauptgerichte', fr: 'Plats Principaux', ar: 'الأطباق الرئيسية' }, icon: '🍖', order: 1 },
  { id: '3', name: { tr: 'İçecekler', en: 'Beverages', de: 'Getränke', fr: 'Boissons', ar: 'المشروبات' }, icon: '🥤', order: 2 },
  { id: '4', name: { tr: 'Tatlılar', en: 'Desserts', de: 'Desserts', fr: 'Desserts', ar: 'الحلويات' }, icon: '🍰', order: 3 },
];

const defaultItems: MenuItem[] = [
  {
    id: '1',
    categoryId: '1',
    name: { tr: 'Mercimek Çorbası', en: 'Lentil Soup', de: 'Linsensuppe', fr: 'Soupe de Lentilles', ar: 'شوربة العدس' },
    description: { 
      tr: 'Kırmızı mercimek, soğan, havuç', 
      en: 'Red lentils, onion, carrot',
      de: 'Rote Linsen, Zwiebel, Karotte',
      fr: 'Lentilles rouges, oignon, carotte',
      ar: 'عدس أحمر، بصل، جزر'
    },
    price: 60,
    prepTime: 10,
    isPopular: true,
    isVegetarian: true,
    isSpicy: false,
    isAvailable: true
  },
  {
    id: '2',
    categoryId: '2',
    name: { tr: 'Adana Kebap', en: 'Adana Kebab', de: 'Adana Kebab', fr: 'Kebab Adana', ar: 'كباب أضنة' },
    description: { 
      tr: 'Özel baharatlı kıyma, közlenmiş domates',
      en: 'Spiced minced meat, roasted tomatoes',
      de: 'Gewürztes Hackfleisch, geröstete Tomaten',
      fr: 'Viande hachée épicée, tomates rôties',
      ar: 'لحم مفروم متبل، طماطم محمصة'
    },
    price: 180,
    prepTime: 20,
    isPopular: true,
    isVegetarian: false,
    isSpicy: true,
    isAvailable: true
  },
  {
    id: '3',
    categoryId: '3',
    name: { tr: 'Ayran', en: 'Ayran', de: 'Ayran', fr: 'Ayran', ar: 'عيران' },
    description: { 
      tr: 'Ev yapımı ayran',
      en: 'Homemade ayran',
      de: 'Hausgemachter Ayran',
      fr: 'Ayran fait maison',
      ar: 'عيران منزلي'
    },
    price: 25,
    prepTime: 2,
    isPopular: true,
    isVegetarian: true,
    isSpicy: false,
    isAvailable: true
  }
];

export const useMenuStore = create<MenuState>()(
  persist(
    (set) => ({
      categories: defaultCategories,
      items: defaultItems,
      selectedLanguage: 'tr',
      addCategory: (category) => set((state) => ({
        categories: [...state.categories, { ...category, id: Date.now().toString() }]
      })),
      updateCategory: (id, category) => set((state) => ({
        categories: state.categories.map((c) => c.id === id ? { ...c, ...category } : c)
      })),
      deleteCategory: (id) => set((state) => ({
        categories: state.categories.filter((c) => c.id !== id),
        items: state.items.filter((i) => i.categoryId !== id)
      })),
      addItem: (item) => set((state) => ({
        items: [...state.items, { ...item, id: Date.now().toString() }]
      })),
      updateItem: (id, item) => set((state) => ({
        items: state.items.map((i) => i.id === id ? { ...i, ...item } : i)
      })),
      deleteItem: (id) => set((state) => ({
        items: state.items.filter((i) => i.id !== id)
      })),
      setLanguage: (lang) => set({ selectedLanguage: lang }),
      reorderCategories: (categories) => set({ categories })
    }),
    { name: 'menu-storage' }
  )
);

// ==================== TABLE STORE ====================
interface TableState {
  tables: Table[];
  addTable: (name: string) => void;
  updateTable: (id: string, updates: Partial<Table>) => void;
  deleteTable: (id: string) => void;
  generateQRCode: (tableId: string) => string;
}

const generateDefaultTables = (count: number): Table[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: `table-${i + 1}`,
    number: i + 1,
    name: `Masa ${i + 1}`,
    qrCode: `https://menuqr.pro/m/${i + 1}`,
    isActive: true
  }));
};

export const useTableStore = create<TableState>()(
  persist(
    (set, get) => ({
      tables: generateDefaultTables(5),
      addTable: (name) => {
        const newTable: Table = {
          id: Date.now().toString(),
          number: get().tables.length + 1,
          name,
          qrCode: `https://menuqr.pro/m/${get().tables.length + 1}`,
          isActive: true
        };
        set((state) => ({ tables: [...state.tables, newTable] }));
      },
      updateTable: (id, updates) => set((state) => ({
        tables: state.tables.map((t) => t.id === id ? { ...t, ...updates } : t)
      })),
      deleteTable: (id) => set((state) => ({
        tables: state.tables.filter((t) => t.id !== id)
      })),
      generateQRCode: (tableId) => {
        const table = get().tables.find((t) => t.id === tableId);
        return table ? table.qrCode : '';
      }
    }),
    { name: 'table-storage' }
  )
);

// ==================== ORDER STORE ====================
interface OrderState {
  orders: Order[];
  currentOrder: Order | null;
  addOrder: (order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateOrderStatus: (id: string, status: Order['status']) => void;
  getOrdersByTable: (tableId: string) => Order[];
  getActiveOrders: () => Order[];
  clearCurrentOrder: () => void;
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: [],
      currentOrder: null,
      addOrder: (order) => {
        const newOrder: Order = {
          ...order,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        set((state) => ({ 
          orders: [...state.orders, newOrder],
          currentOrder: newOrder
        }));
      },
      updateOrderStatus: (id, status) => set((state) => ({
        orders: state.orders.map((o) => 
          o.id === id ? { ...o, status, updatedAt: new Date().toISOString() } : o
        )
      })),
      getOrdersByTable: (tableId) => {
        return get().orders.filter((o) => o.tableId === tableId);
      },
      getActiveOrders: () => {
        return get().orders.filter((o) => 
          ['pending', 'preparing', 'ready'].includes(o.status)
        );
      },
      clearCurrentOrder: () => set({ currentOrder: null })
    }),
    { name: 'order-storage' }
  )
);

// ==================== WAITER CALL STORE ====================
interface WaiterCallState {
  calls: WaiterCall[];
  addCall: (tableId: string, tableNumber: number, type: WaiterCall['type']) => void;
  completeCall: (id: string) => void;
  getPendingCalls: () => WaiterCall[];
}

export const useWaiterCallStore = create<WaiterCallState>()(
  persist(
    (set, get) => ({
      calls: [],
      addCall: (tableId, tableNumber, type) => {
        const newCall: WaiterCall = {
          id: Date.now().toString(),
          tableId,
          tableNumber,
          type,
          status: 'pending',
          createdAt: new Date().toISOString()
        };
        set((state) => ({ calls: [...state.calls, newCall] }));
      },
      completeCall: (id) => set((state) => ({
        calls: state.calls.map((c) => 
          c.id === id ? { ...c, status: 'completed' } : c
        )
      })),
      getPendingCalls: () => {
        return get().calls.filter((c) => c.status === 'pending');
      }
    }),
    { name: 'waiter-call-storage' }
  )
);

// ==================== SETTINGS STORE ====================
interface SettingsState {
  settings: RestaurantSettings;
  updateSettings: (settings: Partial<RestaurantSettings>) => void;
}

const defaultSettings: RestaurantSettings = {
  name: 'Köşe Başı',
  address: 'Atatürk Cad. No:123, İstanbul',
  phone: '+90 212 555 12 34',
  email: 'info@kosebasi.com',
  workingHours: { open: '10:00', close: '22:00' },
  currency: '₺',
  languages: ['tr', 'en', 'de', 'fr', 'ar'],
  theme: {
    primaryColor: '#f97316',
    secondaryColor: '#f59e0b'
  }
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      settings: defaultSettings,
      updateSettings: (newSettings) => set((state) => ({
        settings: { ...state.settings, ...newSettings }
      }))
    }),
    { name: 'settings-storage' }
  )
);
