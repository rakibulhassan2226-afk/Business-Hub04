
import React, { useState, useEffect } from 'react';
import { Sparkles, Loader2, Download, Calendar } from 'lucide-react';
import { getBusinessInsights } from '../services/geminiService';
import { mockDb } from '../services/mockDb';
import { Product, Sale, Expense } from '../types';

const Reports: React.FC = () => {
  const [insights, setInsights] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<{ products: Product[], sales: Sale[], expenses: Expense[] }>({
    products: [], sales: [], expenses: []
  });

  useEffect(() => {
    const init = async () => {
      const p = await mockDb.getProducts('user-1');
      const s = await mockDb.getSales('user-1');
      const e = await mockDb.getExpenses('user-1');
      setData({ products: p, sales: s, expenses: e });
    };
    init();
  }, []);

  const handleGenerateInsights = async () => {
    setLoading(true);
    const result = await getBusinessInsights(data.products, data.sales, data.expenses);
    setInsights(result);
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports & Insights</h1>
          <p className="text-gray-500">Advanced analysis powered by Gemini AI.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors font-medium">
            <Download size={20} />
            Export Data
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-indigo-600 rounded-2xl p-8 text-white relative overflow-hidden shadow-xl">
          <div className="relative z-10 space-y-4">
            <div className="bg-indigo-400/30 w-12 h-12 rounded-xl flex items-center justify-center">
              <Sparkles size={24} />
            </div>
            <h2 className="text-2xl font-bold">Smart AI Advisor</h2>
            <p className="text-indigo-100 leading-relaxed">
              Get detailed performance analysis and actionable recommendations for your business based on current trends.
            </p>
            <button 
              onClick={handleGenerateInsights}
              disabled={loading}
              className="mt-4 bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-all flex items-center gap-2 disabled:opacity-70"
            >
              {loading ? <Loader2 size={20} className="animate-spin" /> : <Sparkles size={20} />}
              {loading ? 'Analyzing Data...' : 'Generate New Insights'}
            </button>
          </div>
          {/* Decorative Circle */}
          <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl"></div>
        </div>

        <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm flex flex-col justify-center text-center">
          <div className="mx-auto bg-gray-50 w-16 h-16 rounded-2xl flex items-center justify-center text-gray-400 mb-4">
            <Calendar size={32} />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">Automated Monthly Reports</h3>
          <p className="text-gray-500 mb-6">Schedule regular business summaries to be sent directly to your inbox.</p>
          <button className="text-indigo-600 font-semibold hover:underline">Setup Schedule</button>
        </div>
      </div>

      {insights && (
        <div className="bg-white rounded-2xl p-8 border border-indigo-100 shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
            <Sparkles size={24} className="text-indigo-600" />
            <h2 className="text-xl font-bold text-gray-900">AI Business Recommendations</h2>
          </div>
          <div className="prose prose-indigo max-w-none text-gray-700 leading-relaxed space-y-4">
            {/* Simple Markdown Rendering */}
            {insights.split('\n').map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Reports;
