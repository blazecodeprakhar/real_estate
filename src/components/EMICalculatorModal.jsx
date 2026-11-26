import React, { useState, useEffect } from 'react';
import { X, Calculator, IndianRupee, PieChart, ShieldCheck } from 'lucide-react';

export default function EMICalculatorModal({ 
  initialAmount = 5000000, 
  onClose 
}) {
  const [loanAmount, setLoanAmount] = useState(initialAmount);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);

  const [monthlyEMI, setMonthlyEMI] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalPayment, setTotalPayment] = useState(0);

  useEffect(() => {
    const P = parseFloat(loanAmount) || 0;
    const r = (parseFloat(interestRate) || 0) / 12 / 100;
    const n = (parseFloat(tenureYears) || 0) * 12;

    if (P > 0 && r > 0 && n > 0) {
      const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const total = emi * n;
      const interest = total - P;

      setMonthlyEMI(Math.round(emi));
      setTotalPayment(Math.round(total));
      setTotalInterest(Math.round(interest));
    }
  }, [loanAmount, interestRate, tenureYears]);

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200">
        
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-blue-900 to-indigo-900 text-white flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Calculator className="w-5 h-5 text-blue-400" />
              <span>Nagpur Home Loan EMI Calculator</span>
            </h3>
            <p className="text-xs text-blue-200 mt-0.5">Calculate monthly installments with prevailing bank interest rates</p>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          
          {/* Sliders Area */}
          <div className="space-y-4">
            
            {/* Loan Amount Slider */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1">
                <span>Loan Amount</span>
                <span className="text-blue-600 text-sm font-extrabold">{formatCurrency(loanAmount)}</span>
              </div>
              <input
                type="range"
                min={500000}
                max={20000000}
                step={100000}
                value={loanAmount}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>₹5 Lakh</span>
                <span>₹2 Crore</span>
              </div>
            </div>

            {/* Interest Rate */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1">
                <span>Interest Rate (% p.a.)</span>
                <span className="text-blue-600 text-sm font-extrabold">{interestRate}%</span>
              </div>
              <input
                type="range"
                min={7.0}
                max={14.0}
                step={0.1}
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>7.0% (SBI / HDFC)</span>
                <span>14.0%</span>
              </div>
            </div>

            {/* Tenure */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1">
                <span>Loan Tenure (Years)</span>
                <span className="text-blue-600 text-sm font-extrabold">{tenureYears} Years</span>
              </div>
              <input
                type="range"
                min={5}
                max={30}
                step={1}
                value={tenureYears}
                onChange={(e) => setTenureYears(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>5 Years</span>
                <span>30 Years</span>
              </div>
            </div>

          </div>

          {/* Results Summary Card */}
          <div className="p-5 rounded-2xl bg-gradient-to-tr from-slate-900 to-blue-950 text-white shadow-lg space-y-4">
            
            <div className="text-center border-b border-white/10 pb-3">
              <span className="text-xs text-blue-300 font-semibold uppercase tracking-wider">Estimated Monthly EMI</span>
              <div className="text-3xl font-extrabold text-white mt-1">
                {formatCurrency(monthlyEMI)}
                <span className="text-xs font-normal text-slate-300 ml-1">/ month</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Total Interest</span>
                <div className="text-sm font-extrabold text-amber-300 mt-0.5">{formatCurrency(totalInterest)}</div>
              </div>
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Total Amount Payable</span>
                <div className="text-sm font-extrabold text-emerald-300 mt-0.5">{formatCurrency(totalPayment)}</div>
              </div>
            </div>

          </div>

          <div className="text-center text-[11px] text-slate-500">
            *Partnered with SBI, HDFC, ICICI & Bank of Maharashtra for pre-approved home loan sanctions in Nagpur.
          </div>

        </div>

      </div>
    </div>
  );
}
