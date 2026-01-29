
import React, { useState, useEffect, useMemo } from 'react';
import { 
  X, 
  Search, 
  Plus, 
  Minus, 
  ShoppingCart, 
  User, 
  Loader2, 
  CheckCircle2,
  AlertCircle,
  Package,
  FileText
} from 'lucide-react';
import { mockDb } from '../services/mockDb';
import { Product, Customer } from '../types';

interface QuickSellModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

const QuickSellModal: React.FC<QuickSellModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [searchProduct, setSearchProduct] = useState('');
  const [searchCustomer, setSearchCustomer] = useState('');
  
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [paymentStatus, setPaymentStatus] = useState<'Paid' | 'Pending'>('Paid');
  const [notes, setNotes] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      const loadData = async () => {
        const [p, c] = await Promise.all([
          mockDb.getProducts('user-1'),
          mockDb.getCustomers('user-1')
        ]);
        setProducts(p);
        setCustomers(c);
      };
      loadData();
      // Reset state
      setSelectedProduct(null);
      setSelectedCustomer(null);
      setQuantity(1);
      setPaymentStatus('Paid');
      setNotes('');
      setIsSuccess(false);
      setError(null);
    }
  }, [isOpen]);

  const filteredProducts = useMemo(() => 
    products.filter(p => 
      p.name.toLowerCase().includes(searchProduct.toLowerCase()) || 
      p.sku.toLowerCase().includes(searchProduct.toLowerCase())
    ).slice(0, 5),
    [products, searchProduct]
  );

  const filteredCustomers = useMemo(() => 
    customers.filter(c => 
      c.name.toLowerCase().includes(searchCustomer.toLowerCase()) || 
      c.phone.includes(searchCustomer)
    ).slice(0, 5),
    [customers, searchCustomer]
  );

  const total = selectedProduct ? selectedProduct.price * quantity : 0;

  const handleCompleteSale = async () => {
    if (!selectedProduct) return;
    
    setIsSubmitting(true);
    setError(null);
    try {
      if (quantity > selectedProduct.stock) {
        throw new Error(`Insufficient stock. Only ${selectedProduct.stock} available.`);
      }

      await mockDb.addSale('user-1', {
        productId: selectedProduct.id,
        productName: selectedProduct.name,
        quantity: quantity,
        total: total,
        date: new Date().toISOString().split('T')[0],
        customerId: selectedCustomer?.id,
        customerName: selectedCustomer ? selectedCustomer.name : 'Walk-in Guest',
        paymentStatus: paymentStatus,
        notes: notes
      });
      
      setIsSuccess(true);
      setTimeout(() => {
        if (onSuccess) onSuccess();
        onClose();
      }, 1500);
    } catch (err: any) {
      setError(err.message || 'Transaction failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200 border border-gray-100">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b bg-indigo-600 text-white">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-xl">
              <ShoppingCart size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold">Quick Sell</h2>
              <p className="text-indigo-100 text-xs">Fast checkout experience</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        {isSuccess ? (
          <div className="p-12 flex flex-col items-center justify-center text-center animate-in zoom-in duration-300">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 size={48} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Sale Completed!</h3>
            <p className="text-gray-500 mt-2">Inventory updated successfully.</p>
          </div>
        ) : (
          <div className="p-6 space-y-6">
            {error && (
              <div className="flex items-center gap-3 p-4 bg-red-50 text-red-700 rounded-2xl border border-red-100 animate-in slide-in-from-top-2">
                <AlertCircle size={20} />
                <p className="text-sm font-medium">{error}</p>
              </div>
            )}

            {/* Product Selection */}
            <div className="space-y-3">
              <label className="block text-sm font-bold text-gray-700 flex items-center gap-2">
                <Package size={16} /> 1. Select Product
              </label>
              {!selectedProduct ? (
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input 
                    autoFocus
                    type="text"
                    placeholder="Search product name or SKU..."
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    value={searchProduct}
                    onChange={(e) => setSearchProduct(e.target.value)}
                  />
                  {searchProduct && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-100 rounded-2xl shadow-xl z-20 overflow-hidden divide-y">
                      {filteredProducts.map(p => (
                        <button
                          key={p.id}
                          disabled={p.stock <= 0}
                          onClick={() => {
                            setSelectedProduct(p);
                            setSearchProduct('');
                          }}
                          className="w-full px-4 py-3 flex items-center justify-between hover:bg-indigo-50 transition-colors disabled:opacity-50 text-left"
                        >
                          <div>
                            <p className="font-semibold text-gray-900">{p.name}</p>
                            <p className={`text-xs font-bold ${p.stock < 10 ? 'text-amber-500' : 'text-gray-500'}`}>
                              Stock: {p.stock} units
                            </p>
                          </div>
                          <p className="font-bold text-indigo-600">${p.price}</p>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center justify-between p-4 bg-indigo-50 border border-indigo-100 rounded-2xl">
                  <div>
                    <p className="font-bold text-indigo-900">{selectedProduct.name}</p>
                    <p className="text-xs text-indigo-600">${selectedProduct.price} per unit • {selectedProduct.stock} left</p>
                  </div>
                  <button onClick={() => setSelectedProduct(null)} className="p-2 text-indigo-400 hover:text-indigo-600">
                    <X size={20} />
                  </button>
                </div>
              )}
            </div>

            {/* Customer & Status Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <label className="block text-sm font-bold text-gray-700 flex items-center gap-2">
                  <User size={16} /> 2. Customer (Optional)
                </label>
                {!selectedCustomer ? (
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                      type="text"
                      placeholder="Search customer..."
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                      value={searchCustomer}
                      onChange={(e) => setSearchCustomer(e.target.value)}
                    />
                    {searchCustomer && (
                      <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-100 rounded-2xl shadow-xl z-20 overflow-hidden divide-y">
                        {filteredCustomers.map(c => (
                          <button
                            key={c.id}
                            onClick={() => {
                              setSelectedCustomer(c);
                              setSearchCustomer('');
                            }}
                            className="w-full px-4 py-3 text-left hover:bg-indigo-50 transition-colors"
                          >
                            <p className="font-semibold text-gray-900">{c.name}</p>
                            <p className="text-xs text-gray-500">{c.phone}</p>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center justify-between p-3 bg-indigo-50 border border-indigo-100 rounded-2xl">
                    <span className="font-semibold text-indigo-900 truncate">{selectedCustomer.name}</span>
                    <button onClick={() => setSelectedCustomer(null)} className="text-indigo-400 hover:text-indigo-600">
                      <X size={18} />
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <label className="block text-sm font-bold text-gray-700">3. Status</label>
                <div className="flex p-1 bg-gray-100 rounded-2xl">
                  <button
                    onClick={() => setPaymentStatus('Paid')}
                    className={`flex-1 py-2 text-sm font-bold rounded-xl transition-all ${paymentStatus === 'Paid' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500'}`}
                  >
                    Paid
                  </button>
                  <button
                    onClick={() => setPaymentStatus('Pending')}
                    className={`flex-1 py-2 text-sm font-bold rounded-xl transition-all ${paymentStatus === 'Pending' ? 'bg-white text-amber-600 shadow-sm' : 'text-gray-500'}`}
                  >
                    Due
                  </button>
                </div>
              </div>
            </div>

            {/* Note writing section */}
            <div className="space-y-3">
              <label className="block text-sm font-bold text-gray-700 flex items-center gap-2">
                <FileText size={16} /> 4. Specific Details (লেখার অপশন)
              </label>
              <textarea 
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add notes about this sale..."
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                rows={2}
              />
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center justify-between p-6 bg-gray-50 rounded-3xl border border-gray-200">
              <div className="space-y-1">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Quantity</p>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-white transition-colors"
                  >
                    <Minus size={20} />
                  </button>
                  <span className="text-2xl font-black w-12 text-center">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-white transition-colors"
                  >
                    <Plus size={20} />
                  </button>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Total Amount</p>
                <p className="text-3xl font-black text-indigo-600">${total.toFixed(2)}</p>
              </div>
            </div>

            <button
              onClick={handleCompleteSale}
              disabled={!selectedProduct || isSubmitting}
              className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              {isSubmitting ? <Loader2 size={24} className="animate-spin" /> : <ShoppingCart size={24} />}
              Complete Sale
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuickSellModal;
