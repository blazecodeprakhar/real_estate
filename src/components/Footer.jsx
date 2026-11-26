import React from 'react';
import { Building2, ShieldCheck, Phone, Mail, MapPin, Heart } from 'lucide-react';

export default function Footer({ onSelectLocality }) {
  const seoLinks = [
    { title: 'Popular Searches in Nagpur', items: ['Flats in Wardha Road', '2 BHK in Besa', 'Flats in Manish Nagar', 'Plots in Jamtha Nagpur', 'Luxury Flats in Dharampeth'] },
    { title: 'Property by Type', items: ['MahaRERA Approved Flats', 'NMRDA Sanctioned Plots', 'Ready to Move Apartments', 'Commercial Offices in Nagpur', 'Villas & Row Houses'] },
    { title: 'Trending Micro-Markets', items: ['Wardha Road Metro', 'Besa Square', 'Koradi Road', 'Hingna MIDC', 'Trimurti Nagar'] },
  ];

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-12 border-t border-slate-900 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Nagpur<span className="text-blue-500">Realty</span>
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed text-xs max-w-sm">
              Maharashtra’s modern real estate platform. We connect prospective home buyers, tenants, and investors with 100% verified properties, direct developer zero-brokerage deals, and clear title NMRDA plots in Nagpur.
            </p>
            <div className="flex items-center gap-2 text-emerald-400 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Registered MahaRERA Facilitator: A50500099882</span>
            </div>
          </div>

          {/* Programmatic SEO Link Columns */}
          {seoLinks.map((col, idx) => (
            <div key={idx} className="space-y-3">
              <h4 className="text-white font-bold text-sm">{col.title}</h4>
              <ul className="space-y-2">
                {col.items.map((item, i) => (
                  <li key={i}>
                    <button 
                      onClick={() => onSelectLocality(item.replace(/Flats in |2 BHK in |Plots in |Luxury Flats in /, ''))}
                      className="hover:text-blue-400 transition-colors text-left"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        {/* Regulatory Disclaimer & Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500">
          <div>
            © 2026 NagpurRealty Technologies Pvt Ltd. All Rights Reserved.
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">MahaRERA Rules</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
