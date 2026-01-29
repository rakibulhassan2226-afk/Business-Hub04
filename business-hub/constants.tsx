
import React from 'react';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  Receipt, 
  BarChart3, 
  Settings,
  LogOut
} from 'lucide-react';

export const NAV_ITEMS = [
  { label: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
  { label: 'Inventory', path: '/inventory', icon: <Package size={20} /> },
  { label: 'Sales', path: '/sales', icon: <ShoppingCart size={20} /> },
  { label: 'Customers', path: '/customers', icon: <Users size={20} /> },
  { label: 'Expenses', path: '/expenses', icon: <Receipt size={20} /> },
  { label: 'Reports', path: '/reports', icon: <BarChart3 size={20} /> },
  { label: 'Settings', path: '/settings', icon: <Settings size={20} /> },
];
