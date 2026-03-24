import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';

import { 
  Store, 
  Clock, 
  Globe, 
  Palette, 
  Save,
  Star,
  Zap,
  Crown
} from 'lucide-react';
import { useSettingsStore, useAuthStore } from '@/store';
import { toast } from 'sonner';

const languages = [
  { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
];

export function Settings() {
  const { settings, updateSettings } = useSettingsStore();
  const { user } = useAuthStore();
  const [formData, setFormData] = useState(settings);

  const handleSave = () => {
    updateSettings(formData);
    toast.success('Ayarlar kaydedildi');
  };

  const planConfig = {
    free: { name: 'Ücretsiz', icon: Star, color: 'bg-slate-100 text-slate-600' },
    standard: { name: 'Standart', icon: Zap, color: 'bg-blue-100 text-blue-600' },
    professional: { name: 'Profesyonel', icon: Crown, color: 'bg-amber-100 text-amber-600' },
  };

  const currentPlan = planConfig[user?.plan || 'free'];
  const PlanIcon = currentPlan.icon;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Ayarlar</h2>
        <p className="text-slate-500">Restoranınızı yapılandırın</p>
      </div>

      {/* Plan Info */}
      <Card className="bg-gradient-to-r from-slate-900 to-slate-800 text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 ${currentPlan.color} rounded-xl flex items-center justify-center`}>
                <PlanIcon className="w-7 h-7" />
              </div>
              <div>
                <p className="text-sm text-slate-400">Mevcut Plan</p>
                <p className="text-2xl font-bold">{currentPlan.name}</p>
                <p className="text-sm text-slate-400">
                  {user?.plan === 'free' ? '5 Masa • 30 Ürün' : 
                   user?.plan === 'standard' ? '20 Masa • Sınırsız Ürün' : 
                   'Sınırsız Masa • Sınırsız Ürün'}
                </p>
              </div>
            </div>
            {user?.plan === 'free' && (
              <Button className="bg-gradient-to-r from-orange-500 to-amber-500">
                <Zap className="w-4 h-4 mr-2" />
                Yükselt
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="restaurant" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="restaurant">Restoran</TabsTrigger>
          <TabsTrigger value="hours">Çalışma Saatleri</TabsTrigger>
          <TabsTrigger value="languages">Diller</TabsTrigger>
          <TabsTrigger value="appearance">Görünüm</TabsTrigger>
        </TabsList>

        {/* Restaurant Settings */}
        <TabsContent value="restaurant" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Store className="w-5 h-5 text-orange-500" />
                Restoran Bilgileri
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Restoran Adı</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <Label>Adres</Label>
                <Input
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Telefon</Label>
                  <Input
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div>
                  <Label>E-posta</Label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Working Hours */}
        <TabsContent value="hours" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-orange-500" />
                Çalışma Saatleri
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Açılış Saati</Label>
                  <Input
                    type="time"
                    value={formData.workingHours.open}
                    onChange={(e) => setFormData({
                      ...formData,
                      workingHours: { ...formData.workingHours, open: e.target.value }
                    })}
                  />
                </div>
                <div>
                  <Label>Kapanış Saati</Label>
                  <Input
                    type="time"
                    value={formData.workingHours.close}
                    onChange={(e) => setFormData({
                      ...formData,
                      workingHours: { ...formData.workingHours, close: e.target.value }
                    })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Languages */}
        <TabsContent value="languages" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-orange-500" />
                Dil Ayarları
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-500 mb-4">
                Menünüzde görüntülenecek dilleri seçin
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {languages.map((lang) => {
                  const isEnabled = formData.languages.includes(lang.code as any);
                  return (
                    <div
                      key={lang.code}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        isEnabled 
                          ? 'border-orange-500 bg-orange-50' 
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                      onClick={() => {
                        const newLangs = isEnabled
                          ? formData.languages.filter(l => l !== lang.code)
                          : [...formData.languages, lang.code];
                        setFormData({ ...formData, languages: newLangs as any });
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{lang.flag}</span>
                        <span className="font-medium">{lang.name}</span>
                      </div>
                      {isEnabled && (
                        <Badge className="mt-2 bg-orange-500">Aktif</Badge>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Appearance */}
        <TabsContent value="appearance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="w-5 h-5 text-orange-500" />
                Görünüm
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Ana Renk</Label>
                  <div className="flex items-center gap-2 mt-1">
                    <input
                      type="color"
                      value={formData.theme.primaryColor}
                      onChange={(e) => setFormData({
                        ...formData,
                        theme: { ...formData.theme, primaryColor: e.target.value }
                      })}
                      className="w-12 h-12 rounded-lg cursor-pointer"
                    />
                    <span className="text-sm text-slate-500">{formData.theme.primaryColor}</span>
                  </div>
                </div>
                <div>
                  <Label>İkincil Renk</Label>
                  <div className="flex items-center gap-2 mt-1">
                    <input
                      type="color"
                      value={formData.theme.secondaryColor}
                      onChange={(e) => setFormData({
                        ...formData,
                        theme: { ...formData.theme, secondaryColor: e.target.value }
                      })}
                      className="w-12 h-12 rounded-lg cursor-pointer"
                    />
                    <span className="text-sm text-slate-500">{formData.theme.secondaryColor}</span>
                  </div>
                </div>
              </div>

              {/* Preview */}
              <div className="mt-6 p-6 rounded-xl" style={{ backgroundColor: formData.theme.primaryColor }}>
                <p className="text-white font-bold text-lg">Önizleme</p>
                <p className="text-white/80">Menünüz bu renklerle görünecek</p>
                <Button 
                  className="mt-4" 
                  style={{ backgroundColor: formData.theme.secondaryColor }}
                >
                  Örnek Buton
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Save Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Button 
          onClick={handleSave}
          className="w-full bg-gradient-to-r from-orange-500 to-amber-500 py-6 text-lg"
        >
          <Save className="w-5 h-5 mr-2" />
          Değişiklikleri Kaydet
        </Button>
      </motion.div>
    </div>
  );
}
