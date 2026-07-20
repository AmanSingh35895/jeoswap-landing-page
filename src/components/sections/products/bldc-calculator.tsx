"use client";

import { useState } from "react";


export function BldcCalculator() {
  const [fans, setFans] = useState(3);
  const [hours, setHours] = useState(12);
  const [rate, setRate] = useState(8);

  const oldPower = 100;
  const newPower = 28;
  const savingsW = oldPower - newPower;
  
  // (Watts / 1000) * hours * 365 * rate * fans
  const yearlySavings = Math.round((savingsW / 1000) * hours * 365 * rate * fans);

  return (
    <div className="overflow-hidden rounded-2xl sm:rounded-3xl border border-[#E5DFD2] bg-[#F5F2EA] shadow-2xl">
      <div className="flex flex-col">
        {/* Top/Left: Controls */}
        <div className="p-5 sm:p-6 md:p-8">
          <h3 className="font-headline mb-1 sm:mb-2 text-lg sm:text-xl font-bold text-[#1A1A1A]">Calculate Your Savings</h3>
          <p className="mb-5 sm:mb-6 text-[13px] sm:text-sm leading-relaxed text-[#6B6760]">
            See exactly how much money you save by switching from traditional induction fans to Jeoswap BLDC technology.
          </p>
          
          <div className="space-y-5 sm:space-y-6">
            <div>
              <div className="mb-2 sm:mb-3 flex justify-between text-[13px] sm:text-sm font-semibold">
                <span className="text-[#4A4741]">Number of Fans</span>
                <span className="text-[#2E7D32]">{fans} {fans === 1 ? 'Fan' : 'Fans'}</span>
              </div>
              <input 
                type="range" min="1" max="10" 
                value={fans} 
                onChange={(e) => setFans(Number(e.target.value))} 
                className="h-1.5 sm:h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#E5DFD2] accent-[#4CAF50]" 
              />
            </div>
            
            <div>
              <div className="mb-2 sm:mb-3 flex justify-between text-[13px] sm:text-sm font-semibold">
                <span className="text-[#4A4741]">Hours Used per Day</span>
                <span className="text-[#2E7D32]">{hours} hrs</span>
              </div>
              <input 
                type="range" min="4" max="24" 
                value={hours} 
                onChange={(e) => setHours(Number(e.target.value))} 
                className="h-1.5 sm:h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#E5DFD2] accent-[#4CAF50]" 
              />
            </div>
            
            <div>
              <div className="mb-2 sm:mb-3 flex justify-between text-[13px] sm:text-sm font-semibold">
                <span className="text-[#4A4741]">Electricity Rate (per Unit)</span>
                <span className="text-[#2E7D32]">₹{rate}</span>
              </div>
              <input 
                type="range" min="3" max="15" 
                value={rate} 
                onChange={(e) => setRate(Number(e.target.value))} 
                className="h-1.5 sm:h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#E5DFD2] accent-[#4CAF50]" 
              />
            </div>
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
              That pays for a new fan in less than a year!
            </p>
            
            <div className="mt-6 sm:mt-8 flex justify-center gap-3 sm:gap-4">
              <div className="flex-1 rounded-xl sm:rounded-2xl border border-white/10 bg-white/10 p-3 sm:p-4 shadow-lg backdrop-blur-md">
                <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-[#A5D6A7]">Jeoswap BLDC</div>
                <div className="mt-1 text-base sm:text-lg font-bold">{newPower}W</div>
              </div>
              <div className="flex-1 rounded-xl sm:rounded-2xl border border-black/10 bg-black/20 p-3 sm:p-4 shadow-lg backdrop-blur-md">
                <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-white/50">Normal Fan</div>
                <div className="mt-1 text-base sm:text-lg font-bold text-white/80">{oldPower}W</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
