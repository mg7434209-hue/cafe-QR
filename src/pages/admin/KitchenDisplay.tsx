import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ChefHat, 
  Clock, 
  CheckCircle2, 
  Package,
  Volume2,
  VolumeX,
  Bell
} from 'lucide-react';
import { useOrderStore, useWaiterCallStore } from '@/store';
import { toast } from 'sonner';

export function KitchenDisplay() {
  const { orders, updateOrderStatus } = useOrderStore();
  const { completeCall, getPendingCalls } = useWaiterCallStore();
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Play sound on new order
  useEffect(() => {
    const pendingOrders = orders.filter(o => o.status === 'pending');
    if (pendingOrders.length > 0 && soundEnabled) {
      // In a real app, play a sound here
    }
  }, [orders, soundEnabled]);

  const activeOrders = orders.filter(o => 
    ['pending', 'preparing', 'ready'].includes(o.status)
  ).sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());

  const pendingCalls = getPendingCalls();

  const handleMarkReady = (orderId: string) => {
    updateOrderStatus(orderId, 'ready');
    toast.success('Sipariş hazır olarak işaretlendi');
  };

  const handleMarkDelivered = (orderId: string) => {
    updateOrderStatus(orderId, 'delivered');
    toast.success('Sipariş teslim edildi');
  };

  const getElapsedTime = (createdAt: string) => {
    const elapsed = Math.floor((currentTime.getTime() - new Date(createdAt).getTime()) / 1000 / 60);
    return elapsed;
  };

  const getTimeColor = (minutes: number) => {
    if (minutes < 5) return 'text-green-600';
    if (minutes < 10) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Mutfak Ekranı</h2>
          <p className="text-slate-500">Canlı sipariş takibi</p>
        </div>
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setSoundEnabled(!soundEnabled)}
          >
            {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </Button>
          <div className="text-right">
            <p className="text-2xl font-bold">{currentTime.toLocaleTimeString('tr-TR')}</p>
            <p className="text-sm text-slate-500">{currentTime.toLocaleDateString('tr-TR')}</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="bg-yellow-50 border-yellow-200">
          <CardContent className="p-4 flex items-center gap-4">
            <Clock className="w-8 h-8 text-yellow-600" />
            <div>
              <p className="text-2xl font-bold text-yellow-700">
                {orders.filter(o => o.status === 'pending').length}
              </p>
              <p className="text-sm text-yellow-600">Bekleyen</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4 flex items-center gap-4">
            <ChefHat className="w-8 h-8 text-blue-600" />
            <div>
              <p className="text-2xl font-bold text-blue-700">
                {orders.filter(o => o.status === 'preparing').length}
              </p>
              <p className="text-sm text-blue-600">Hazırlanıyor</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-4 flex items-center gap-4">
            <CheckCircle2 className="w-8 h-8 text-green-600" />
            <div>
              <p className="text-2xl font-bold text-green-700">
                {orders.filter(o => o.status === 'ready').length}
              </p>
              <p className="text-sm text-green-600">Hazır</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Waiter Calls Alert */}
      <AnimatePresence>
        {pendingCalls.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-blue-500 text-white rounded-xl p-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-6 h-6 animate-bounce" />
                <div>
                  <p className="font-bold">{pendingCalls.length} Garson Çağrısı</p>
                  <p className="text-sm text-blue-100">
                    {pendingCalls.map(c => `Masa ${c.tableNumber}`).join(', ')}
                  </p>
                </div>
              </div>
              <Button
                variant="secondary"
                onClick={() => pendingCalls.forEach(c => completeCall(c.id))}
              >
                Tamamlandı
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Orders Grid */}
      <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-4">
        <AnimatePresence>
          {activeOrders.map((order) => {
            const elapsedMinutes = getElapsedTime(order.createdAt);
            
            return (
              <motion.div
                key={order.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <Card className={`border-2 ${
                  order.status === 'pending' ? 'border-yellow-400' :
                  order.status === 'preparing' ? 'border-blue-400' :
                  'border-green-400'
                }`}>
                  <CardContent className="p-4">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl flex items-center justify-center text-white">
                          <span className="text-2xl font-bold">{order.tableNumber}</span>
                        </div>
                        <div>
                          <p className="font-bold text-lg">Masa {order.tableNumber}</p>
                          <p className={`text-sm font-medium ${getTimeColor(elapsedMinutes)}`}>
                            <Clock className="w-4 h-4 inline mr-1" />
                            {elapsedMinutes} dk
                          </p>
                        </div>
                      </div>
                      <Badge className={
                        order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                        order.status === 'preparing' ? 'bg-blue-100 text-blue-700' :
                        'bg-green-100 text-green-700'
                      }>
                        {order.status === 'pending' && 'Bekliyor'}
                        {order.status === 'preparing' && 'Hazırlanıyor'}
                        {order.status === 'ready' && 'Hazır'}
                      </Badge>
                    </div>

                    {/* Items */}
                    <div className="space-y-2 mb-4 bg-slate-50 rounded-lg p-3">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between">
                          <span className="flex items-center gap-2">
                            <span className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-sm font-bold shadow-sm">
                              {item.quantity}
                            </span>
                            <span className="font-medium">{item.name.tr}</span>
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Notes */}
                    {order.items.some(i => i.notes) && (
                      <div className="mb-4 p-2 bg-amber-50 rounded-lg text-sm text-amber-700">
                        {order.items.filter(i => i.notes).map((item, idx) => (
                          <p key={idx}>📝 {item.name.tr}: {item.notes}</p>
                        ))}
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex gap-2">
                      {order.status === 'pending' && (
                        <Button
                          className="flex-1 bg-blue-500 hover:bg-blue-600"
                          onClick={() => {
                            updateOrderStatus(order.id, 'preparing');
                            toast.success('Sipariş hazırlanıyor');
                          }}
                        >
                          <ChefHat className="w-4 h-4 mr-2" />
                          Hazırlamaya Başla
                        </Button>
                      )}
                      {order.status === 'preparing' && (
                        <Button
                          className="flex-1 bg-green-500 hover:bg-green-600"
                          onClick={() => handleMarkReady(order.id)}
                        >
                          <CheckCircle2 className="w-4 h-4 mr-2" />
                          Hazır
                        </Button>
                      )}
                      {order.status === 'ready' && (
                        <Button
                          variant="outline"
                          className="flex-1"
                          onClick={() => handleMarkDelivered(order.id)}
                        >
                          <Package className="w-4 h-4 mr-2" />
                          Teslim Edildi
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {activeOrders.length === 0 && (
        <div className="text-center py-20">
          <ChefHat className="w-20 h-20 text-slate-200 mx-auto mb-4" />
          <p className="text-xl text-slate-400">Bekleyen sipariş yok</p>
          <p className="text-slate-300">Yeni siparişler burada görünecek</p>
        </div>
      )}
    </div>
  );
}
