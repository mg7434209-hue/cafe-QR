import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Search, 
  Clock, 
  CheckCircle2, 
  ChefHat, 
  Package,
  XCircle,
  Filter
} from 'lucide-react';
import { useOrderStore } from '@/store';
import { toast } from 'sonner';

const statusConfig = {
  pending: { label: 'Bekliyor', color: 'bg-yellow-100 text-yellow-700', icon: Clock },
  preparing: { label: 'Hazırlanıyor', color: 'bg-blue-100 text-blue-700', icon: ChefHat },
  ready: { label: 'Hazır', color: 'bg-green-100 text-green-700', icon: CheckCircle2 },
  delivered: { label: 'Teslim Edildi', color: 'bg-slate-100 text-slate-700', icon: Package },
  cancelled: { label: 'İptal', color: 'bg-red-100 text-red-700', icon: XCircle },
};

export function OrderManager() {
  const { orders, updateOrderStatus } = useOrderStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string | null>(null);

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.tableNumber.toString().includes(searchQuery) ||
      order.items.some(item => item.name.tr.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesStatus = statusFilter ? order.status === statusFilter : true;
    return matchesSearch && matchesStatus;
  });

  const sortedOrders = [...filteredOrders].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const handleStatusChange = (orderId: string, newStatus: string) => {
    updateOrderStatus(orderId, newStatus as any);
    toast.success(`Sipariş durumu güncellendi: ${statusConfig[newStatus as keyof typeof statusConfig]?.label}`);
  };

  const OrderCard = ({ order }: { order: typeof orders[0] }) => {
    const status = statusConfig[order.status];
    const StatusIcon = status.icon;

    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl p-4 border border-slate-200 hover:shadow-md transition-shadow"
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl flex items-center justify-center text-white font-bold">
              M{order.tableNumber}
            </div>
            <div>
              <p className="font-semibold">Masa {order.tableNumber}</p>
              <p className="text-sm text-slate-500">
                {new Date(order.createdAt).toLocaleString('tr-TR', {
                  day: '2-digit',
                  month: '2-digit',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>
          </div>
          <Badge className={status.color}>
            <StatusIcon className="w-3 h-3 mr-1" />
            {status.label}
          </Badge>
        </div>

        {/* Items */}
        <div className="space-y-2 mb-4">
          {order.items.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2">
                <span className="w-5 h-5 bg-slate-100 rounded-full flex items-center justify-center text-xs font-medium">
                  {item.quantity}x
                </span>
                {item.name.tr}
              </span>
              <span className="text-slate-500">₺{item.price * item.quantity}</span>
            </div>
          ))}
        </div>

        {/* Total & Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <div>
            <p className="text-sm text-slate-500">Toplam</p>
            <p className="text-xl font-bold text-orange-600">₺{order.total}</p>
          </div>
          
          {order.status !== 'delivered' && order.status !== 'cancelled' && (
            <div className="flex gap-2">
              {order.status === 'pending' && (
                <Button
                  size="sm"
                  onClick={() => handleStatusChange(order.id, 'preparing')}
                  className="bg-blue-500 hover:bg-blue-600"
                >
                  <ChefHat className="w-4 h-4 mr-1" />
                  Hazırla
                </Button>
              )}
              {order.status === 'preparing' && (
                <Button
                  size="sm"
                  onClick={() => handleStatusChange(order.id, 'ready')}
                  className="bg-green-500 hover:bg-green-600"
                >
                  <CheckCircle2 className="w-4 h-4 mr-1" />
                  Hazır
                </Button>
              )}
              {order.status === 'ready' && (
                <Button
                  size="sm"
                  onClick={() => handleStatusChange(order.id, 'delivered')}
                  variant="outline"
                >
                  <Package className="w-4 h-4 mr-1" />
                  Teslim Et
                </Button>
              )}
              <Button
                size="sm"
                variant="ghost"
                onClick={() => handleStatusChange(order.id, 'cancelled')}
                className="text-red-500 hover:text-red-600 hover:bg-red-50"
              >
                <XCircle className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
      </motion.div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Siparişler</h2>
          <p className="text-slate-500">Tüm siparişleri görüntüleyin ve yönetin</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {Object.entries(statusConfig).map(([key, config]) => {
          const count = orders.filter(o => o.status === key).length;
          const Icon = config.icon;
          return (
            <Card key={key} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setStatusFilter(statusFilter === key ? null : key)}>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${config.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{count}</p>
                    <p className="text-xs text-slate-500">{config.label}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            placeholder="Masa no veya ürün ara..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        {statusFilter && (
          <Button variant="outline" onClick={() => setStatusFilter(null)}>
            <Filter className="w-4 h-4 mr-2" />
            Filtreyi Temizle
          </Button>
        )}
      </div>

      {/* Orders List */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4">
          <TabsTrigger value="all">Tümü</TabsTrigger>
          <TabsTrigger value="active">Aktif</TabsTrigger>
          <TabsTrigger value="completed">Tamamlanan</TabsTrigger>
          <TabsTrigger value="cancelled">İptal</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-4">
          <div className="grid gap-4">
            {sortedOrders.length > 0 ? (
              sortedOrders.map((order) => <OrderCard key={order.id} order={order} />)
            ) : (
              <div className="text-center py-12">
                <Package className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">Sipariş bulunamadı</p>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="active" className="mt-4">
          <div className="grid gap-4">
            {sortedOrders
              .filter(o => ['pending', 'preparing', 'ready'].includes(o.status))
              .map((order) => <OrderCard key={order.id} order={order} />)}
          </div>
        </TabsContent>

        <TabsContent value="completed" className="mt-4">
          <div className="grid gap-4">
            {sortedOrders
              .filter(o => o.status === 'delivered')
              .map((order) => <OrderCard key={order.id} order={order} />)}
          </div>
        </TabsContent>

        <TabsContent value="cancelled" className="mt-4">
          <div className="grid gap-4">
            {sortedOrders
              .filter(o => o.status === 'cancelled')
              .map((order) => <OrderCard key={order.id} order={order} />)}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
