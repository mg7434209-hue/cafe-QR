import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { 
  Plus, 
  Search, 
  Trash2, 
  GripVertical,
  Flame,
  Leaf,
  Clock,
  Globe
} from 'lucide-react';
import { useMenuStore } from '@/store';
import { toast } from 'sonner';
import type { Language } from '@/types';

const languages: { code: Language; name: string; flag: string }[] = [
  { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
];

export function MenuManager() {
  const { categories, items, addCategory, deleteCategory, addItem, updateItem, deleteItem } = useMenuStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [activeLang, setActiveLang] = useState<Language>('tr');

  // Form states
  const [newCategoryName, setNewCategoryName] = useState<Record<Language, string>>({
    tr: '', en: '', de: '', fr: '', ar: ''
  });
  const [newItem, setNewItem] = useState({
    name: { tr: '', en: '', de: '', fr: '', ar: '' } as Record<Language, string>,
    description: { tr: '', en: '', de: '', fr: '', ar: '' } as Record<Language, string>,
    price: '',
    prepTime: '',
    isPopular: false,
    isVegetarian: false,
    isSpicy: false,
  });

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name[activeLang].toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory ? item.categoryId === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  const handleAddCategory = () => {
    if (!newCategoryName.tr) {
      toast.error('Kategori adı gereklidir');
      return;
    }
    addCategory({
      name: newCategoryName,
      icon: '🍽️',
      order: categories.length
    });
    setNewCategoryName({ tr: '', en: '', de: '', fr: '', ar: '' });
    toast.success('Kategori eklendi');
  };

  const handleAddItem = () => {
    if (!newItem.name.tr || !newItem.price || !selectedCategory) {
      toast.error('Ürün adı, fiyat ve kategori gereklidir');
      return;
    }
    addItem({
      categoryId: selectedCategory,
      name: newItem.name,
      description: newItem.description,
      price: parseFloat(newItem.price),
      prepTime: parseInt(newItem.prepTime) || 10,
      isPopular: newItem.isPopular,
      isVegetarian: newItem.isVegetarian,
      isSpicy: newItem.isSpicy,
      isAvailable: true
    });
    setNewItem({
      name: { tr: '', en: '', de: '', fr: '', ar: '' },
      description: { tr: '', en: '', de: '', fr: '', ar: '' },
      price: '',
      prepTime: '',
      isPopular: false,
      isVegetarian: false,
      isSpicy: false,
    });
    toast.success('Ürün eklendi');
  };

  const handleDeleteItem = (id: string) => {
    deleteItem(id);
    toast.success('Ürün silindi');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Menü Yönetimi</h2>
          <p className="text-slate-500">5 dilde menünüzü yönetin</p>
        </div>
        <div className="flex items-center gap-2">
          <Globe className="w-5 h-5 text-slate-400" />
          <select
            value={activeLang}
            onChange={(e) => setActiveLang(e.target.value as Language)}
            className="border rounded-lg px-3 py-2 text-sm"
          >
            {languages.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.flag} {lang.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-slate-500 text-sm">Kategori</p>
            <p className="text-2xl font-bold">{categories.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-slate-500 text-sm">Ürün</p>
            <p className="text-2xl font-bold">{items.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-slate-500 text-sm">Aktif</p>
            <p className="text-2xl font-bold">{items.filter(i => i.isAvailable).length}</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="items" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="items">Ürünler</TabsTrigger>
          <TabsTrigger value="categories">Kategoriler</TabsTrigger>
        </TabsList>

        {/* Items Tab */}
        <TabsContent value="items" className="space-y-4">
          {/* Filters & Add */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Ürün ara..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={selectedCategory || ''}
              onChange={(e) => setSelectedCategory(e.target.value || null)}
              className="border rounded-lg px-3 py-2"
            >
              <option value="">Tüm Kategoriler</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.icon} {cat.name[activeLang]}
                </option>
              ))}
            </select>
            
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-orange-500 to-amber-500">
                  <Plus className="w-4 h-4 mr-2" />
                  Ürün Ekle
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Yeni Ürün Ekle</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label>Kategori</Label>
                    <select
                      value={selectedCategory || ''}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    >
                      <option value="">Kategori seçin</option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.icon} {cat.name[activeLang]}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Multi-language names */}
                  <div className="space-y-2">
                    <Label>Ürün Adı (Tüm Diller)</Label>
                    <div className="grid gap-2">
                      {languages.map((lang) => (
                        <div key={lang.code} className="flex items-center gap-2">
                          <span className="text-lg">{lang.flag}</span>
                          <Input
                            placeholder={lang.name}
                            value={newItem.name[lang.code]}
                            onChange={(e) => setNewItem({
                              ...newItem,
                              name: { ...newItem.name, [lang.code]: e.target.value }
                            })}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Multi-language descriptions */}
                  <div className="space-y-2">
                    <Label>Açıklama (Tüm Diller)</Label>
                    <div className="grid gap-2">
                      {languages.map((lang) => (
                        <div key={lang.code} className="flex items-center gap-2">
                          <span className="text-lg">{lang.flag}</span>
                          <Input
                            placeholder={lang.name}
                            value={newItem.description[lang.code]}
                            onChange={(e) => setNewItem({
                              ...newItem,
                              description: { ...newItem.description, [lang.code]: e.target.value }
                            })}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Fiyat (₺)</Label>
                      <Input
                        type="number"
                        placeholder="0.00"
                        value={newItem.price}
                        onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>Hazırlama Süresi (dk)</Label>
                      <Input
                        type="number"
                        placeholder="10"
                        value={newItem.prepTime}
                        onChange={(e) => setNewItem({ ...newItem, prepTime: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <Switch
                        checked={newItem.isPopular}
                        onCheckedChange={(checked) => setNewItem({ ...newItem, isPopular: checked })}
                      />
                      <span className="text-sm">Popüler</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <Switch
                        checked={newItem.isVegetarian}
                        onCheckedChange={(checked) => setNewItem({ ...newItem, isVegetarian: checked })}
                      />
                      <span className="text-sm">Vejetaryen</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <Switch
                        checked={newItem.isSpicy}
                        onCheckedChange={(checked) => setNewItem({ ...newItem, isSpicy: checked })}
                      />
                      <span className="text-sm">Acılı</span>
                    </label>
                  </div>

                  <Button onClick={handleAddItem} className="w-full bg-gradient-to-r from-orange-500 to-amber-500">
                    Ürün Ekle
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Items List */}
          <div className="grid gap-4">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-xl p-4 border border-slate-200 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold text-lg">{item.name[activeLang]}</h3>
                      {item.isPopular && (
                        <Badge className="bg-gradient-to-r from-orange-500 to-amber-500">
                          <Flame className="w-3 h-3 mr-1" />
                          Popüler
                        </Badge>
                      )}
                      {item.isVegetarian && (
                        <Badge variant="outline" className="border-green-500 text-green-600">
                          <Leaf className="w-3 h-3 mr-1" />
                          Vejetaryen
                        </Badge>
                      )}
                      {item.isSpicy && (
                        <Badge variant="outline" className="border-red-500 text-red-600">
                          <Flame className="w-3 h-3 mr-1" />
                          Acılı
                        </Badge>
                      )}
                    </div>
                    <p className="text-slate-500 text-sm mt-1">{item.description[activeLang]}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-slate-400">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {item.prepTime} dk
                      </span>
                      <span className="text-orange-600 font-bold text-lg">₺{item.price}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={item.isAvailable}
                      onCheckedChange={(checked) => updateItem(item.id, { isAvailable: checked })}
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteItem(item.id)}
                      className="text-red-500 hover:text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        {/* Categories Tab */}
        <TabsContent value="categories" className="space-y-4">
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-orange-500 to-amber-500">
                <Plus className="w-4 h-4 mr-2" />
                Kategori Ekle
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Yeni Kategori Ekle</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Kategori Adı (Tüm Diller)</Label>
                  <div className="grid gap-2">
                    {languages.map((lang) => (
                      <div key={lang.code} className="flex items-center gap-2">
                        <span className="text-lg">{lang.flag}</span>
                        <Input
                          placeholder={lang.name}
                          value={newCategoryName[lang.code]}
                          onChange={(e) => setNewCategoryName({
                            ...newCategoryName,
                            [lang.code]: e.target.value
                          })}
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <Button onClick={handleAddCategory} className="w-full bg-gradient-to-r from-orange-500 to-amber-500">
                  Kategori Ekle
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          <div className="grid gap-4">
            {categories.map((category) => (
              <div
                key={category.id}
                className="bg-white rounded-xl p-4 border border-slate-200 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <GripVertical className="w-5 h-5 text-slate-400 cursor-move" />
                  <span className="text-2xl">{category.icon}</span>
                  <div>
                    <p className="font-semibold">{category.name[activeLang]}</p>
                    <p className="text-sm text-slate-500">
                      {items.filter(i => i.categoryId === category.id).length} ürün
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    deleteCategory(category.id);
                    toast.success('Kategori silindi');
                  }}
                  className="text-red-500 hover:text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
