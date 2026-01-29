
export interface User {
  id: string;
  email: string;
  businessName: string;
  fullName?: string;
  avatarUrl?: string;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  cost: number;
  stock: number;
  category: string;
  userId: string;
}

export interface Sale {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  total: number;
  date: string;
  userId: string;
  customerId?: string; // Linked customer ID
  customerName?: string; // Display name for the customer
  paymentStatus: 'Paid' | 'Pending';
  notes?: string; // Field to write specific details about the sale
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalSpent: number;
  balance: number; // Amount owed to the business
  userId: string;
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: 'Rent' | 'Utilities' | 'Supplies' | 'Marketing' | 'Other';
  date: string;
  userId: string;
}

export interface DashboardStats {
  totalSales: number;
  totalExpenses: number;
  netProfit: number;
  lowStockItems: number;
  recentSales: Sale[];
  salesByDay: { date: string; amount: number }[];
}
