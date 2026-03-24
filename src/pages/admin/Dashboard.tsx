import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  TrendingUp, 
  ShoppingCart, 
  Users, 
  Clock, 
  ChefHat,
  ArrowUpRight,
  ArrowDownRight,
  Star
} from 'lucide-react';
import { useOrderStore, useTableStore, useMenuStore, useAuthStore } from '@/store';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const statCards = [
  { 
    title: 'Toplam Sipariş', 
    icon: ShoppingCart, 
    key: 'orders',
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-50'
  },
  { 
    title: 'Toplam Gelir', 
    icon: TrendingUp, 
    key: 'revenue',
    color: 'from-green-500 to-emerald-500',
    bgColor: 'bg-green-50'
  },
  { 
    title: 'Aktif Masa', 
    icon: Users, 
    key: 'tables',
    color: 'from-orange-500 to-amber-500',
    bgColor: 'bg-orange-50'
  },
  { 
    title: 'Bekleyen Sipariş', 
    icon: Clock, 
    key: 'pending',
    color: 'from-red-500 to-pink-500',
    bgColor: 'bg-red-50'
  },
];

export function Dashboard() {
  const { user } = useAuthStore();
  const orders = useOrderStore((state) => state.orders);
  const tables = useTableStore((state) => state.tables);
  const items = useMenuStore((state) => state.items);
  const activeOrders = useOrderStore((state) => state.getActiveOrders());

  // Calculate stats
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const activeTableCount = tables.filter(t => t.isActive).length;
  const pendingOrders = activeOrders.filter(o => o.status === 'pending').length;

  // Get popular items
  const itemOrderCounts: Record<string, number> = {};
  orders.forEach(order => {
    order.items.forEach(item => {
      itemOrderCounts[item.menuItemId] = (itemOrderCounts[item.menuItemId] || 0) + item.quantity;
    });
  });

  const popularItems = Object.entries(itemOrderCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([id, count]) => {
      const item = items.find(i => i.id === id);
      return { name: item?.name?.tr || 'Bilinmeyen', count };
    });

  // Recent orders
  const recentOrders = [...orders]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const stats = {
    orders: { value: totalOrders, change: '+12%', trend: 'up' },
    revenue: { value: `₺${totalRevenue.toLocaleString()}`, change: '+8%', trend: 'up' },
    tables: { value: `${activeTableCount}/${tables.length}`, change: '', trend: 'neutral' },
    pending: { value: pendingOrders, change: '', trend: 'neutral' },
  };

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Hoş Geldiniz, {user?.name?.split(' ')[0]}!
          </h2>
          <p className="text-slate-500">
            İşte bugünün özeti
          </p>
        </div>
        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
          <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
          Çevrimiçi
        </Badge>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => {
          const stat = stats[card.key as keyof typeof stats];
          const Icon = card.icon;
          
          return (
            <motion.div
              key={card.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className={`w-12 h-12 ${card.bgColor} rounded-xl flex items-center justify-center`}>
                      <Icon className={`w-6 h-6 bg-gradient-to-br ${card.color} bg-clip-text`} style={{ color: 'inherit' }} />
                    </div>
                    {stat.change && (
                      <div className={`flex items-center gap-1 text-sm ${
                        stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {stat.trend === 'up' ? (
                          <ArrowUpRight className="w-4 h-4" />
                        ) : (
                          <ArrowDownRight className="w-4 h-4" />
                        )}
                        {stat.change}
                      </div>
                    )}
                  </div>
                  <div className="mt-4">
                    <p className="text-slate-500 text-sm">{card.title}</p>
                    <p className="text-3xl font-bold text-slate-900 mt-1">{stat.value}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2"
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-orange-500" />
                Son Siparişler
              </CardTitle>
              <Button variant="ghost" size="sm">Tümünü Gör</Button>
            </CardHeader>
            <CardContent>
              {recentOrders.length > 0 ? (
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div
                      key={order.id}
                      className="flex items-center justify-between p-4 bg-slate-50 rounded-xl"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-500 rounded-lg flex items-center justify-center text-white font-bold">
                          M{order.tableNumber}
                        </div>
                        <div>
                          <p className="font-medium">Masa {order.tableNumber}</p>
                          <p className="text-sm text-slate-500">
                            {order.items.length} ürün • ₺{order.total}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Badge
                          className={
                            order.status === 'pending'
                              ? 'bg-yellow-100 text-yellow-700'
                              : order.status === 'preparing'
                              ? 'bg-blue-100 text-blue-700'
                              : order.status === 'ready'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-slate-100 text-slate-700'
                          }
                        >
                          {order.status === 'pending' && 'Bekliyor'}
                          {order.status === 'preparing' && 'Hazırlanıyor'}
                          {order.status === 'ready' && 'Hazır'}
                          {order.status === 'delivered' && 'Teslim Edildi'}
                        </Badge>
                        <span className="text-sm text-slate-400">
                          {new Date(order.createdAt).toLocaleTimeString('tr-TR', {
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <ShoppingCart className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500">Henüz sipariş yok</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Popular Items */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-500" />
                Popüler Ürünler
              </CardTitle>
            </CardHeader>
            <CardContent>
              {popularItems.length > 0 ? (
                <div className="space-y-4">
                  {popularItems.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-slate-50 rounded-xl"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 bg-gradient-to-br from-orange-500 to-amber-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                          {index + 1}
                        </span>
                        <span className="font-medium">{item.name}</span>
                      </div>
                      <Badge variant="secondary">{item.count} sipariş</Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <ChefHat className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500">Henüz veri yok</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Hızlı İşlemler</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button variant="outline" className="h-auto py-4 flex flex-col items-center gap-2">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <ShoppingCart className="w-5 h-5 text-orange-600" />
                </div>
                <span>Yeni Sipariş</span>
              </Button>
              <Button variant="outline" className="h-auto py-4 flex flex-col items-center gap-2">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <ChefHat className="w-5 h-5 text-blue-600" />
                </div>
                <span>Mutfak Ekranı</span>
              </Button>
              <Button variant="outline" className="h-auto py-4 flex flex-col items-center gap-2">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                </div>
                <span>Raporlar</span>
              </Button>
              <Button variant="outline" className="h-auto py-4 flex flex-col items-center gap-2">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-purple-600" />
                </div>
                <span>Masalar</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
