import React, { useState } from 'react';
import { Heart, ShieldCheck, MapPin, Maximize2, BedDouble, Bath, MessageCircle, Phone, ArrowUpRight, Calculator } from 'lucide-react';

export default function PropertyCard({ 
  property, 
  isSaved, 
  onToggleSave, 
  onViewDetails, 
  onOpenEMI 
}) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const handleWhatsApp = (e) => {
    e.stopPropagation();
    const text = encodeURIComponent(
      `Hello, I am interested in "${property.title}" (${property.priceLabel}) in ${property.locality}, Nagpur on NagpurRealty. Please share more details.`
    );
    window.open(`https://wa.me/919876543210?text=${text}`, '_blank');
  };

  const handleCall = (e) => {
    e.stopPropagation();
    alert(`Calling Verified Advisor for ${property.title}...\nHelpline: +91 712 298 4400`);
  };

  return (
    <div 
      onClick={() => onViewDetails(property)}
      className="group bg-white rounded-2xl border border-slate-200/80 hover:border-blue-400 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
    >
      
      {/* Media Header */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <img 
          src={property.images[activeImageIndex] || property.images[0]} 
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Top Badges Overlay */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-1.5 flex-wrap">
            {property.verified && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/95 text-emerald-700 shadow-sm backdrop-blur-md">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                MahaRERA
              </span>
            )}
            {property.zeroBrokerage && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-[10px] font-extrabold bg-blue-600 text-white shadow-sm uppercase tracking-wider">
                0% Brokerage
              </span>
            )}
          </div>

          {/* Heart Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(property.id);
            }}
            className={`pointer-events-auto p-2 rounded-full backdrop-blur-md transition-all ${
              isSaved 
                ? 'bg-rose-500 text-white scale-110 shadow-md' 
                : 'bg-black/30 text-white hover:bg-white hover:text-rose-500'
            }`}
            title="Save Property"
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Thumbnail Dots */}
        {property.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2 py-1 rounded-full bg-black/40 backdrop-blur-sm pointer-events-auto">
            {property.images.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveImageIndex(idx);
                }}
                className={`w-2 h-2 rounded-full transition-all ${
                  activeImageIndex === idx ? 'bg-white w-4' : 'bg-white/60 hover:bg-white'
                }`}
              />
            ))}
          </div>
        )}

        {/* Posted By Tag */}
        <div className="absolute bottom-3 left-3">
          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-900/80 text-slate-200 backdrop-blur-sm">
            By {property.postedBy}
          </span>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        
        <div>
          {/* Price & Area Header */}
          <div className="flex items-baseline justify-between mb-1">
            <div className="flex items-baseline gap-2">
              <span className="text-xl sm:text-2xl font-extrabold text-slate-900">
                {property.priceLabel}
              </span>
              <span className="text-xs font-semibold text-slate-400">
                (₹{property.pricePerSqFt}/sq.ft)
              </span>
            </div>
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                onOpenEMI(property.price);
              }}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 hover:text-blue-800 bg-blue-50 px-2 py-0.5 rounded-md hover:bg-blue-100 transition-colors"
              title="Calculate EMI"
            >
              <Calculator className="w-3 h-3" />
              <span>EMI</span>
            </button>
          </div>

          {/* Property Title */}
          <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1 mb-1">
            {property.title}
          </h3>

          {/* Locality & Address */}
          <div className="flex items-center gap-1 text-xs text-slate-500 mb-3">
            <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
            <span className="truncate">{property.locality}, Nagpur</span>
          </div>

          {/* Property Quick Specs Pills */}
          <div className="grid grid-cols-3 gap-2 py-2.5 px-3 bg-slate-50 rounded-xl text-slate-700 text-xs mb-3 border border-slate-100">
            {property.bhk && (
              <div className="flex items-center gap-1.5">
                <BedDouble className="w-4 h-4 text-slate-400" />
                <span className="font-semibold">{property.bhk} BHK</span>
              </div>
            )}
            {property.bathrooms && (
              <div className="flex items-center gap-1.5">
                <Bath className="w-4 h-4 text-slate-400" />
                <span className="font-semibold">{property.bathrooms} Baths</span>
              </div>
            )}
            <div className="flex items-center gap-1.5 col-span-1">
              <Maximize2 className="w-4 h-4 text-slate-400" />
              <span className="font-semibold">{property.area} sq.ft</span>
            </div>
          </div>

          {/* Proximity Tag */}
          {property.proximity && property.proximity[0] && (
            <div className="text-[11px] text-slate-500 bg-sky-50 text-sky-800 px-2 py-1 rounded-md mb-4 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-500"></span>
              <span className="truncate">{property.proximity[0]}</span>
            </div>
          )}
        </div>

        {/* Footer CTAs */}
        <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
          
          {/* WhatsApp Connect */}
          <button
            onClick={handleWhatsApp}
            className="flex-1 py-2 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-xs flex items-center justify-center gap-1.5 border border-emerald-200 transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
            <span>WhatsApp</span>
          </button>

          {/* Call CTA */}
          <button
            onClick={handleCall}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            title="Call Advisor"
          >
            <Phone className="w-3.5 h-3.5" />
          </button>

          {/* View Details */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails(property);
            }}
            className="py-2 px-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-1 shadow-sm transition-colors"
          >
            <span>Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

        </div>

      </div>

    </div>
  );
}
