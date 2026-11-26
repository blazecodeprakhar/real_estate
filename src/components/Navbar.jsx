import React from 'react';
import { Building2, Heart, PlusCircle, User, ShieldCheck, MapPin } from 'lucide-react';

export default function Navbar({ 
  onOpenAuth, 
  onOpenPostProperty, 
  currentUser, 
  onLogout,
  savedCount,
  onOpenSaved 
}) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & City Badge */}
          <div className="flex items-center gap-3">
            <a href="#" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-700 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
                <Building2 className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">
                  Nagpur<span className="text-blue-600">Realty</span>
                </span>
                <span className="text-[10px] font-semibold text-slate-400 tracking-wider uppercase -mt-1 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-500" /> MahaRERA Verified
                </span>
              </div>
            </a>

            {/* City Selector Pill */}
            <div className="hidden md:flex items-center gap-1.5 ml-4 px-3 py-1 bg-slate-100 hover:bg-slate-200 rounded-full text-xs font-semibold text-slate-700 cursor-pointer border border-slate-200">
              <MapPin className="w-3.5 h-3.5 text-blue-600" />
              <span>Nagpur, MH</span>
            </div>
          </div>

          {/* Quick Nav Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#properties" className="hover:text-blue-600 transition-colors">Properties</a>
            <a href="#localities" className="hover:text-blue-600 transition-colors">Nagpur Trends</a>
            <a href="#emi-calculator" className="hover:text-blue-600 transition-colors">EMI Calculator</a>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              0% Brokerage Available
            </span>
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-3">
            
            {/* Saved Wishlist Button */}
            <button 
              onClick={onOpenSaved}
              className="relative p-2.5 text-slate-600 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
              title="Saved Properties"
            >
              <Heart className="w-5 h-5" />
              {savedCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-600 text-white text-[11px] font-bold rounded-full flex items-center justify-center animate-pulse">
                  {savedCount}
                </span>
              )}
            </button>

            {/* Post Property Free Button */}
            <button 
              onClick={onOpenPostProperty}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-md shadow-blue-600/20 hover:shadow-lg transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Post Property <span className="bg-white/20 text-white text-[10px] px-1.5 py-0.5 rounded uppercase font-bold ml-1">Free</span></span>
            </button>

            {/* Auth / Profile Button */}
            {currentUser ? (
              <div className="flex items-center gap-2">
                <div className="flex flex-col text-right">
                  <span className="text-xs font-bold text-slate-900">{currentUser.name}</span>
                  <span className="text-[10px] text-blue-600 font-medium capitalize">{currentUser.role}</span>
                </div>
                <button 
                  onClick={onLogout}
                  className="px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-rose-600 hover:bg-slate-100 rounded-lg border border-slate-200"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button 
                onClick={onOpenAuth}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-blue-600 hover:bg-slate-100 border border-slate-200 transition-all"
              >
                <User className="w-4 h-4 text-slate-500" />
                <span>Login</span>
              </button>
            )}

          </div>

        </div>
      </div>
    </header>
  );
}
