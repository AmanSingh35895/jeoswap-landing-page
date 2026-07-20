"use client";

import { useState } from "react";


export function EvCalculator() {
  const [km, setKm] = useState(100);

  // Simplified assumptions for Indian market
  const leadAcidCostPerKm = 1.8;
  const lithiumCostPerKm = 0.6; 
  
  const dailySavings = (leadAcidCostPerKm - lithiumCostPerKm) * km;
  // Assuming 330 working days a year
  const yearlySavings = Math.round(dailySavings * 330);

  return (
    <div className="overflow-hidden rounded-2xl sm:rounded-3xl border border-[#E5DFD2] bg-[#F5F2EA] shadow-2xl">
      <div className="flex flex-col">
        {/* Top/Left: Controls */}
        <div className="p-5 sm:p-6 md:p-8">
          <h3 className="font-headline mb-1 sm:mb-2 text-lg sm:text-xl font-bold text-[#1A1A1A]">Calculate Your ROI</h3>
          <p className="mb-5 sm:mb-6 text-[13px] sm:text-sm leading-relaxed text-[#6B6760]">
            See how much you save on charging costs and battery replacements by switching your E-Rickshaw to Jeoswap Lithium.
          </p>
          
          <div className="space-y-5 sm:space-y-6">
            <div>
              <div className="mb-2 sm:mb-3 flex justify-between text-[13px] sm:text-sm font-semibold">
                <span className="text-[#4A4741]">Daily Kilometers Driven</span>
                <span className="text-[#2E7D32]">{km} km</span>
              </div>
              <input 
                type="range" min="50" max="150" step="5"
                value={km} 
                onChange={(e) => setKm(Number(e.target.value))} 
                className="h-1.5 sm:h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#E5DFD2] accent-[#4CAF50]" 
              />
            </div>
          </div>

          <div className="mt-6 sm:mt-8 rounded-xl sm:rounded-2xl border border-[#4CAF50]/20 bg-[#EAF3EA] p-4 sm:p-5">
            <p className="text-[11px] sm:text-xs font-semibold leading-relaxed text-[#2E7D32]">
              💡 Lithium batteries charge 30% faster and last up to 4x longer than traditional Lead-Acid batteries, eliminating frequent replacement costs.
            </p>
          </div>
        </div>
        
        {/* Bottom/Right: Results */}
        <div className="relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] p-5 sm:p-6 text-white md:p-8">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl"></div>
          <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-black/10 blur-3xl"></div>
          
          <div className="relative z-10 w-full text-center">
            <p className="mb-1 sm:mb-2 text-[11px] sm:text-sm font-medium uppercase tracking-widest text-[#A5D6A7]">Your Yearly Savings</p>
            <div className="font-headline text-3xl sm:text-4xl font-bold md:text-5xl">
              ₹{yearlySavings.toLocaleString('en-IN')}
            </div>
            <p className="mt-2 sm:mt-4 text-[12px] sm:text-sm text-[#E8F5E9] opacity-90">
              That&apos;s extra profit directly in your pocket.
            </p>
            
            <div className="mt-6 sm:mt-8 flex justify-center gap-3 sm:gap-4">
              <div className="flex-1 rounded-xl sm:rounded-2xl border border-white/10 bg-white/10 p-3 sm:p-4 shadow-lg backdrop-blur-md">
                <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-[#A5D6A7]">Jeoswap Lithium</div>
                <div className="mt-1 text-base sm:text-lg font-bold">₹{lithiumCostPerKm}/km</div>
              </div>
              <div className="flex-1 rounded-xl sm:rounded-2xl border border-black/10 bg-black/20 p-3 sm:p-4 shadow-lg backdrop-blur-md">
                <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-white/50">Lead-Acid</div>
                <div className="mt-1 text-base sm:text-lg font-bold text-white/80">₹{leadAcidCostPerKm}/km</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
