
import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, Briefcase, Zap, Languages, User as UserIcon } from 'lucide-react';
import { NAV_ITEMS } from '../constants';
import QuickSellModal from './QuickSellModal';
import { useLanguage } from '../context/LanguageContext';

interface LayoutProps {
  children: React.ReactNode;
  user: { email: string; businessName: string; avatarUrl?: string } | null;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isQuickSellOpen, setIsQuickSellOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'bn' : 'en');
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-50">
      {/* Mobile Header */}
      <header className="md:hidden bg-white border-b px-4 py-3 flex items-center justify-between sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-2 text-indigo-600 font-bold text-xl">
          <Briefcase size={24} />
          <span>Hub</span>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={toggleLanguage}
            className="p-2 text-indigo-600 bg-indigo-50 rounded-lg flex items-center gap-1 font-bold text-xs"
          >
            <Languages size={18} />
            {language === 'en' ? 'BN' : 'EN'}
          </button>
          <button 
            onClick={() => setIsQuickSellOpen(true)}
            className="p-2 bg-indigo-50 text-indigo-600 rounded-lg"
          >
            <Zap size={20} fill="currentColor" />
          </button>
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-gray-600">
            {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Sidebar */}
      <aside className={`
        fixed inset-0 z-40 transform bg-white border-r w-64 transition-transform duration-300 ease-in-out md:relative md:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="h-full flex flex-col">
          <div className="hidden md:flex items-center gap-3 p-6 text-indigo-600 font-bold text-2xl">
            <Briefcase size={32} />
            <span>Business Hub</span>
          </div>

          <div className="px-4 mb-4 space-y-2">
            <button 
              onClick={() => {
                setIsQuickSellOpen(true);
                setIsSidebarOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white px-4 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
            >
              <Zap size={18} fill="currentColor" />
              {t.quickSell}
            </button>
            <button 
              onClick={toggleLanguage}
              className="w-full flex items-center justify-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-xl font-bold hover:bg-gray-200 transition-all"
            >
              <Languages size={18} />
              {language === 'en' ? 'বাংলা (Bangla)' : 'English'}
            </button>
          </div>

          <nav className="flex-1 px-4 py-2 space-y-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsSidebarOpen(false)}
                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                  ${isActive 
                    ? 'bg-indigo-50 text-indigo-700 font-bold' 
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'}
                `}
              >
                {item.icon}
                {t[item.label.toLowerCase() as keyof typeof t] || item.label}
              </NavLink>
            ))}
          </nav>

          <div className="p-4 border-t">
            <div className="flex items-center gap-3 px-4 py-3 mb-4">
              {user?.avatarUrl ? (
                <img 
                  src={user.avatarUrl} 
                  alt="Profile" 
                  className="w-10 h-10 rounded-full object-cover border-2 border-indigo-100 shadow-sm"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">
                  {user?.businessName?.charAt(0) || <UserIcon size={20} />}
                </div>
              )}
              <div className="overflow-hidden">
                <p className="text-sm font-semibold text-gray-900 truncate">{user?.businessName}</p>
                <p className="text-xs text-gray-500 truncate">{user?.email}</p>
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors font-bold"
            >
              <LogOut size={20} />
              {t.signOut}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <div className="flex-1 overflow-y-auto p-4 md:p-8 no-scrollbar">
          <div className="max-w-7xl mx-auto pb-20">
            {children}
          </div>
        </div>

        {/* Global Floating Action Button */}
        <button 
          onClick={() => setIsQuickSellOpen(true)}
          className="fixed bottom-6 right-6 z-30 w-16 h-16 bg-indigo-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-indigo-300 group"
          title={t.quickSell}
        >
          <Zap size={28} fill="currentColor" className="group-hover:animate-pulse" />
        </button>
      </main>

      <QuickSellModal 
        isOpen={isQuickSellOpen} 
        onClose={() => setIsQuickSellOpen(false)} 
      />

      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default Layout;
