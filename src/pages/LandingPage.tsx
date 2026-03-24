import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { 
  ChefHat, 
  ArrowRight, 
  Sparkles, 
  QrCode, 
  Smartphone, 
  Monitor, 
  BarChart3,
  Check,
  Globe,
  Zap,
  Clock,
  Shield,
  Star,
  Menu,
  X
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface LandingPageProps {
  onAdminClick: () => void;
}

const features = [
  {
    icon: QrCode,
    title: 'Dinamik QR Menü',
    description: 'Anında güncellenebilen, sınırsız ürün özellikleri ile şık dijital menü.',
    color: 'from-orange-500 to-amber-500'
  },
  {
    icon: Smartphone,
    title: 'Masadan Sipariş',
    description: 'Müşterileriniz garson beklemeden kendi telefonlarından sipariş verir.',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Monitor,
    title: 'Canlı Mutfak Ekranı',
    description: 'Siparişler anında mutfağa düşer, gerçek zamanlı takip edilir.',
    color: 'from-green-500 to-emerald-500'
  },
  {
    icon: BarChart3,
    title: 'Satış Analizi',
    description: 'Hangi ürün ne kadar satıyor? Detaylı raporlarla büyüyün.',
    color: 'from-purple-500 to-pink-500'
  }
];

const steps = [
  {
    number: '01',
    title: 'Menü Yükleyin',
    description: 'AI ile saniyeler içinde menünüzü oluşturun veya manuel ekleyin.',
    icon: '🍽️'
  },
  {
    number: '02',
    title: 'QR Kodu Yazdırın',
    description: 'Her masa için özel QR kodları indirin ve masalara yerleştirin.',
    icon: '📱'
  },
  {
    number: '03',
    title: 'Sipariş Alın',
    description: 'Müşteriler menüyü görür, sipariş verir, mutfak anında görür.',
    icon: '🚀'
  }
];

const plans = [
  {
    name: 'Başlangıç',
    price: '0',
    description: 'Küçük kafe ve büfeler için',
    features: ['5 Masa', '30 Ürün', 'Temel QR Menü', 'E-posta Desteği'],
    popular: false
  },
  {
    name: 'Standart',
    price: '299',
    description: 'Sipariş almak isteyenler için',
    features: ['20 Masa', 'Sınırsız Ürün', 'Masadan Sipariş', 'Mutfak Ekranı', 'Temel Analitik', '7/24 Destek'],
    popular: true
  },
  {
    name: 'Profesyonel',
    price: '599',
    description: 'Büyüyen işletmeler için',
    features: ['Sınırsız Masa', 'Sınırsız Ürün', 'Garson Çağırma', 'Gelişmiş Raporlama', 'Çoklu Dil', 'API Erişimi'],
    popular: false
  }
];

const additionalFeatures = [
  { icon: Zap, title: 'Anında Kurulum', desc: 'Donanım gerektirmez' },
  { icon: Clock, title: '7/24 Destek', desc: 'Teknik destek' },
  { icon: Shield, title: 'Güvenli', desc: 'Banka düzeyinde güvenlik' },
  { icon: Globe, title: '5 Dil', desc: 'TR, EN, DE, FR, AR' }
];

export function LandingPage({ onAdminClick }: LandingPageProps) {
  const [showVideo, setShowVideo] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center">
                <ChefHat className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">MenuQR Pro</span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-slate-300 hover:text-white transition-colors">Özellikler</a>
              <a href="#how-it-works" className="text-slate-300 hover:text-white transition-colors">Nasıl Çalışır</a>
              <a href="#pricing" className="text-slate-300 hover:text-white transition-colors">Fiyatlandırma</a>
              <Button 
                onClick={onAdminClick}
                className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600"
              >
                Giriş Yap
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-slate-800 border-t border-slate-700 p-4"
          >
            <a href="#features" className="block py-2 text-slate-300">Özellikler</a>
            <a href="#how-it-works" className="block py-2 text-slate-300">Nasıl Çalışır</a>
            <a href="#pricing" className="block py-2 text-slate-300">Fiyatlandırma</a>
            <Button onClick={onAdminClick} className="w-full mt-4 bg-orange-500">Giriş Yap</Button>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/20 border border-orange-500/30 text-orange-400 text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                <span>5 Dil Desteği • İlk 5 Masa Ücretsiz</span>
              </div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
                Dijital Siparişin{' '}
                <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-400 bg-clip-text text-transparent">
                  Zarif Yolu
                </span>
              </h1>
              
              <p className="text-xl text-slate-300 mb-8 max-w-xl">
                QR menüsü, masadan sipariş ve mutfak ekranı bir arada. 
                Donanım maliyeti olmadan restoranınızı saniyeler içinde dijitale taşıyın.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  onClick={onAdminClick}
                  className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white px-8 py-6 text-lg font-semibold rounded-xl"
                >
                  Hemen Ücretsiz Başla
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => setShowVideo(true)}
                  className="border-slate-600 text-white hover:bg-slate-800 px-8 py-6 text-lg rounded-xl"
                >
                  Demo İzle
                </Button>
              </div>
              
              <p className="mt-6 text-slate-400 text-sm flex items-center gap-2">
                <Check className="w-4 h-4 text-green-500" />
                Kredi kartı gerekmez • Anında kurulum
              </p>
            </motion.div>

            {/* Phone Mockup */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <div className="relative mx-auto max-w-sm">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="bg-slate-800 rounded-[3rem] p-4 shadow-2xl border border-slate-700"
                >
                  <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-[2.5rem] p-6 aspect-[9/16]">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                          <ChefHat className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="text-white font-bold text-sm">Köşe Başı</p>
                          <p className="text-white/70 text-xs">Lezzetin adresi</p>
                        </div>
                      </div>
                      <QrCode className="w-6 h-6 text-white/70" />
                    </div>

                    <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
                      {['Başlangıçlar', 'Kebap', 'İçecekler'].map((cat, i) => (
                        <span key={cat} className={`px-3 py-1.5 rounded-full text-xs whitespace-nowrap ${
                          i === 0 ? 'bg-white text-orange-600' : 'bg-white/20 text-white'
                        }`}>
                          {cat}
                        </span>
                      ))}
                    </div>

                    <div className="space-y-3">
                      {[
                        { name: 'Adana Kebap', price: '₺180', time: '20 dk' },
                        { name: 'Mercimek Çorba', price: '₺60', time: '10 dk' },
                      ].map((item) => (
                        <div key={item.name} className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="text-white font-medium text-sm">{item.name}</p>
                              <p className="text-white/60 text-xs">⏱️ {item.time}</p>
                            </div>
                            <p className="text-amber-300 font-bold">{item.price}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 bg-white rounded-xl p-3 flex items-center justify-between">
                      <span className="text-slate-800 font-medium text-sm">🛒 2 ürün</span>
                      <span className="bg-orange-500 text-white px-4 py-1.5 rounded-lg text-sm font-medium">
                        Sepet ₺240
                      </span>
                    </div>
                  </div>
                </motion.div>

                {/* Floating Badges */}
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -top-4 -right-4 bg-green-500 text-white px-4 py-2 rounded-xl shadow-lg"
                >
                  <p className="text-xs font-medium">✅ Sipariş Alındı!</p>
                </motion.div>

                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity }}
                  className="absolute -bottom-4 -left-4 bg-white text-slate-800 px-4 py-3 rounded-xl shadow-lg"
                >
                  <div className="flex items-center gap-2">
                    <QrCode className="w-5 h-5 text-orange-600" />
                    <div>
                      <p className="text-xs font-medium">QR Tarandı</p>
                      <p className="text-[10px] text-slate-500">Masa 3</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Sür Olan Her Şey
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Tek bir ekrandan tüm restoranınızı modern ve hızlı bir şekilde yönetin.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-shadow border border-slate-100"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Additional Features */}
          <div className="bg-slate-900 rounded-3xl p-8 md:p-12">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {additionalFeatures.map((feat, index) => (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <feat.icon className="w-6 h-6 text-orange-400" />
                  </div>
                  <h4 className="text-white font-semibold mb-1">{feat.title}</h4>
                  <p className="text-slate-400 text-sm">{feat.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              3 Adımda Başlayın
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Kurulum yok, donanım yok. Dakikalar içinde restoranınız dijitale taşınır.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative"
              >
                <div className="bg-slate-50 rounded-3xl p-8 h-full border border-slate-100">
                  <div className="text-6xl mb-4">{step.icon}</div>
                  <span className="text-5xl font-bold text-slate-200">{step.number}</span>
                  <h3 className="text-2xl font-bold text-slate-900 mt-4 mb-3">{step.title}</h3>
                  <p className="text-slate-600">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Basit ve Şeffaf Fiyatlandırma
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Sürpriz komisyonlar yok. İşletmenizin boyutuna uygun planı seçin.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative rounded-3xl p-8 ${
                  plan.popular 
                    ? 'bg-slate-900 text-white shadow-2xl scale-105' 
                    : 'bg-white border border-slate-200'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-4 py-1.5 rounded-full text-sm font-medium flex items-center gap-1">
                      <Star className="w-4 h-4" />
                      EN ÇOK TERCİH EDİLEN
                    </span>
                  </div>
                )}

                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className={`text-sm mb-6 ${plan.popular ? 'text-slate-400' : 'text-slate-500'}`}>
                  {plan.description}
                </p>

                <div className="mb-8">
                  <span className="text-lg">₺</span>
                  <span className="text-5xl font-bold">{plan.price}</span>
                  <span className={`text-sm ${plan.popular ? 'text-slate-400' : 'text-slate-500'}`}>/ay</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-3">
                      <Check className={`w-5 h-5 ${plan.popular ? 'text-green-400' : 'text-green-500'}`} />
                      <span className={plan.popular ? 'text-slate-300' : 'text-slate-600'}>{feat}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  onClick={onAdminClick}
                  className={`w-full py-6 text-lg font-semibold rounded-xl ${
                    plan.popular 
                      ? 'bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600' 
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-900'
                  }`}
                >
                  {plan.price === '0' ? 'Ücretsiz Başla' : 'Hemen Başla'}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center">
                <ChefHat className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">MenuQR Pro</span>
            </div>
            <p className="text-slate-400 text-center">
              Restoranlar, kafeler ve yeni nesil temassız sipariş ve menü yönetim sistemi.
            </p>
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={onAdminClick} className="text-slate-400 hover:text-white">
                Giriş Yap
              </Button>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
            © 2024 MenuQR Pro. Tüm hakları saklıdır.
          </div>
        </div>
      </footer>

      {/* Video Dialog */}
      <Dialog open={showVideo} onOpenChange={setShowVideo}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>MenuQR Pro Demo</DialogTitle>
          </DialogHeader>
          <div className="aspect-video bg-slate-900 rounded-xl flex items-center justify-center">
            <p className="text-slate-400">Demo videosu yakında...</p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
