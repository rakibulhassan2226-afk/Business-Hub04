
import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { ShoppingCart, Package, TrendingUp, DollarSign, Clock, Zap } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import StatCard from '../components/StatCard';
import QuickSellModal from '../components/QuickSellModal';
import { dataService } from '../services/dataService';
import { Sale, Product } from '../types';
import { useLanguage } from '../context/LanguageContext';

const Dashboard: React.FC = () => {
  const { t, language } = useLanguage();
  const [sales, setSales] = useState<Sale[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isQuickSellOpen, setIsQuickSellOpen] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [s, p] = await Promise.all([
        dataService.getSales(),
        dataService.getProducts()
      ]);
      setSales(s);
      setProducts(p);
    } catch (e) {
      console.error("Dashboard Fetch Error:", e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const totalSales = sales.reduce((sum, s) => sum + s.total, 0);
  const lowStockCount = products.filter(p => p.stock < 10).length;

  const chartData = useMemo(() => {
    const last7Days = [...Array(7)].map((_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - i);
      return d.toISOString().split('T')[0];
    }).reverse();

    return last7Days.map(date => {
      const daySales = sales
        .filter(s => s.date === date)
        .reduce((sum, s) => sum + s.total, 0);
      
      const dayName = new Date(date).toLocaleDateString(language === 'en' ? 'en-US' : 'bn-BD', { weekday: 'short' });
      return { name: dayName, sales: daySales };
    });
  }, [sales, language]);

  if (loading && sales.length === 0) return (
    <div className="flex flex-col items-center justify-center h-96 space-y-4">
      <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      <p className="text-gray-500 font-medium">{t.loading}</p>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{t.dashboard}</h1>
          <p className="text-gray-500">{t.welcomeBack} {t.todayOverview}</p>
        </div>
        <button 
          onClick={() => setIsQuickSellOpen(true)}
          className="flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-2.5 rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 font-bold"
        >
          <Zap size={20} fill="currentColor" />
          {t.quickSell}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title={t.totalRevenue} 
          value={`৳${totalSales.toLocaleString()}`} 
          icon={<DollarSign size={24} />} 
          color="indigo"
          trend={{ value: 12.5, isPositive: true }}
        />
        <StatCard 
          title={t.inventoryItems} 
          value={products.length} 
          icon={<Package size={24} />} 
          color="amber"
        />
        <StatCard 
          title={t.salesCount} 
          value={sales.length} 
          icon={<ShoppingCart size={24} />} 
          color="green"
        />
        <StatCard 
          title={t.lowStock} 
          value={lowStockCount} 
          icon={<Clock size={24} />} 
          color="red"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-bold text-gray-800 flex items-center gap-2">
              <TrendingUp size={20} className="text-indigo-600" />
              {t.salesPerformance}
            </h2>
            <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">{t.last7Days}</div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  cursor={{ stroke: '#4f46e5', strokeWidth: 1 }}
                />
                <Area type="monotone" dataKey="sales" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col">
          <h2 className="font-bold text-gray-800 mb-6">{t.recentTransactions}</h2>
          <div className="space-y-6 flex-1 overflow-y-auto max-h-[400px] no-scrollbar">
            {sales.slice(0, 8).map((sale) => (
              <div key={sale.id} className="flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${sale.paymentStatus === 'Paid' ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'}`}>
                    {sale.paymentStatus === 'Paid' ? <TrendingUp size={18} /> : <Clock size={18} />}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900 truncate max-w-[120px]">{sale.productName}</p>
                    <p className="text-xs text-gray-500">{new Date(sale.date).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-gray-900">৳{sale.total.toFixed(0)}</p>
                  <p className="text-xs text-gray-500">x{sale.quantity}</p>
                </div>
              </div>
            ))}
            {sales.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 text-center text-gray-400">
                <ShoppingCart size={40} className="text-gray-100 mb-2" />
                <p>{t.noData}</p>
              </div>
            )}
          </div>
          <button 
            onClick={() => window.location.hash = '#/sales'}
            className="w-full mt-6 py-3 text-sm text-indigo-600 font-bold hover:bg-indigo-50 rounded-xl transition-colors"
          >
            {t.viewAllSales}
          </button>
        </div>
      </div>

      <QuickSellModal 
        isOpen={isQuickSellOpen} 
        onClose={() => setIsQuickSellOpen(false)} 
        onSuccess={fetchData} 
      />
    </div>
  );
};

export default Dashboard;
