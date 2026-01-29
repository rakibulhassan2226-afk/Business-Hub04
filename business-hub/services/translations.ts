
export type Language = 'en' | 'bn';

export const translations = {
  en: {
    // Navigation
    dashboard: 'Dashboard',
    inventory: 'Inventory',
    sales: 'Sales',
    customers: 'Customers',
    expenses: 'Expenses',
    reports: 'Reports',
    settings: 'Settings',
    signOut: 'Sign Out',
    quickSell: 'Quick Sell',
    
    // Dashboard
    welcomeBack: 'Welcome back!',
    todayOverview: "Here's what's happening today.",
    totalRevenue: 'Total Revenue',
    lowStock: 'Low Stock',
    inventoryItems: 'Inventory Items',
    salesCount: 'Sales Count',
    recentTransactions: 'Recent Transactions',
    viewAllSales: 'View All Sales',
    salesPerformance: 'Sales Performance',
    last7Days: 'Last 7 Days',
    
    // Sales
    salesHistory: 'Sales History',
    newSale: 'New Transaction',
    productName: 'Product Name',
    customer: 'Customer',
    quantity: 'Quantity',
    status: 'Status',
    amount: 'Amount',
    paid: 'Paid',
    due: 'Due (Pending)',
    notes: 'Additional Details (লেখার অপশন)',
    guest: 'Walk-in Guest',
    completeSale: 'Complete Sale',
    selectProduct: 'Select Product',
    availableStock: 'Available stock',
    grandTotal: 'Grand Total',
    
    // Inventory
    addProduct: 'Add Product',
    productDetails: 'Product Details',
    category: 'Category',
    sellingPrice: 'Selling Price',
    costPrice: 'Cost Price',
    sku: 'SKU',
    inStock: 'In Stock',
    searchPlaceholder: 'Search products or SKU...',
    
    // Customers
    totalCustomers: 'Total Customers',
    receivables: 'Total Receivables (পাবো)',
    transactionVolume: 'Total Transaction (লেনদেন)',
    balanceOwed: 'Balance Owed (বাকি)',
    history: 'History',
    addCustomer: 'Add Customer',
    
    // Expenses
    totalExpenses: 'Total Expenses',
    highestCategory: 'Highest Category',
    recordsFound: 'Records Found',
    description: 'Description',
    recordExpense: 'Record Expense',
    
    // Common
    cancel: 'Cancel',
    save: 'Save',
    edit: 'Edit',
    delete: 'Delete',
    loading: 'Loading your business insights...',
    noData: 'No records found.',
  },
  bn: {
    // Navigation
    dashboard: 'ড্যাশবোর্ড',
    inventory: 'ইনভেন্টরি/স্টক',
    sales: 'বিক্রি',
    customers: 'কাস্টমার',
    expenses: 'খরচ',
    reports: 'রিপোর্ট',
    settings: 'সেটিংস',
    signOut: 'লগ আউট',
    quickSell: 'দ্রুত বিক্রি',
    
    // Dashboard
    welcomeBack: 'স্বাগতম!',
    todayOverview: 'আপনার ব্যবসার আজকের অবস্থা দেখুন।',
    totalRevenue: 'মোট আয়',
    lowStock: 'স্টক কম',
    inventoryItems: 'মোট পণ্য',
    salesCount: 'মোট বিক্রি সংখ্যা',
    recentTransactions: 'সাম্প্রতিক লেনদেন',
    viewAllSales: 'সব বিক্রি দেখুন',
    salesPerformance: 'বিক্রয়ের চিত্র',
    last7Days: 'গত ৭ দিন',
    
    // Sales
    salesHistory: 'বিক্রির ইতিহাস',
    newSale: 'নতুন বিক্রি',
    productName: 'পণ্যের নাম',
    customer: 'কাস্টমার',
    quantity: 'পরিমাণ',
    status: 'অবস্থা',
    amount: 'টাকা',
    paid: 'পরিশোধিত',
    due: 'বাকি (বকেয়া)',
    notes: 'অতিরিক্ত তথ্য (লেখার অপশন)',
    guest: 'খুচরা খরিদ্দার',
    completeSale: 'বিক্রি সম্পন্ন করুন',
    selectProduct: 'পণ্য নির্বাচন করুন',
    availableStock: 'মজুদ আছে',
    grandTotal: 'মোট বিল',
    
    // Inventory
    addProduct: 'পণ্য যোগ করুন',
    productDetails: 'পণ্যের বিবরণ',
    category: 'ক্যাটাগরি',
    sellingPrice: 'বিক্রয় মূল্য',
    costPrice: 'ক্রয় মূল্য',
    sku: 'এসকিউ (SKU)',
    inStock: 'স্টকে আছে',
    searchPlaceholder: 'পণ্য বা এসকিউ দিয়ে খুঁজুন...',
    
    // Customers
    totalCustomers: 'মোট কাস্টমার',
    receivables: 'মোট পাওনা (বাকি)',
    transactionVolume: 'মোট লেনদেন',
    balanceOwed: 'পাওনা টাকা (বাকি)',
    history: 'ইতিহাস',
    addCustomer: 'কাস্টমার যোগ করুন',
    
    // Expenses
    totalExpenses: 'মোট খরচ',
    highestCategory: 'বেশি খরচ হয়েছে',
    recordsFound: 'মোট তথ্য',
    description: 'বিবরণ',
    recordExpense: 'খরচ যোগ করুন',
    
    // Common
    cancel: 'বাতিল',
    save: 'সংরক্ষণ',
    edit: 'এডিট',
    delete: 'ডিলিট',
    loading: 'লোড হচ্ছে...',
    noData: 'কোন তথ্য পাওয়া যায়নি।',
  }
};
