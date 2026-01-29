
import React, { useEffect, useState, useMemo } from 'react';
import { 
  ShoppingCart, 
  Plus, 
  Search, 
  X, 
  Loader2, 
  User,
  Package,
  FileText,
  AlertTriangle
} from 'lucide-react';
import { dataService } from '../services/dataService';
import { Sale, Product, Customer } from '../types';
import { useLanguage } from '../context/LanguageContext';

const Sales: React.FC = () => {
  const { t } = useLanguage();
  const [sales, setSales] = useState<Sale[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    productId: '',
    customerId: '',
    customerName: '',
    quantity: '1',
    paymentStatus: 'Paid' as Sale['paymentStatus'],
    notes: ''
  });

  const loadData = async () => {
    try {
      const [s, p, c] = await Promise.all([
        dataService.getSales(),
        dataService.getProducts(),
        dataService.getCustomers()
      ]);
      setSales(s);
      setProducts(p);
      setCustomers(c);
    } catch (e) {
      console.error("Load Sales Error:", e);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError(null);
  };

  const handleCustomerSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const customerId = e.target.value;
    const selectedCust = customers.find(c => c.id === customerId);
    setFormData(prev => ({
      ...prev,
      customerId,
      customerName: selectedCust ? selectedCust.name : prev.customerName
    }));
  };

  const selectedProduct = useMemo(() => 
    products.find(p => p.id === formData.productId), 
    [formData.productId, products]
  );

  const currentTotal = useMemo(() => {
    if (!selectedProduct) return 0;
    return selectedProduct.price * parseInt(formData.quantity || '0');
  }, [selectedProduct, formData.quantity]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) {
      setError("Please select a product");
      return;
    }
    
    setIsSubmitting(true);
    setError(null);

    try {
      const qty = parseInt(formData.quantity);
      if (qty > selectedProduct.stock) {
        throw new Error(`Insufficient stock. Only ${selectedProduct.stock} available.`);
      }

      await dataService.addSale({
        productId: selectedProduct.id,
        productName: selectedProduct.name,
        quantity: qty,
        total: currentTotal,
        date: new Date().toISOString().split('T')[0],
        customerId: formData.customerId || undefined,
        customerName: formData.customerName || 'Walk-in Guest',
        paymentStatus: formData.paymentStatus,
        notes: formData.notes
      });

      await loadData();
      setIsModalOpen(false);
      setFormData({ productId: '', customerId: '', customerName: '', quantity: '1', paymentStatus: 'Paid', notes: '' });
    } catch (err: any) {
      setError(err.message || 'Failed to complete sale');
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredSales = sales.filter(s => 
    s.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (s.customerName && s.customerName.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{t.salesHistory}</h1>
          <p className="text-gray-500">Inventory automatically updates after every sale.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-2.5 rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 font-bold"
        >
          <Plus size={20} />
          {t.newSale}
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100 bg-gray-50/30">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by product or customer..." 
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider border-b">
                <th className="px-6 py-4">Transaction Details</th>
                <th className="px-6 py-4">{t.customer}</th>
                <th className="px-6 py-4">{t.quantity}</th>
                <th className="px-6 py-4">{t.status}</th>
                <th className="px-6 py-4 text-right">{t.amount}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredSales.map((sale) => (
                <tr key={sale.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-gray-900">{sale.productName}</span>
                      <span className="text-xs text-gray-400">Order ID: {sale.id} • {new Date(sale.date).toLocaleDateString()}</span>
                      {sale.notes && <span className="text-xs text-indigo-600 italic mt-1 flex items-center gap-1"><FileText size={12}/> {sale.notes}</span>}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <User size={14} className="text-gray-400" />
                      <span className="text-sm font-medium text-gray-700">{sale.customerName || 'Guest'}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium">{sale.quantity} Units</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 rounded-lg text-xs font-bold ${
                      sale.paymentStatus === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {sale.paymentStatus === 'Paid' ? t.paid : t.due}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right font-black text-gray-900">
                    ৳{sale.total.toFixed(2)}
                  </td>
                </tr>
              ))}
              {filteredSales.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-400">
                    <div className="flex flex-col items-center gap-2">
                      <ShoppingCart size={40} className="text-gray-200" />
                      <p>{t.noData}</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between p-6 border-b bg-indigo-600 text-white">
              <div className="flex items-center gap-3">
                <ShoppingCart size={24} />
                <h2 className="text-xl font-bold">{t.newSale}</h2>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="hover:bg-white/10 p-2 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              {error && (
                <div className="p-4 bg-red-50 text-red-700 text-sm rounded-2xl border border-red-100 flex items-center gap-2">
                  <AlertTriangle size={18} />
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                    <Package size={16} /> {t.selectProduct}
                  </label>
                  <select
                    name="productId"
                    required
                    value={formData.productId}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none bg-white font-medium"
                  >
                    <option value="">Choose item...</option>
                    {products.map(p => (
                      <option key={p.id} value={p.id} disabled={p.stock <= 0}>
                        {p.name} (৳{p.price}) - {p.stock} in stock
                      </option>
                    ))}
                  </select>
                  {selectedProduct && (
                    <p className={`text-xs font-bold ${selectedProduct.stock < 10 ? 'text-amber-600' : 'text-green-600'}`}>
                      {t.availableStock}: {selectedProduct.stock} units
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                    <User size={16} /> {t.customer}
                  </label>
                  <select
                    name="customerId"
                    value={formData.customerId}
                    onChange={handleCustomerSelect}
                    className="w-full px-4 py-3 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none bg-white text-sm"
                  >
                    <option value="">{t.guest}</option>
                    {customers.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                  {!formData.customerId && (
                    <input
                      type="text"
                      name="customerName"
                      placeholder="Guest Name..."
                      value={formData.customerName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-200 rounded-xl mt-2 text-sm"
                    />
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">{t.quantity}</label>
                  <input
                    type="number"
                    name="quantity"
                    min="1"
                    required
                    value={formData.quantity}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none font-bold"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">{t.status}</label>
                  <select
                    name="paymentStatus"
                    value={formData.paymentStatus}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none bg-white font-bold"
                  >
                    <option value="Paid">{t.paid}</option>
                    <option value="Pending">{t.due}</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                  <FileText size={16} /> {t.notes}
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  rows={2}
                  className="w-full px-4 py-3 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                  placeholder="e.g. Size L, red color..."
                />
              </div>

              <div className="p-6 bg-indigo-50 rounded-3xl border border-indigo-100 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-indigo-400 uppercase">{t.grandTotal}</p>
                  <p className="text-3xl font-black text-indigo-900">৳{currentTotal.toFixed(2)}</p>
                </div>
                <div className="flex gap-3">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-3 text-gray-500 font-bold hover:bg-gray-100 rounded-2xl transition-colors">{t.cancel}</button>
                  <button type="submit" disabled={isSubmitting || !selectedProduct} className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-indigo-700 shadow-xl shadow-indigo-100 flex items-center gap-2 disabled:opacity-50">
                    {isSubmitting ? <Loader2 size={20} className="animate-spin" /> : t.completeSale}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sales;
