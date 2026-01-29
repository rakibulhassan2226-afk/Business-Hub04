
import { Product, Sale, Customer, Expense, User } from '../types';

// Initial Mock Data - Cleared for production-ready state
let MOCK_PRODUCTS: Product[] = [];
let MOCK_SALES: Sale[] = [];
let MOCK_CUSTOMERS: Customer[] = [];
let MOCK_EXPENSES: Expense[] = [];

export const mockDb = {
  getProducts: async (userId: string) => [...MOCK_PRODUCTS.filter(p => p.userId === userId)],
  getSales: async (userId: string) => [...MOCK_SALES.filter(s => s.userId === userId)].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
  getCustomers: async (userId: string) => [...MOCK_CUSTOMERS.filter(c => c.userId === userId)],
  getExpenses: async (userId: string) => [...MOCK_EXPENSES.filter(e => e.userId === userId)].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
  
  addProduct: async (userId: string, product: Omit<Product, 'id' | 'userId'>) => {
    const newProduct = { ...product, id: Math.random().toString(36).substr(2, 9), userId };
    MOCK_PRODUCTS.push(newProduct);
    return newProduct;
  },
  
  addSale: async (userId: string, sale: Omit<Sale, 'id' | 'userId'>) => {
    const newSale = { 
      ...sale, 
      id: 'S-' + Math.random().toString(36).substr(2, 5).toUpperCase(), 
      userId 
    };
    
    const product = MOCK_PRODUCTS.find(p => p.id === sale.productId);
    if (product) {
      if (product.stock < sale.quantity) throw new Error('Insufficient stock');
      product.stock -= sale.quantity;
    }

    // Update customer stats if linked
    if (sale.customerId) {
      const customer = MOCK_CUSTOMERS.find(c => c.id === sale.customerId);
      if (customer) {
        customer.totalSpent += sale.total;
        if (sale.paymentStatus === 'Pending') {
          customer.balance += sale.total;
        }
      }
    }

    MOCK_SALES.push(newSale);
    return newSale;
  },

  addCustomer: async (userId: string, customer: Omit<Customer, 'id' | 'userId' | 'totalSpent' | 'balance'>) => {
    const newCustomer = { 
      ...customer, 
      id: 'C-' + Math.random().toString(36).substr(2, 5).toUpperCase(), 
      userId,
      totalSpent: 0,
      balance: 0
    };
    MOCK_CUSTOMERS.push(newCustomer);
    return newCustomer;
  },

  updateCustomer: async (userId: string, customerId: string, data: Partial<Omit<Customer, 'id' | 'userId'>>) => {
    const index = MOCK_CUSTOMERS.findIndex(c => c.id === customerId && c.userId === userId);
    if (index !== -1) {
      MOCK_CUSTOMERS[index] = { ...MOCK_CUSTOMERS[index], ...data };
      return MOCK_CUSTOMERS[index];
    }
    throw new Error('Customer not found');
  },

  deleteCustomer: async (userId: string, customerId: string) => {
    MOCK_CUSTOMERS = MOCK_CUSTOMERS.filter(c => !(c.id === customerId && c.userId === userId));
    return true;
  },

  addExpense: async (userId: string, expense: Omit<Expense, 'id' | 'userId'>) => {
    const newExpense = { 
      ...expense, 
      id: 'E-' + Math.random().toString(36).substr(2, 5).toUpperCase(), 
      userId 
    };
    MOCK_EXPENSES.push(newExpense);
    return newExpense;
  },

  updateExpense: async (userId: string, expenseId: string, data: Partial<Omit<Expense, 'id' | 'userId'>>) => {
    const index = MOCK_EXPENSES.findIndex(e => e.id === expenseId && e.userId === userId);
    if (index !== -1) {
      MOCK_EXPENSES[index] = { ...MOCK_EXPENSES[index], ...data };
      return MOCK_EXPENSES[index];
    }
    throw new Error('Expense not found');
  },

  deleteExpense: async (userId: string, expenseId: string) => {
    MOCK_EXPENSES = MOCK_EXPENSES.filter(e => !(e.id === expenseId && e.userId === userId));
    return true;
  },

  getCustomerSales: async (userId: string, customerId: string) => {
    return MOCK_SALES.filter(s => s.userId === userId && s.customerId === customerId);
  }
};
