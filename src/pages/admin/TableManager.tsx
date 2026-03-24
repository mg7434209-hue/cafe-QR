import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { 
  Plus, 
  QrCode, 
  Download, 
  Printer, 
  Trash2, 
  Copy,
  Check,
  AlertCircle
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { useTableStore, useAuthStore } from '@/store';
import { toast } from 'sonner';

export function TableManager() {
  const { tables, addTable, updateTable, deleteTable } = useTableStore();
  const { user } = useAuthStore();
  const [newTableName, setNewTableName] = useState('');
  const [showQRDialog, setShowQRDialog] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const qrRef = useRef<HTMLDivElement>(null);

  const isFreePlan = user?.plan === 'free';
  const canAddMore = !isFreePlan || tables.length < 5;

  const handleAddTable = () => {
    if (!newTableName.trim()) {
      toast.error('Masa adı gereklidir');
      return;
    }
    if (!canAddMore) {
      toast.error('Ücretsiz planda en fazla 5 masa ekleyebilirsiniz');
      return;
    }
    addTable(newTableName);
    setNewTableName('');
    toast.success('Masa eklendi');
  };

  const handleCopyLink = (qrCode: string) => {
    navigator.clipboard.writeText(qrCode);
    setCopied(true);
    toast.success('Link kopyalandı');
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrintQR = () => {
    window.print();
  };

  const handleDownloadQR = (tableName: string) => {
    const svg = qrRef.current?.querySelector('svg');
    if (svg) {
      const svgData = new XMLSerializer().serializeToString(svg);
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx?.drawImage(img, 0, 0);
        const pngFile = canvas.toDataURL('image/png');
        const downloadLink = document.createElement('a');
        downloadLink.download = `qr-${tableName}.png`;
        downloadLink.href = pngFile;
        downloadLink.click();
      };
      img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Masa Yönetimi</h2>
          <p className="text-slate-500">QR kodları oluşturun ve masaları yönetin</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={isFreePlan ? 'secondary' : 'default'}>
            {tables.length} / {isFreePlan ? '5' : 'Sınırsız'} Masa
          </Badge>
        </div>
      </div>

      {/* Free Plan Warning */}
      {isFreePlan && tables.length >= 5 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600" />
          <div className="flex-1">
            <p className="text-amber-800 font-medium">Masa limitine ulaştınız</p>
            <p className="text-amber-600 text-sm">Daha fazla masa eklemek için planınızı yükseltin.</p>
          </div>
          <Button className="bg-gradient-to-r from-orange-500 to-amber-500">
            Planı Yükselt
          </Button>
        </div>
      )}

      {/* Add Table */}
      <Card>
        <CardContent className="p-6">
          <div className="flex gap-4">
            <div className="flex-1">
              <Input
                placeholder="Masa adı (örn: Masa 1, Bahçe Masası)"
                value={newTableName}
                onChange={(e) => setNewTableName(e.target.value)}
                disabled={!canAddMore}
              />
            </div>
            <Button
              onClick={handleAddTable}
              disabled={!canAddMore}
              className="bg-gradient-to-r from-orange-500 to-amber-500"
            >
              <Plus className="w-4 h-4 mr-2" />
              Masa Ekle
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tables Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {tables.map((table, index) => (
          <motion.div
            key={table.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{table.name}</CardTitle>
                    <p className="text-sm text-slate-500">Masa #{table.number}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={table.isActive}
                      onCheckedChange={(checked) => updateTable(table.id, { isActive: checked })}
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => deleteTable(table.id)}
                      className="text-red-500 hover:text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* QR Preview */}
                <div className="flex justify-center">
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                    <QRCodeSVG
                      value={table.qrCode}
                      size={120}
                      level="M"
                      includeMargin={false}
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Dialog open={showQRDialog === table.id} onOpenChange={(open) => setShowQRDialog(open ? table.id : null)}>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="flex-1">
                        <QrCode className="w-4 h-4 mr-2" />
                        QR Göster
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-sm">
                      <DialogHeader>
                        <DialogTitle>{table.name} - QR Kod</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div ref={qrRef} className="flex justify-center bg-white p-6 rounded-xl">
                          <QRCodeSVG
                            value={table.qrCode}
                            size={200}
                            level="H"
                            includeMargin={true}
                          />
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-slate-500 mb-2">Masa Linki:</p>
                          <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-lg">
                            <code className="text-xs flex-1 truncate">{table.qrCode}</code>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleCopyLink(table.qrCode)}
                            >
                              {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                            </Button>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            className="flex-1"
                            onClick={() => handleDownloadQR(table.name)}
                          >
                            <Download className="w-4 h-4 mr-2" />
                            İndir
                          </Button>
                          <Button
                            variant="outline"
                            className="flex-1"
                            onClick={handlePrintQR}
                          >
                            <Printer className="w-4 h-4 mr-2" />
                            Yazdır
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                {/* Status */}
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Durum:</span>
                  <Badge variant={table.isActive ? 'default' : 'secondary'}>
                    {table.isActive ? 'Aktif' : 'Pasif'}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Instructions */}
      <Card className="bg-slate-50 border-dashed">
        <CardContent className="p-6">
          <h3 className="font-semibold mb-2">Nasıl Kullanılır?</h3>
          <ol className="space-y-2 text-sm text-slate-600 list-decimal list-inside">
            <li>Masa ekleyin ve QR kodları indirin</li>
            <li>QR kodları masalara yerleştirin</li>
            <li>Müşteriler telefonlarıyla tarayıp menüyü görür</li>
            <li>Siparişler anında mutfak ekranına düşer</li>
          </ol>
        </CardContent>
      </Card>
    </div>
  );
}
