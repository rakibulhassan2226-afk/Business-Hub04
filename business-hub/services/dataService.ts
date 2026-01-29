
import { supabase } from './supabase';
import { Product, Sale, Customer, Expense } from '../types';

export const dataService = {
  // Products
  getProducts: async () => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('name');
    if (error) throw error;
    return data as Product[];
  },

  addProduct: async (product: Omit<Product, 'id' | 'userId'>) => {
    const { data: userData } = await supabase.auth.getUser();
    const { data, error } = await supabase
      .from('products')
      .insert([{ ...product, userId: userData.user?.id }])
      .select();
    if (error) throw error;
    return data[0];
  },

  // Sales
  getSales: async () => {
    const { data, error } = await supabase
      .from('sales')
      .select('*')
      .order('date', { ascending: false });
    if (error) throw error;
    return data as Sale[];
  },

  addSale: async (sale: Omit<Sale, 'id' | 'userId'>) => {
    const { data: userData } = await supabase.auth.getUser();
    const userId = userData.user?.id;

    // 1. Insert the sale
    const { data: saleData, error: saleError } = await supabase
      .from('sales')
      .insert([{ ...sale, userId }])
      .select();
    if (saleError) throw saleError;

    // 2. Update Product Inventory
    const { data: product } = await supabase
      .from('products')
      .select('stock')
      .eq('id', sale.productId)
      .single();

    if (product) {
      const newStock = product.stock - sale.quantity;
      await supabase
        .from('products')
        .update({ stock: newStock })
        .eq('id', sale.productId);
    }

    // 3. Update Customer stats if linked
    if (sale.customerId) {
      const { data: customer } = await supabase
        .from('customers')
        .select('totalSpent, balance')
        .eq('id', sale.customerId)
        .single();

      if (customer) {
        const updates: any = {
          totalSpent: (customer.totalSpent || 0) + sale.total
        };
        if (sale.paymentStatus === 'Pending') {
          updates.balance = (customer.balance || 0) + sale.total;
        }
        await supabase
          .from('customers')
          .update(updates)
          .eq('id', sale.customerId);
      }
    }

    return saleData[0];
  },

  // Customers
  getCustomers: async () => {
    const { data, error } = await supabase
      .from('customers')
      .select('*')
      .order('name');
    if (error) throw error;
    return data as Customer[];
  },

  addCustomer: async (customer: Omit<Customer, 'id' | 'userId' | 'totalSpent' | 'balance'>) => {
    const { data: userData } = await supabase.auth.getUser();
    const { data, error } = await supabase
      .from('customers')
      .insert([{ 
        ...customer, 
        userId: userData.user?.id,
        totalSpent: 0,
        balance: 0
      }])
      .select();
    if (error) throw error;
    return data[0];
  },

  // Expenses
  getExpenses: async () => {
    const { data, error } = await supabase
      .from('expenses')
      .select('*')
      .order('date', { ascending: false });
    if (error) throw error;
    return data as Expense[];
  },

  addExpense: async (expense: Omit<Expense, 'id' | 'userId'>) => {
    const { data: userData } = await supabase.auth.getUser();
    const { data, error } = await supabase
      .from('expenses')
      .insert([{ ...expense, userId: userData.user?.id }])
      .select();
    if (error) throw error;
    return data[0];
  }
};
