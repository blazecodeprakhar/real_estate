import React, { useState } from 'react';
import { X, ShieldCheck, MapPin, BedDouble, Bath, Maximize2, Check, MessageCircle, Phone, Calendar, Calculator, Building, Share2 } from 'lucide-react';

export default function PropertyDetailModal({ 
  property, 
  onClose, 
  onOpenEMI 
}) {
  const [selectedImg, setSelectedImg] = useState(0);
  const [scheduleSent, setScheduleSent] = useState(false);
  const [inquiryForm, setInquiryForm] = useState({ name: '', phone: '', date: '' });

  if (!property) return null;

  const handleSchedule = (e) => {
    e.preventDefault();
    if (!inquiryForm.phone) {
      alert('Please enter your phone number');
      return;
    }
    setScheduleSent(true);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: property.title,
        text: `Check out this property in ${property.locality}, Nagpur on NagpurRealty!`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Property link copied to clipboard!');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200 my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Scroll Container */}
        <div className="max-h-[85vh] overflow-y-auto">
          
          {/* Main Visual Carousel */}
          <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full bg-slate-900">
            <img 
              src={property.images[selectedImg] || property.images[0]} 
              alt={property.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

            {/* Floating Top Info */}
            <div className="absolute top-4 left-4 flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-600 text-white flex items-center gap-1 shadow-md">
                <ShieldCheck className="w-3.5 h-3.5" />
                MahaRERA: {property.mahaReraId}
              </span>
              {property.zeroBrokerage && (
                <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-blue-600 text-white shadow-md">
                  Zero Brokerage
                </span>
              )}
            </div>

            {/* Bottom Title & Price */}
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <div className="text-2xl sm:text-3xl font-extrabold">
                {property.priceLabel}
                <span className="text-sm font-normal text-slate-300 ml-2">
                  (₹{property.pricePerSqFt}/sq.ft)
                </span>
              </div>
              <h2 className="text-base sm:text-xl font-bold mt-1 text-slate-100 line-clamp-1">
                {property.title}
              </h2>
              <div className="flex items-center gap-1 text-xs sm:text-sm text-slate-300 mt-1">
                <MapPin className="w-4 h-4 text-blue-400" />
                <span>{property.locality}, Nagpur, Maharashtra</span>
              </div>
            </div>
          </div>

          {/* Thumbnail Selector */}
          {property.images.length > 1 && (
            <div className="flex items-center gap-2 p-3 bg-slate-100 overflow-x-auto border-b border-slate-200">
              {property.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImg(i)}
                  className={`relative w-20 h-14 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                    selectedImg === i ? 'border-blue-600 scale-95 shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="thumb" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Details Body */}
          <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left 8 Cols: Overview, Amenities, Locality */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Quick Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/60">
                  <span className="text-[11px] font-bold text-slate-400 uppercase">Configuration</span>
                  <div className="text-base font-extrabold text-slate-900 mt-0.5">
                    {property.bhk ? `${property.bhk} BHK` : 'N/A'}
                  </div>
                </div>
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/60">
                  <span className="text-[11px] font-bold text-slate-400 uppercase">Super Area</span>
                  <div className="text-base font-extrabold text-slate-900 mt-0.5">
                    {property.area} sq.ft
                  </div>
                </div>
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/60">
                  <span className="text-[11px] font-bold text-slate-400 uppercase">Possession</span>
                  <div className="text-base font-extrabold text-emerald-600 mt-0.5">
                    {property.possessionStatus}
                  </div>
                </div>
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/60">
                  <span className="text-[11px] font-bold text-slate-400 uppercase">Furnishing</span>
                  <div className="text-base font-extrabold text-slate-900 mt-0.5">
                    {property.furnishing}
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-2">Property Overview</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {property.description}
                </p>
              </div>

              {/* Developer & Legal Verification Box */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 flex items-start gap-4">
                <div className="p-2.5 bg-blue-600 text-white rounded-xl">
                  <Building className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="text-xs font-bold text-blue-700 uppercase tracking-wider">Developer & Compliance</div>
                  <div className="text-sm font-extrabold text-slate-900 mt-0.5">{property.developer}</div>
                  <div className="text-xs text-slate-600 mt-1 flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-emerald-700 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      MahaRERA: {property.mahaReraId}
                    </span>
                    <span>•</span>
                    <span>Title Clear & NMRDA/NMC Verified</span>
                  </div>
                </div>
                <button 
                  onClick={handleShare}
                  className="p-2 text-slate-500 hover:text-blue-600 hover:bg-white rounded-lg transition-colors"
                  title="Share"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>

              {/* Amenities Grid */}
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-3">Society & Project Amenities</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {property.amenities.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-700">
                      <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Locality Advantages */}
              {property.proximity && property.proximity.length > 0 && (
                <div>
                  <h3 className="text-base font-bold text-slate-900 mb-3">Nagpur Locality Advantages</h3>
                  <div className="space-y-2">
                    {property.proximity.map((point, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-700 bg-sky-50/70 p-2.5 rounded-xl border border-sky-100">
                        <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Right 4 Cols: Contact & Schedule Visit Form */}
            <div className="lg:col-span-4 space-y-4">
              
              {/* Direct Booking Box */}
              <div className="p-5 rounded-2xl bg-white border-2 border-blue-600/30 shadow-lg space-y-4">
                <div className="text-center">
                  <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Interested in this property?</span>
                  <h4 className="text-lg font-extrabold text-slate-900 mt-0.5">Book a Free Site Visit</h4>
                  <p className="text-xs text-slate-500 mt-1">Free pick & drop assistance in Nagpur</p>
                </div>

                {scheduleSent ? (
                  <div className="p-4 bg-emerald-50 rounded-xl text-center border border-emerald-200">
                    <Check className="w-8 h-8 text-emerald-600 mx-auto mb-1" />
                    <div className="text-sm font-bold text-emerald-800">Visit Scheduled!</div>
                    <div className="text-xs text-emerald-600 mt-1">Our Nagpur property coordinator will call you within 15 minutes.</div>
                  </div>
                ) : (
                  <form onSubmit={handleSchedule} className="space-y-3">
                    <div>
                      <label className="text-[11px] font-bold text-slate-500 uppercase">Your Name</label>
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. Rahul Sharma"
                        value={inquiryForm.name}
                        onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-500 uppercase">Mobile Number (OTP Verified)</label>
                      <input 
                        type="tel" 
                        required
                        placeholder="+91 98765 43210"
                        value={inquiryForm.phone}
                        onChange={(e) => setInquiryForm({ ...inquiryForm, phone: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-500 uppercase">Preferred Visit Date</label>
                      <input 
                        type="date" 
                        value={inquiryForm.date}
                        onChange={(e) => setInquiryForm({ ...inquiryForm, date: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-600/20 transition-all flex items-center justify-center gap-1.5"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Request Free Site Visit</span>
                    </button>
                  </form>
                )}

                {/* Instant Connect CTAs */}
                <div className="pt-2 border-t border-slate-100 space-y-2">
                  <button
                    onClick={() => {
                      const text = encodeURIComponent(`Hi, I want more details on "${property.title}" in ${property.locality}, Nagpur.`);
                      window.open(`https://wa.me/919876543210?text=${text}`, '_blank');
                    }}
                    className="w-full py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-xs flex items-center justify-center gap-2 border border-emerald-200 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-600" />
                    <span>WhatsApp Developer Directly</span>
                  </button>

                  <button
                    onClick={() => {
                      onClose();
                      onOpenEMI(property.price);
                    }}
                    className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                  >
                    <Calculator className="w-4 h-4 text-blue-600" />
                    <span>Calculate Monthly EMI</span>
                  </button>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
