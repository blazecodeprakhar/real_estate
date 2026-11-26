import React from 'react';
import { TrendingUp, MapPin, Train, Building, CheckCircle } from 'lucide-react';
import { PRICE_TRENDS } from '../data/properties';

export default function LocalityInsights({ onSelectLocality }) {
  return (
    <section id="localities" className="py-16 bg-slate-100/70 border-t border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2">
            <TrendingUp className="w-3.5 h-3.5" /> Market Intelligence
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Nagpur Real Estate Price Trends & Micro-Markets
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Real-time capital values, rental yields, and upcoming infrastructure corridors in Nagpur (2026-2027).
          </p>
        </div>

        {/* Localities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {PRICE_TRENDS.map((item, idx) => (
            <div 
              key={idx}
              onClick={() => onSelectLocality(item.locality)}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-500 cursor-pointer transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Locality</span>
                  <span className="text-xs font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    {item.growth}
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-slate-900 mt-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-blue-600" />
                  <span>{item.locality}</span>
                </h3>
                <div className="text-lg font-black text-blue-700 mt-2">
                  {item.avgPrice}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500 font-medium">
                {item.status}
              </div>
            </div>
          ))}
        </div>

        {/* Infrastructure Corridors Highlight */}
        <div className="mt-12 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
              <Train className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">Nagpur Metro Corridor</h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Orange & Aqua lines connecting MIHAN to Automotive Square and Prajapati Nagar to Lokmanya Nagar.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
              <Building className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">MIHAN SEZ & AIIMS Hub</h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Over 70,000 tech & medical professionals driving high rental yields across Wardha Road and Besa.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">Samruddhi Mahamarg Highway</h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Direct expressway access connecting Nagpur to Mumbai, boosting commercial and logistics real estate.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
