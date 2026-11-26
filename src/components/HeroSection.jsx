import React, { useState } from 'react';
import { Search, MapPin, Building, Home, Key, Compass, Sparkles } from 'lucide-react';
import { NAGPUR_LOCALITIES } from '../data/properties';

export default function HeroSection({ 
  searchQuery, 
  setSearchQuery, 
  selectedType, 
  setSelectedType, 
  selectedLocality, 
  setSelectedLocality,
  onSearch 
}) {
  const [activeTab, setActiveTab] = useState('buy');

  const tabs = [
    { id: 'buy', label: 'Buy Properties', icon: Home },
    { id: 'rent', label: 'Rent', icon: Key },
    { id: 'plot', label: 'Plots / Land (NMRDA)', icon: Compass },
    { id: 'commercial', label: 'Commercial Spaces', icon: Building },
  ];

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    if (tabId === 'plot') setSelectedType('plot');
    else if (tabId === 'commercial') setSelectedType('commercial');
    else setSelectedType('all');
  };

  const popularTags = [
    'Wardha Road Metro Corridor',
    'Besa 2 & 3 BHK',
    'Manish Nagar',
    'NMRDA Approved Plots',
    'Dharampeth Penthouses',
    'MIHAN SEZ Near Flats'
  ];

  return (
    <div className="relative bg-gradient-to-b from-blue-900 via-slate-900 to-slate-950 text-white pt-10 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      
      {/* Background Decorative Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-80 bg-blue-600/15 blur-[120px] pointer-events-none rounded-full" />

      <div className="relative max-w-5xl mx-auto text-center">
        
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-blue-200 mb-6 shadow-inner">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>Maharashtra & Nagpur's Smartest Real Estate Network</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
          Find Your Dream Home & Verified Plots in{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-300">
            Nagpur
          </span>
        </h1>

        <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-normal">
          100% MahaRERA registered projects, NMRDA sanctioned layouts, and direct developer pricing with zero brokerage.
        </p>

        {/* Tabbed Search Container */}
        <div className="mt-10 bg-white/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-3 sm:p-5 shadow-2xl border border-white/20 text-slate-800">
          
          {/* Tabs */}
          <div className="flex items-center gap-1 sm:gap-2 border-b border-slate-200/80 pb-3 mb-4 overflow-x-auto no-scrollbar">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                    isActive 
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Search Inputs Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
            
            {/* Locality Dropdown */}
            <div className="sm:col-span-4 relative">
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider text-left mb-1 ml-1">
                Nagpur Locality
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-blue-600 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={selectedLocality}
                  onChange={(e) => setSelectedLocality(e.target.value)}
                  className="w-full pl-9 pr-8 py-3 bg-slate-50 hover:bg-slate-100 focus:bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600 cursor-pointer appearance-none transition-all"
                >
                  {NAGPUR_LOCALITIES.map((loc) => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
                <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-xs">▼</div>
              </div>
            </div>

            {/* Keyword / Project Search */}
            <div className="sm:col-span-5 relative">
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider text-left mb-1 ml-1">
                Property / Builder / Keyword
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="e.g. 2 BHK, Shiv Kailasa, Luxury Villa..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3.5 py-3 bg-slate-50 hover:bg-slate-100 focus:bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all"
                />
              </div>
            </div>

            {/* Search Action Button */}
            <div className="sm:col-span-3 pt-4 sm:pt-4">
              <button
                onClick={onSearch}
                className="w-full py-3.5 px-6 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-700 hover:to-indigo-800 shadow-lg shadow-blue-600/30 hover:shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <Search className="w-4 h-4" />
                <span>Search Properties</span>
              </button>
            </div>

          </div>

          {/* Quick Trending Tags */}
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2 flex-wrap text-left">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Trending:</span>
            {popularTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSearchQuery(tag.split(' ')[0])}
                className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-blue-50 hover:text-blue-600 text-slate-600 font-medium transition-colors border border-slate-200/60"
              >
                {tag}
              </button>
            ))}
          </div>

        </div>

        {/* Key Metrics Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 text-center">
          <div className="p-3 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
            <div className="text-xl sm:text-2xl font-bold text-white">100%</div>
            <div className="text-xs text-slate-400">MahaRERA Verified</div>
          </div>
          <div className="p-3 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
            <div className="text-xl sm:text-2xl font-bold text-white">₹0</div>
            <div className="text-xs text-slate-400">Zero Brokerage Options</div>
          </div>
          <div className="p-3 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
            <div className="text-xl sm:text-2xl font-bold text-white">50+</div>
            <div className="text-xs text-slate-400">Nagpur Micro-Markets</div>
          </div>
          <div className="p-3 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
            <div className="text-xl sm:text-2xl font-bold text-white">Instant</div>
            <div className="text-xs text-slate-400">WhatsApp Owner Connect</div>
          </div>
        </div>

      </div>
    </div>
  );
}
