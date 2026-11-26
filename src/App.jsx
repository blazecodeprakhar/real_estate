import React, { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PropertyCard from './components/PropertyCard';
import PropertyDetailModal from './components/PropertyDetailModal';
import PostPropertyModal from './components/PostPropertyModal';
import AuthModal from './components/AuthModal';
import EMICalculatorModal from './components/EMICalculatorModal';
import LocalityInsights from './components/LocalityInsights';
import Footer from './components/Footer';
import { INITIAL_PROPERTIES, NAGPUR_LOCALITIES } from './data/properties';
import { SlidersHorizontal, CheckCircle2, AlertCircle, ArrowUpDown } from 'lucide-react';

export default function App() {
  // Properties State
  const [properties, setProperties] = useState(INITIAL_PROPERTIES);
  const [savedIds, setSavedIds] = useState(new Set(['ngp-001']));
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all'); // 'all', 'flat', 'plot', 'commercial'
  const [selectedLocality, setSelectedLocality] = useState('All Localities');
  const [bhkFilter, setBhkFilter] = useState('all'); // 'all', '1', '2', '3', '4'
  const [zeroBrokerageOnly, setZeroBrokerageOnly] = useState(false);
  const [sortBy, setSortBy] = useState('popular'); // 'popular', 'price-asc', 'price-desc'

  // Modals State
  const [activeDetailProperty, setActiveDetailProperty] = useState(null);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isEMIModalOpen, setIsEMIModalOpen] = useState(false);
  const [emiInitialPrice, setEmiInitialPrice] = useState(5000000);

  // User State
  const [currentUser, setCurrentUser] = useState(null);

  // Toggle Save / Wishlist
  const handleToggleSave = (id) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  // Add New Property (from PostPropertyModal)
  const handleAddProperty = (newProp) => {
    setProperties((prev) => [newProp, ...prev]);
  };

  // Open EMI Calculator Modal
  const handleOpenEMI = (price = 5000000) => {
    setEmiInitialPrice(price);
    setIsEMIModalOpen(true);
  };

  // Filtered & Sorted Properties
  const filteredProperties = useMemo(() => {
    let result = properties.filter((prop) => {
      // Saved only toggle
      if (showSavedOnly && !savedIds.has(prop.id)) return false;

      // Locality
      if (selectedLocality !== 'All Localities' && !prop.locality.toLowerCase().includes(selectedLocality.toLowerCase())) {
        return false;
      }

      // Property Type
      if (selectedType !== 'all' && prop.propertyType !== selectedType) {
        return false;
      }

      // BHK
      if (bhkFilter !== 'all') {
        if (!prop.bhk || prop.bhk.toString() !== bhkFilter) return false;
      }

      // Zero Brokerage
      if (zeroBrokerageOnly && !prop.zeroBrokerage) {
        return false;
      }

      // Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = prop.title.toLowerCase().includes(q);
        const matchLoc = prop.locality.toLowerCase().includes(q);
        const matchDev = prop.developer.toLowerCase().includes(q);
        const matchDesc = prop.description.toLowerCase().includes(q);
        if (!matchTitle && !matchLoc && !matchDev && !matchDesc) return false;
      }

      return true;
    });

    // Sorting
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [properties, savedIds, showSavedOnly, selectedLocality, selectedType, bhkFilter, zeroBrokerageOnly, searchQuery, sortBy]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      
      {/* Navbar */}
      <Navbar 
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onOpenPostProperty={() => setIsPostModalOpen(true)}
        currentUser={currentUser}
        onLogout={() => setCurrentUser(null)}
        savedCount={savedIds.size}
        onOpenSaved={() => setShowSavedOnly(!showSavedOnly)}
      />

      {/* Hero Section */}
      <HeroSection 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedType={selectedType}
        setSelectedType={setSelectedType}
        selectedLocality={selectedLocality}
        setSelectedLocality={setSelectedLocality}
        onSearch={() => {
          const el = document.getElementById('properties');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Main Properties Section */}
      <main id="properties" className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        
        {/* Filter & Sorting Bar */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm mb-8 space-y-3">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            
            {/* Title & Active Filter Count */}
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-extrabold text-slate-900">
                  {showSavedOnly ? 'Saved Wishlist Properties' : 'Verified Properties in Nagpur'}
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-700">
                  {filteredProperties.length} results
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Showing MahaRERA registered & title-cleared residential & commercial properties
              </p>
            </div>

            {/* Quick Filter Badges */}
            <div className="flex items-center gap-2 flex-wrap">
              
              {/* BHK Filters */}
              <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200 text-xs font-semibold text-slate-600">
                {['all', '1', '2', '3', '4'].map((b) => (
                  <button
                    key={b}
                    onClick={() => setBhkFilter(b)}
                    className={`px-3 py-1 rounded-lg transition-all ${
                      bhkFilter === b ? 'bg-white text-blue-600 shadow-sm font-bold' : 'hover:text-slate-900'
                    }`}
                  >
                    {b === 'all' ? 'All BHK' : `${b} BHK`}
                  </button>
                ))}
              </div>

              {/* Zero Brokerage Toggle */}
              <button
                onClick={() => setZeroBrokerageOnly(!zeroBrokerageOnly)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  zeroBrokerageOnly
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                0% Brokerage Only
              </button>

              {/* Sort Selector */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="popular">Most Popular</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>

            </div>

          </div>

          {/* If filtering active, show clear button */}
          {(selectedLocality !== 'All Localities' || searchQuery || bhkFilter !== 'all' || zeroBrokerageOnly || showSavedOnly) && (
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500">Filters applied</span>
              <button
                onClick={() => {
                  setSelectedLocality('All Localities');
                  setSearchQuery('');
                  setBhkFilter('all');
                  setZeroBrokerageOnly(false);
                  setShowSavedOnly(false);
                }}
                className="text-blue-600 font-bold hover:underline"
              >
                Reset All Filters
              </button>
            </div>
          )}

        </div>

        {/* Properties Grid */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map((prop) => (
              <PropertyCard
                key={prop.id}
                property={prop}
                isSaved={savedIds.has(prop.id)}
                onToggleSave={handleToggleSave}
                onViewDetails={setActiveDetailProperty}
                onOpenEMI={handleOpenEMI}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm max-w-lg mx-auto">
            <AlertCircle className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-900">No matching properties found</h3>
            <p className="text-xs text-slate-500 mt-1">Try expanding your search locality or adjusting your BHK filter.</p>
            <button
              onClick={() => {
                setSelectedLocality('All Localities');
                setSearchQuery('');
                setBhkFilter('all');
                setZeroBrokerageOnly(false);
                setShowSavedOnly(false);
              }}
              className="mt-4 px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-xl hover:bg-blue-700 transition-colors"
            >
              Show All Nagpur Properties
            </button>
          </div>
        )}

      </main>

      {/* Locality Market Trends & Insights */}
      <LocalityInsights 
        onSelectLocality={(loc) => {
          setSelectedLocality(loc);
          const el = document.getElementById('properties');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Footer */}
      <Footer 
        onSelectLocality={(loc) => {
          setSelectedLocality(loc);
          const el = document.getElementById('properties');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Modals */}
      {activeDetailProperty && (
        <PropertyDetailModal
          property={activeDetailProperty}
          onClose={() => setActiveDetailProperty(null)}
          onOpenEMI={handleOpenEMI}
        />
      )}

      {isPostModalOpen && (
        <PostPropertyModal
          onClose={() => setIsPostModalOpen(false)}
          onAddProperty={handleAddProperty}
        />
      )}

      {isAuthModalOpen && (
        <AuthModal
          onClose={() => setIsAuthModalOpen(false)}
          onLoginSuccess={(user) => setCurrentUser(user)}
        />
      )}

      {isEMIModalOpen && (
        <EMICalculatorModal
          initialAmount={emiInitialPrice}
          onClose={() => setIsEMIModalOpen(false)}
        />
      )}

    </div>
  );
}
