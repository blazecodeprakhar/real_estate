import React, { useState } from 'react';
import { X, UserCheck, Shield, Phone, Sparkles, CheckCircle2 } from 'lucide-react';

export default function AuthModal({ 
  onClose, 
  onLoginSuccess 
}) {
  const [role, setRole] = useState('buyer'); // 'buyer', 'owner', 'broker'
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('');

  const roles = [
    { id: 'buyer', label: 'Buyer / Tenant', desc: 'Browse, save favorites & book free site visits' },
    { id: 'owner', label: 'Property Owner', desc: 'Post property with 0% brokerage & direct leads' },
    { id: 'broker', label: 'Broker / Builder', desc: 'Access B2B CRM, project leads & verification desk' }
  ];

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (!phone || phone.length < 10) {
      alert('Please enter a valid 10-digit mobile number');
      return;
    }
    setOtpSent(true);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    const userObj = {
      name: name || (role === 'buyer' ? 'Nagpur Buyer' : role === 'owner' ? 'Property Owner' : 'Certified Partner'),
      phone: phone,
      role: role
    };
    onLoginSuccess(userObj);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200">
        
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-slate-900 to-blue-950 text-white flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-blue-400 uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Secure Access
            </span>
            <h3 className="text-lg font-extrabold text-white">Login to NagpurRealty</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          
          {/* Role Switcher */}
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase block mb-2">Select Your Role</label>
            <div className="grid grid-cols-3 gap-2">
              {roles.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    setRole(r.id);
                    setOtpSent(false);
                  }}
                  className={`p-2.5 rounded-2xl text-center border-2 transition-all flex flex-col items-center justify-center ${
                    role === r.id 
                      ? 'border-blue-600 bg-blue-50/70 text-blue-900 shadow-sm font-bold' 
                      : 'border-slate-200 hover:border-slate-300 text-slate-600 font-medium'
                  }`}
                >
                  <span className="text-xs">{r.label}</span>
                </button>
              ))}
            </div>
          </div>

          {!otpSent ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">Your Full Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. Amit Deshmukh"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full mt-1 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">Mobile Number</label>
                <div className="relative mt-1">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500">+91</span>
                  <input 
                    type="tel" 
                    required
                    placeholder="98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-12 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md shadow-blue-600/20 transition-all flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Send OTP Verification</span>
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="p-3 bg-blue-50 rounded-xl text-xs text-blue-800 border border-blue-200 text-center">
                OTP sent to <span className="font-bold">+91 {phone}</span>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">Enter 4-Digit OTP</label>
                <input 
                  type="text" 
                  maxLength={4}
                  required
                  placeholder="1234"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full mt-1 text-center tracking-widest text-xl font-bold py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <span className="text-[11px] text-slate-400 mt-1 block text-center">For demo, enter any 4 digits (e.g. 1234)</span>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md shadow-emerald-600/20 transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Verify & Continue</span>
              </button>
            </form>
          )}

          {/* Trust footer */}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-center gap-2 text-slate-400 text-xs">
            <Shield className="w-3.5 h-3.5 text-emerald-500" />
            <span>MahaRERA & GDPR Compliant Data Encryption</span>
          </div>

        </div>

      </div>
    </div>
  );
}
