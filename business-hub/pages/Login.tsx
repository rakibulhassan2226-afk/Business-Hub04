
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Loader2, AlertCircle, LayoutDashboard } from 'lucide-react';
import { supabase } from '../services/supabase';
import { useLanguage } from '../context/LanguageContext';

const Login: React.FC = () => {
  const { language } = useLanguage();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    
    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError(authError.message);
      setIsLoading(false);
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white">
      {/* Left Side: Branding Panel */}
      <div className="hidden md:flex md:w-1/2 bg-indigo-600 p-12 lg:p-20 flex-col justify-between text-white relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full -ml-20 -mb-20 blur-2xl"></div>

        <div className="relative z-10">
          <div className="flex items-center gap-3 text-2xl font-bold">
            <div className="bg-white text-indigo-600 p-2 rounded-xl shadow-lg">
              <LayoutDashboard size={24} />
            </div>
            {/* Removed "ম্যানেজ-মি" text from here as requested */}
          </div>
        </div>

        <div className="relative z-10 mb-10">
          <h2 className="text-4xl lg:text-6xl font-extrabold leading-tight mb-6">
            আপনার ব্যবসার <br />
            সকল হিসাব রাখুন <br />
            এক জায়গায়।
          </h2>
          <p className="text-indigo-100 text-lg lg:text-xl max-w-md font-medium">
            ক্ষুদ্র ও মাঝারি ব্যবসার জন্য এআই সমৃদ্ধ ম্যানেজমেন্ট সিস্টেম।
          </p>
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 bg-gray-50 md:bg-white">
        <div className="max-w-md w-full animate-in fade-in slide-in-from-right-4 duration-500">
          <div className="mb-8">
            <h1 className="text-4xl font-black text-gray-900 mb-2">স্বাগতম!</h1>
            <p className="text-gray-500">লগইন করতে আপনার তথ্য দিন</p>
          </div>

          <div className="bg-white p-2 rounded-3xl md:shadow-none shadow-sm">
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-2xl flex items-center gap-2 animate-pulse">
                <AlertCircle size={18} />
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 px-1">ইমেইল অ্যাড্রেস</label>
                <div className="relative group">
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-5 py-3.5 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all text-gray-900 font-medium placeholder:text-gray-400"
                    placeholder="your@business.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 px-1">পাসওয়ার্ড</label>
                <div className="relative group">
                  <input 
                    type="password" 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-5 py-3.5 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all text-gray-900 tracking-widest placeholder:tracking-normal"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black text-lg hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 shadow-xl shadow-indigo-100 disabled:opacity-70 group"
              >
                {isLoading ? (
                  <Loader2 size={24} className="animate-spin" />
                ) : (
                  <>
                    লগইন করুন
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-10 text-center">
              <p className="text-gray-500 font-medium">
                অ্যাকাউন্ট নেই? {' '}
                <Link to="/signup" className="text-indigo-600 font-black hover:underline ml-1">
                  অ্যাকাউন্ট খুলুন
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
