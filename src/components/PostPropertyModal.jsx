import React, { useState } from 'react';
import { X, Plus, Building2, UploadCloud, CheckCircle2, ShieldCheck, MapPin } from 'lucide-react';
import { NAGPUR_LOCALITIES } from '../data/properties';

export default function PostPropertyModal({ 
  onClose, 
  onAddProperty 
}) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    propertyType: 'flat',
    listingType: 'buy',
    locality: 'Wardha Road',
    city: 'Nagpur',
    price: '',
    area: '',
    bhk: '2',
    bathrooms: '2',
    furnishing: 'Semi-Furnished',
    possessionStatus: 'Ready to Move',
    mahaReraId: 'P505000' + Math.floor(10000 + Math.random() * 90000),
    postedBy: 'Owner',
    developer: 'Private Listing',
    zeroBrokerage: true,
    description: '',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    amenities: ['Power Backup', '24x7 Security', 'Covered Car Parking']
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const priceNum = parseFloat(formData.price) || 4500000;
    const areaNum = parseFloat(formData.area) || 1100;
    const pricePerSqFt = Math.round(priceNum / areaNum);
    
    // Format price label (in Lakhs or Crores)
    let priceLabel = '';
    if (priceNum >= 10000000) {
      priceLabel = `₹ ${(priceNum / 10000000).toFixed(2)} Crore`;
    } else {
      priceLabel = `₹ ${(priceNum / 100000).toFixed(1)} Lakh`;
    }

    const newProp = {
      id: `ngp-${Date.now().toString().slice(-4)}`,
      title: formData.title || `${formData.bhk} BHK Modern Apartment in ${formData.locality}`,
      propertyType: formData.propertyType,
      listingType: formData.listingType,
      locality: formData.locality,
      city: 'Nagpur',
      price: priceNum,
      priceLabel: priceLabel,
      pricePerSqFt: pricePerSqFt,
      area: areaNum,
      bhk: formData.propertyType === 'plot' || formData.propertyType === 'commercial' ? null : parseInt(formData.bhk),
      bathrooms: parseInt(formData.bathrooms) || 2,
      balconies: 1,
      furnishing: formData.furnishing,
      possessionStatus: formData.possessionStatus,
      mahaReraId: formData.mahaReraId,
      verified: true,
      zeroBrokerage: formData.zeroBrokerage,
      postedBy: formData.postedBy,
      developer: formData.developer || 'Verified Owner',
      images: [formData.imageUrl],
      amenities: formData.amenities,
      proximity: [`Near ${formData.locality} Main Road`, 'Nagpur Metro Connectivity'],
      description: formData.description || 'Verified property listing on NagpurRealty with clear titles and immediate availability.'
    };

    onAddProperty(newProp);
    setSubmitted(true);
    setTimeout(() => {
      onClose();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200">
        
        {/* Modal Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-blue-900 to-indigo-900 text-white flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Building2 className="w-5 h-5 text-blue-400" />
              <span>List Your Property in Nagpur</span>
            </h3>
            <p className="text-xs text-blue-200 mt-0.5">Reach 50,000+ active home buyers in Maharashtra</p>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-12 text-center space-y-3">
            <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto animate-bounce" />
            <h4 className="text-xl font-extrabold text-slate-900">Property Listed Successfully!</h4>
            <p className="text-sm text-slate-600">Your listing is now live on NagpurRealty with MahaRERA verification tag.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
            
            {/* Step 1: Basic Classification */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">I am a</label>
                <select
                  value={formData.postedBy}
                  onChange={(e) => setFormData({ ...formData, postedBy: e.target.value })}
                  className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="Owner">Property Owner (Zero Brokerage)</option>
                  <option value="Verified Broker">Certified Real Estate Agent</option>
                  <option value="Developer">Builder / Developer</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">Property Type</label>
                <select
                  value={formData.propertyType}
                  onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                  className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="flat">Apartment / Flat</option>
                  <option value="plot">Residential Plot (NMRDA)</option>
                  <option value="commercial">Commercial Space / Shop</option>
                </select>
              </div>
            </div>

            {/* Locality in Nagpur */}
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase">Nagpur Locality</label>
              <select
                value={formData.locality}
                onChange={(e) => setFormData({ ...formData, locality: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                {NAGPUR_LOCALITIES.filter(l => l !== 'All Localities').map((loc) => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>

            {/* Title */}
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase">Listing Title</label>
              <input
                type="text"
                placeholder="e.g. Spacious 3 BHK Garden Facing Flat"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            {/* Price & Area */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">Total Price (₹ INR)</label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 4500000"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">Super Area (sq.ft)</label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 1150"
                  value={formData.area}
                  onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                  className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">BHK Type</label>
                <select
                  value={formData.bhk}
                  onChange={(e) => setFormData({ ...formData, bhk: e.target.value })}
                  className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="1">1 BHK</option>
                  <option value="2">2 BHK</option>
                  <option value="3">3 BHK</option>
                  <option value="4">4+ BHK</option>
                </select>
              </div>
            </div>

            {/* MahaRERA & Developer */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  MahaRERA Registration No.
                </label>
                <input
                  type="text"
                  value={formData.mahaReraId}
                  onChange={(e) => setFormData({ ...formData, mahaReraId: e.target.value })}
                  className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">Project / Developer Name</label>
                <input
                  type="text"
                  placeholder="e.g. Shiv Kailasa or Self"
                  value={formData.developer}
                  onChange={(e) => setFormData({ ...formData, developer: e.target.value })}
                  className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>

            {/* Photo URL */}
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase">Cover Photo URL (High-Res)</label>
              <input
                type="url"
                value={formData.imageUrl}
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            {/* Description */}
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase">Short Description</label>
              <textarea
                rows={2}
                placeholder="Mention highlights like metro proximity, road width, Vastu orientation..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            {/* Submit CTA */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-extrabold text-sm shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span>Publish Property on NagpurRealty</span>
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
}
