
import React, { useEffect, useState, useMemo } from 'react';
import { 
  Users, 
  Plus, 
  Search, 
  X, 
  Loader2, 
  Mail, 
  Phone, 
  TrendingUp, 
  UserPlus,
  Edit,
  Trash2,
  AlertCircle,
  History,
  Clock,
  CheckCircle2
} from 'lucide-react';
import { mockDb } from '../services/mockDb';
import { Customer, Sale } from '../types';
import StatCard from '../components/StatCard';

const Customers: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [viewingHistoryCustomer, setViewingHistoryCustomer] = useState<Customer | null>(null);
  const [customerSales, setCustomerSales] = useState<Sale[]>([]);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });

  const loadCustomers = async () => {
    const data = await mockDb.getCustomers('user-1');
    setCustomers([...data]);
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const openAddModal = () => {
    setEditingCustomer(null);
    setFormData({ name: '', email: '', phone: '' });
    setIsModalOpen(true);
  };

  const openEditModal = (customer: Customer) => {
    setEditingCustomer(customer);
    setFormData({ name: customer.name, email: customer.email, phone: customer.phone });
    setIsModalOpen(true);
  };

  const openHistoryModal = async (customer: Customer) => {
    setViewingHistoryCustomer(customer);
    const sales = await mockDb.getSales('user-1');
    const filteredSales = sales.filter(s => s.customerId === customer.id);
    setCustomerSales(filteredSales);
    setIsHistoryModalOpen(true);
  };

  const handleDelete = async (customerId: string) => {
    if (window.confirm('Are you sure you want to delete this customer?')) {
      await mockDb.deleteCustomer('user-1', customerId);
      await loadCustomers();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (editingCustomer) {
        await mockDb.updateCustomer('user-1', editingCustomer.id, formData);
      } else {
        await mockDb.addCustomer('user-1', formData);
      }
      await loadCustomers();
      setIsModalOpen(false);
    } catch (error) {
      alert("Error saving customer");
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = useMemo(() => {
    const totalReceivable = customers.reduce((acc, c) => acc + c.balance, 0);
    const totalTransactions = customers.reduce((acc, c) => acc + c.totalSpent, 0);
    return {
      total: customers.length,
      receivable: totalReceivable,
      volume: totalTransactions
    };
  }, [customers]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Customers</h1>
          <p className="text-gray-500">Track receivables and purchase history.</p>
        </div>
        <button 
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm font-medium"
        >
          <UserPlus size={20} />
          Add Customer
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <StatCard 
          title="Total Customers" 
          value={stats.total} 
          icon={<Users size={20} />} 
          color="indigo" 
        />
        <StatCard 
          title="Total Receivables (পাবো)" 
          value={`$${stats.receivable.toFixed(2)}`} 
          icon={<Clock size={20} />} 
          color="amber" 
        />
        <StatCard 
          title="Total Transaction (লেনদেন)" 
          value={`$${stats.volume.toFixed(2)}`} 
          icon={<TrendingUp size={20} />} 
          color="green" 
        />
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between bg-gray-50/50">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by name, email or phone..." 
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-xs font-semibold uppercase tracking-wider border-b border-gray-100">
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Balance Owed (পাবো)</th>
                <th className="px-6 py-4">Total spent (লেনদেন)</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {filteredCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-700 font-bold text-xs uppercase">
                        {customer.name.charAt(0)}
                      </div>
                      <span className="font-semibold text-gray-900">{customer.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-xs text-gray-500">{customer.email}<br/>{customer.phone}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`font-bold ${customer.balance > 0 ? 'text-red-600' : 'text-green-600'}`}>
                      ${customer.balance.toFixed(2)}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-semibold text-gray-900">
                    ${customer.totalSpent.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button 
                        onClick={() => openHistoryModal(customer)}
                        className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                        title="View Purchase History"
                      >
                        <History size={18} />
                      </button>
                      <button 
                        onClick={() => openEditModal(customer)}
                        className="p-2 text-gray-400 hover:text-gray-900 rounded-lg transition-colors"
                      >
                        <Edit size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(customer.id)}
                        className="p-2 text-gray-400 hover:text-red-600 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* History Modal */}
      {isHistoryModalOpen && viewingHistoryCustomer && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between p-6 border-b bg-indigo-600 text-white">
              <div>
                <h2 className="text-xl font-bold">{viewingHistoryCustomer.name} - Purchase History</h2>
                <p className="text-indigo-100 text-sm">Products bought and transaction details</p>
              </div>
              <button onClick={() => setIsHistoryModalOpen(false)} className="text-white hover:text-indigo-200">
                <X size={24} />
              </button>
            </div>
            <div className="p-0 max-h-[60vh] overflow-y-auto">
              {customerSales.length > 0 ? (
                <table className="w-full text-left">
                  <thead className="sticky top-0 bg-gray-50 z-10">
                    <tr className="text-xs font-semibold uppercase text-gray-500 border-b">
                      <th className="px-6 py-3">Date</th>
                      <th className="px-6 py-3">Product Name</th>
                      <th className="px-6 py-3">Qty</th>
                      <th className="px-6 py-3">Price</th>
                      <th className="px-6 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y text-sm">
                    {customerSales.map(sale => (
                      <tr key={sale.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-gray-500">{new Date(sale.date).toLocaleDateString()}</td>
                        <td className="px-6 py-4 font-medium text-gray-900">{sale.productName}</td>
                        <td className="px-6 py-4">{sale.quantity}</td>
                        <td className="px-6 py-4 font-bold">${sale.total.toFixed(2)}</td>
                        <td className="px-6 py-4">
                          {sale.paymentStatus === 'Paid' ? (
                            <span className="flex items-center gap-1 text-green-600"><CheckCircle2 size={14}/> Paid</span>
                          ) : (
                            <span className="flex items-center gap-1 text-amber-600"><Clock size={14}/> Due</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="p-12 text-center text-gray-400">No purchase records found for this customer.</div>
              )}
            </div>
            <div className="p-4 bg-gray-50 border-t flex justify-end">
               <button onClick={() => setIsHistoryModalOpen(false)} className="px-6 py-2 bg-indigo-600 text-white rounded-lg font-bold">Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-xl font-bold text-gray-900">{editingCustomer ? 'Edit Customer' : 'Add New Customer'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600"><X size={24} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                <input type="text" name="name" required value={formData.name} onChange={handleInputChange} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                <input type="email" name="email" required value={formData.email} onChange={handleInputChange} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone</label>
                <input type="tel" name="phone" required value={formData.phone} onChange={handleInputChange} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-3 border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 font-medium">Cancel</button>
                <button type="submit" disabled={isSubmitting} className="flex-1 bg-indigo-600 text-white px-4 py-3 rounded-xl font-bold flex items-center justify-center gap-2">
                  {isSubmitting ? <Loader2 size={20} className="animate-spin" /> : (editingCustomer ? 'Save Changes' : 'Create Customer')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Customers;
