import { useState, useEffect } from 'react';
import { useAuthStore } from '@/store';
import { LandingPage } from '@/pages/LandingPage';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { Dashboard } from '@/pages/admin/Dashboard';
import { MenuManager } from '@/pages/admin/MenuManager';
import { TableManager } from '@/pages/admin/TableManager';
import { OrderManager } from '@/pages/admin/OrderManager';
import { KitchenDisplay } from '@/pages/admin/KitchenDisplay';
import { Settings } from '@/pages/admin/Settings';
import { LoginPage } from '@/pages/LoginPage';
import { CustomerMenu } from '@/pages/customer/CustomerMenu';
import './App.css';

type View = 'landing' | 'login' | 'admin' | 'customer';
type AdminPage = 'dashboard' | 'menu' | 'tables' | 'orders' | 'kitchen' | 'settings';

function App() {
  const [view, setView] = useState<View>('landing');
  const [adminPage, setAdminPage] = useState<AdminPage>('dashboard');
  const [customerTableId, setCustomerTableId] = useState<string | null>(null);
  const { isAuthenticated } = useAuthStore();

  // Hash URL'den masa ID'sini kontrol et
  useEffect(() => {
    const hash = window.location.hash;
    const hashPath = hash.replace('#', '').split('?')[0];
    const search = hash.includes('?') ? '?' + hash.split('?')[1] : '';
    
    // Müşteri menüsü: #/menu?table=1
    if (hashPath === '/menu') {
      const params = new URLSearchParams(search);
      const tableId = params.get('table');
      if (tableId) {
        setCustomerTableId(tableId);
        setView('customer');
      }
    }
    // Admin girişi: #/admin
    else if (hashPath === '/admin') {
      if (isAuthenticated) {
        setView('admin');
      } else {
        setView('login');
      }
    }
    // Giriş sayfası: #/login
    else if (hashPath === '/login') {
      setView('login');
    }
  }, [isAuthenticated]);

  // View değiştiğinde hash URL'i güncelle (SPA için)
  useEffect(() => {
    if (view === 'landing') {
      window.location.hash = '';
    } else if (view === 'login') {
      window.location.hash = '#/login';
    } else if (view === 'admin') {
      window.location.hash = '#/admin';
    } else if (view === 'customer' && customerTableId) {
      window.location.hash = `#/menu?table=${customerTableId}`;
    }
  }, [view, customerTableId]);

  const handleLogin = () => {
    setView('admin');
    setAdminPage('dashboard');
  };

  const handleLogout = () => {
    setView('landing');
  };

  const navigateToAdmin = () => {
    if (isAuthenticated) {
      setView('admin');
      setAdminPage('dashboard');
    } else {
      setView('login');
    }
  };

  // Landing Page
  if (view === 'landing') {
    return <LandingPage onAdminClick={navigateToAdmin} />;
  }

  // Login Page
  if (view === 'login') {
    return <LoginPage onLogin={handleLogin} onBack={() => setView('landing')} />;
  }

  // Customer Menu
  if (view === 'customer' && customerTableId) {
    return <CustomerMenu tableId={customerTableId} />;
  }

  // Admin Panel
  if (view === 'admin') {
    return (
      <AdminLayout 
        currentPage={adminPage} 
        onNavigate={setAdminPage}
        onLogout={handleLogout}
      >
        {adminPage === 'dashboard' && <Dashboard />}
        {adminPage === 'menu' && <MenuManager />}
        {adminPage === 'tables' && <TableManager />}
        {adminPage === 'orders' && <OrderManager />}
        {adminPage === 'kitchen' && <KitchenDisplay />}
        {adminPage === 'settings' && <Settings />}
      </AdminLayout>
    );
  }

  // Default: Landing
  return <LandingPage onAdminClick={navigateToAdmin} />;
}

export default App;
