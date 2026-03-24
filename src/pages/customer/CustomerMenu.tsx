import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  ChefHat, 
  ShoppingCart, 
  Minus, 
  Plus, 
  Bell,
  Receipt,
  Droplets,
  Check,
  Clock,
  Flame,
  Leaf
} from 'lucide-react';
import { useMenuStore, useOrderStore, useTableStore, useWaiterCallStore, useSettingsStore } from '@/store';
import { toast } from 'sonner';
import type { Language, MenuItem } from '@/types';

interface CustomerMenuProps {
  tableId: string;
}

const languages: { code: Language; name: string; flag: string }[] = [
  { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
];

export function CustomerMenu({ tableId }: CustomerMenuProps) {
  const { categories, items, selectedLanguage, setLanguage } = useMenuStore();
  const { addOrder } = useOrderStore();
  const { tables } = useTableStore();
  const { addCall } = useWaiterCallStore();
  const { settings } = useSettingsStore();
  
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [cart, setCart] = useState<{ item: MenuItem; quantity: number; notes?: string }[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [showOrderSuccess, setShowOrderSuccess] = useState(false);
  const [showWaiterDialog, setShowWaiterDialog] = useState(false);

  const table = tables.find(t => t.id === tableId) || tables.find(t => t.number === parseInt(tableId)) || tables[0];

  const filteredItems = activeCategory 
    ? items.filter(item => item.categoryId === activeCategory && item.isAvailable)
    : items.filter(item => item.isAvailable);

  const cartTotal = cart.reduce((sum, { item, quantity }) => sum + item.price * quantity, 0);
  const cartCount = cart.reduce((sum, { quantity }) => sum + quantity, 0);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(c => c.item.id === item.id);
      if (existing) {
        return prev.map(c => c.item.id === item.id ? { ...c, quantity: c.quantity + 1 } : c);
      }
      return [...prev, { item, quantity: 1 }];
    });
    toast.success(`${item.name[selectedLanguage]} sepete eklendi`);
  };

  const updateQuantity = (itemId: string, delta: number) => {
    setCart(prev => prev.map(c => {
      if (c.item.id === itemId) {
        const newQty = Math.max(0, c.quantity + delta);
        return { ...c, quantity: newQty };
      }
      return c;
    }).filter(c => c.quantity > 0));
  };

  const handlePlaceOrder = () => {
    if (cart.length === 0) return;
    
    addOrder({
      tableId: table.id,
      tableNumber: table.number,
      items: cart.map(({ item, quantity, notes }) => ({
        id: Date.now().toString() + Math.random(),
        menuItemId: item.id,
        name: item.name,
        quantity,
        price: item.price,
        notes
      })),
      status: 'pending',
      total: cartTotal
    });
    
    setCart([]);
    setShowCart(false);
    setShowOrderSuccess(true);
  };

  const handleCallWaiter = (type: 'call' | 'bill' | 'water' | 'napkin') => {
    addCall(table.id, table.number, type);
    setShowWaiterDialog(false);
    const messages: Record<typeof type, string> = {
      call: 'Garson çağrıldı!',
      bill: 'Hesap istendi!',
      water: 'Su istendi!',
      napkin: 'Peçete istendi!'
    };
    toast.success(messages[type]);
  };

  const t = (key: string) => {
    const translations: Record<Language, Record<string, string>> = {
      tr: { menu: 'Menü', cart: 'Sepet', order: 'Sipariş Ver', add: 'Ekle', popular: 'Popüler', vegetarian: 'Vejetaryen', spicy: 'Acılı', prepTime: 'dk' },
      en: { menu: 'Menu', cart: 'Cart', order: 'Place Order', add: 'Add', popular: 'Popular', vegetarian: 'Vegetarian', spicy: 'Spicy', prepTime: 'min' },
      de: { menu: 'Menü', cart: 'Warenkorb', order: 'Bestellen', add: 'Hinzufügen', popular: 'Beliebt', vegetarian: 'Vegetarisch', spicy: 'Scharf', prepTime: 'Min' },
      fr: { menu: 'Menu', cart: 'Panier', order: 'Commander', add: 'Ajouter', popular: 'Populaire', vegetarian: 'Végétarien', spicy: 'Épicé', prepTime: 'min' },
      ar: { menu: 'القائمة', cart: 'السلة', order: 'اطلب', add: 'أضف', popular: 'شائع', vegetarian: 'نباتي', spicy: 'حار', prepTime: 'د' },
    };
    return translations[selectedLanguage][key] || key;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center">
              <ChefHat className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-slate-900">{settings.name}</h1>
              <p className="text-xs text-slate-500">Masa {table.number}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Language Selector */}
            <select
              value={selectedLanguage}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="bg-slate-100 border-0 rounded-lg px-2 py-1.5 text-sm"
            >
              {languages.filter(l => settings.languages.includes(l.code)).map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.flag}
                </option>
              ))}
            </select>

            {/* Cart Button */}
            <button
              onClick={() => setShowCart(true)}
              className="relative p-2 bg-orange-100 rounded-lg"
            >
              <ShoppingCart className="w-5 h-5 text-orange-600" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 text-white text-xs rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Category Scroll */}
        <ScrollArea className="w-full whitespace-nowrap border-t border-slate-100">
          <div className="flex gap-2 p-3">
            <button
              onClick={() => setActiveCategory(null)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === null
                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {t('menu')}
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat.id
                    ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                <span className="mr-1">{cat.icon}</span>
                {cat.name[selectedLanguage]}
              </button>
            ))}
          </div>
        </ScrollArea>
      </header>

      {/* Menu Items */}
      <main className="p-4 pb-32">
        <div className="grid gap-4">
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl p-4 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <h3 className="font-semibold text-lg">{item.name[selectedLanguage]}</h3>
                    {item.isPopular && (
                      <Badge className="bg-gradient-to-r from-orange-500 to-amber-500">
                        <Flame className="w-3 h-3 mr-1" />
                        {t('popular')}
                      </Badge>
                    )}
                  </div>
                  <p className="text-slate-500 text-sm">{item.description[selectedLanguage]}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="flex items-center gap-1 text-sm text-slate-400">
                      <Clock className="w-4 h-4" />
                      {item.prepTime} {t('prepTime')}
                    </span>
                    {item.isVegetarian && (
                      <Badge variant="outline" className="border-green-500 text-green-600 text-xs">
                        <Leaf className="w-3 h-3 mr-1" />
                        {t('vegetarian')}
                      </Badge>
                    )}
                  </div>
                  <p className="text-xl font-bold text-orange-600 mt-2">₺{item.price}</p>
                </div>
                <Button
                  onClick={() => addToCart(item)}
                  className="bg-gradient-to-r from-orange-500 to-amber-500"
                >
                  {t('add')}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4">
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => setShowWaiterDialog(true)}
            className="flex-1"
          >
            <Bell className="w-4 h-4 mr-2" />
            Garson
          </Button>
          <Button
            onClick={() => setShowCart(true)}
            className="flex-[2] bg-gradient-to-r from-orange-500 to-amber-500"
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            {t('cart')} ({cartCount}) • ₺{cartTotal}
          </Button>
        </div>
      </div>

      {/* Cart Sheet */}
      <Sheet open={showCart} onOpenChange={setShowCart}>
        <SheetContent className="w-full sm:max-w-md">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <ShoppingCart className="w-5 h-5" />
              {t('cart')}
            </SheetTitle>
          </SheetHeader>
          
          <div className="mt-6 flex-1 overflow-auto">
            {cart.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingCart className="w-16 h-16 text-slate-200 mx-auto mb-4" />
                <p className="text-slate-500">Sepetiniz boş</p>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map(({ item, quantity }) => (
                  <div key={item.id} className="flex items-center gap-4 bg-slate-50 p-4 rounded-xl">
                    <div className="flex-1">
                      <p className="font-medium">{item.name[selectedLanguage]}</p>
                      <p className="text-orange-600 font-bold">₺{item.price * quantity}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-medium">{quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {cart.length > 0 && (
            <SheetFooter className="mt-6">
              <div className="w-full space-y-4">
                <div className="flex items-center justify-between text-lg font-bold">
                  <span>Toplam</span>
                  <span className="text-orange-600">₺{cartTotal}</span>
                </div>
                <Button 
                  onClick={handlePlaceOrder}
                  className="w-full bg-gradient-to-r from-orange-500 to-amber-500 py-6"
                >
                  {t('order')}
                </Button>
              </div>
            </SheetFooter>
          )}
        </SheetContent>
      </Sheet>

      {/* Waiter Dialog */}
      <Dialog open={showWaiterDialog} onOpenChange={setShowWaiterDialog}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Garson Çağır</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              onClick={() => handleCallWaiter('call')}
              className="h-auto py-6 flex flex-col items-center gap-2"
            >
              <Bell className="w-6 h-6" />
              <span>Garson Çağır</span>
            </Button>
            <Button
              variant="outline"
              onClick={() => handleCallWaiter('bill')}
              className="h-auto py-6 flex flex-col items-center gap-2"
            >
              <Receipt className="w-6 h-6" />
              <span>Hesap İste</span>
            </Button>
            <Button
              variant="outline"
              onClick={() => handleCallWaiter('water')}
              className="h-auto py-6 flex flex-col items-center gap-2"
            >
              <Droplets className="w-6 h-6" />
              <span>Su İste</span>
            </Button>
            <Button
              variant="outline"
              onClick={() => handleCallWaiter('napkin')}
              className="h-auto py-6 flex flex-col items-center gap-2"
            >
              <span className="text-2xl">🧻</span>
              <span>Peçete</span>
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Order Success Dialog */}
      <Dialog open={showOrderSuccess} onOpenChange={setShowOrderSuccess}>
        <DialogContent className="max-w-sm text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-10 h-10 text-green-600" />
          </div>
          <DialogHeader>
            <DialogTitle className="text-2xl">Siparişiniz Alındı!</DialogTitle>
          </DialogHeader>
          <p className="text-slate-500 mb-4">
            Siparişiniz mutfağa iletildi. Hazır olduğunda size haber vereceğiz.
          </p>
          <Button 
            onClick={() => setShowOrderSuccess(false)}
            className="w-full bg-gradient-to-r from-orange-500 to-amber-500"
          >
            Tamam
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
