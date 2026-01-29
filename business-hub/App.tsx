
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { supabase } from './services/supabase';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Sales from './pages/Sales';
import Customers from './pages/Customers';
import Expenses from './pages/Expenses';
import Reports from './pages/Reports';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Settings from './pages/Settings';

const App: React.FC = () => {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const userContext = session?.user ? {
    email: session.user.email,
    businessName: session.user.user_metadata?.business_name || 'My Business',
    avatarUrl: session.user.user_metadata?.avatar_url
  } : null;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <LanguageProvider>
      <HashRouter>
        <Routes>
          <Route 
            path="/login" 
            element={!session ? <Login /> : <Navigate to="/dashboard" />} 
          />
          <Route 
            path="/signup" 
            element={!session ? <Signup /> : <Navigate to="/dashboard" />} 
          />
          
          <Route path="/" element={session ? <Layout user={userContext} onLogout={() => supabase.auth.signOut()}><Dashboard /></Layout> : <Navigate to="/login" />} />
          <Route path="/dashboard" element={session ? <Layout user={userContext} onLogout={() => supabase.auth.signOut()}><Dashboard /></Layout> : <Navigate to="/login" />} />
          <Route path="/inventory" element={session ? <Layout user={userContext} onLogout={() => supabase.auth.signOut()}><Inventory /></Layout> : <Navigate to="/login" />} />
          <Route path="/sales" element={session ? <Layout user={userContext} onLogout={() => supabase.auth.signOut()}><Sales /></Layout> : <Navigate to="/login" />} />
          <Route path="/customers" element={session ? <Layout user={userContext} onLogout={() => supabase.auth.signOut()}><Customers /></Layout> : <Navigate to="/login" />} />
          <Route path="/expenses" element={session ? <Layout user={userContext} onLogout={() => supabase.auth.signOut()}><Expenses /></Layout> : <Navigate to="/login" />} />
          <Route path="/reports" element={session ? <Layout user={userContext} onLogout={() => supabase.auth.signOut()}><Reports /></Layout> : <Navigate to="/login" />} />
          <Route path="/settings" element={session ? <Layout user={userContext} onLogout={() => supabase.auth.signOut()}><Settings /></Layout> : <Navigate to="/login" />} />

          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </HashRouter>
    </LanguageProvider>
  );
};

export default App;
