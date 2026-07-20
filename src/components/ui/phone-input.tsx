"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { ChevronDown, Search, Check } from "lucide-react";

interface CountryCode {
  code: string;
  dial: string;
  name: string;
  flag: string;
}

const countryCodes: CountryCode[] = [
  { code: "US", dial: "+1", name: "United States", flag: "🇺🇸" },
  { code: "CA", dial: "+1", name: "Canada", flag: "🇨🇦" },
  { code: "GB", dial: "+44", name: "United Kingdom", flag: "🇬🇧" },
  { code: "FR", dial: "+33", name: "France", flag: "🇫🇷" },
  { code: "DE", dial: "+49", name: "Germany", flag: "🇩🇪" },
  { code: "IT", dial: "+39", name: "Italy", flag: "🇮🇹" },
  { code: "ES", dial: "+34", name: "Spain", flag: "🇪🇸" },
  { code: "NL", dial: "+31", name: "Netherlands", flag: "🇳🇱" },
  { code: "SE", dial: "+46", name: "Sweden", flag: "🇸🇪" },
  { code: "NO", dial: "+47", name: "Norway", flag: "🇳🇴" },
  { code: "DK", dial: "+45", name: "Denmark", flag: "🇩🇰" },
  { code: "IN", dial: "+91", name: "India", flag: "🇮🇳" },
  { code: "CN", dial: "+86", name: "China", flag: "🇨🇳" },
  { code: "JP", dial: "+81", name: "Japan", flag: "🇯🇵" },
  { code: "KR", dial: "+82", name: "South Korea", flag: "🇰🇷" },
  { code: "SG", dial: "+65", name: "Singapore", flag: "🇸🇬" },
  { code: "AU", dial: "+61", name: "Australia", flag: "🇦🇺" },
  { code: "NZ", dial: "+64", name: "New Zealand", flag: "🇳🇿" },
  { code: "BR", dial: "+55", name: "Brazil", flag: "🇧🇷" },
  { code: "MX", dial: "+52", name: "Mexico", flag: "🇲🇽" },
  { code: "ZA", dial: "+27", name: "South Africa", flag: "🇿🇦" },
  { code: "AE", dial: "+971", name: "UAE", flag: "🇦🇪" },
  { code: "SA", dial: "+966", name: "Saudi Arabia", flag: "🇸🇦" },
  { code: "EG", dial: "+20", name: "Egypt", flag: "🇪🇬" },
  { code: "NG", dial: "+234", name: "Nigeria", flag: "🇳🇬" },
  { code: "KE", dial: "+254", name: "Kenya", flag: "🇰🇪" },
  { code: "TZ", dial: "+255", name: "Tanzania", flag: "🇹🇿" },
  { code: "UG", dial: "+256", name: "Uganda", flag: "🇺🇬" },
  { code: "RW", dial: "+250", name: "Rwanda", flag: "🇷🇼" },
  { code: "ET", dial: "+251", name: "Ethiopia", flag: "🇪🇹" },
];

interface PhoneInputProps {
  id: string;
  name: string;
  placeholder?: string;
  required?: boolean;
  className?: string;
  defaultCountryCode?: string;
  onChange?: (value: string) => void;
}

export function PhoneInput({
  id,
  name,
  placeholder = "Phone number",
  required = false,
  className = "",
  defaultCountryCode = "+1",
  onChange,
}: PhoneInputProps) {
  const [selectedCountry, setSelectedCountry] = useState<CountryCode>(
    countryCodes.find((c) => c.dial === defaultCountryCode) || countryCodes[0]
  );
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);

  const filteredCountries = searchQuery
    ? countryCodes.filter(
        (c) =>
          c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.dial.includes(searchQuery) ||
          c.code.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : countryCodes;

  const handlePhoneChange = (value: string) => {
    // Strip non-numeric characters for clean input
    const cleaned = value.replace(/[^\d]/g, "");
    setPhoneNumber(cleaned);
    onChange?.(`${selectedCountry.dial}${cleaned}`);
  };

  const handleCountrySelect = useCallback((country: CountryCode) => {
    setSelectedCountry(country);
    setIsOpen(false);
    setSearchQuery("");
    onChange?.(`${country.dial}${phoneNumber}`);
    // Refocus the phone input after selecting a country
    setTimeout(() => phoneInputRef.current?.focus(), 0);
  }, [phoneNumber, onChange]);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setSearchQuery("");
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Focus search input when dropdown opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Keyboard navigation: close on Escape
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false);
        setSearchQuery("");
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className="relative" ref={containerRef}>
      {/* Combined Input Container */}
      <div
        className={`flex items-stretch rounded-xl border border-transparent bg-[#1A1A1A]/[0.03] transition-all duration-200 focus-within:border-[#4CAF50]/30 focus-within:bg-white focus-within:shadow-[0_4px_16px_rgba(76,175,80,0.08)] hover:bg-[#1A1A1A]/[0.05] ${className}`}
      >
        {/* Country Code Trigger */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className={`group flex items-center gap-1.5 border-r border-[#E5DFD2] px-4 py-3 transition-colors hover:bg-black/[0.03] focus:outline-none ${
            isOpen
              ? "bg-black/[0.03]"
              : ""
          }`}
          style={{ borderTopLeftRadius: "0.75rem", borderBottomLeftRadius: "0.75rem" }}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-label={`Country code: ${selectedCountry.name} (${selectedCountry.dial})`}
        >
          <span className="text-[17px] leading-none" role="img" aria-label={selectedCountry.name}>
            {selectedCountry.flag}
          </span>
          <span className="text-[15px] font-medium text-[#1A1A1A] tabular-nums">
            {selectedCountry.dial}
          </span>
          <ChevronDown
            className={`h-4 w-4 text-[#9A958A] transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* Phone Number Input */}
        <input
          ref={phoneInputRef}
          id={id}
          type="tel"
          inputMode="numeric"
          value={phoneNumber}
          onChange={(e) => handlePhoneChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          className="flex-1 min-w-0 bg-transparent px-4 py-3.5 text-[15px] text-[#1A1A1A] outline-none placeholder:text-[#9A958A]"
          style={{ borderTopRightRadius: "0.75rem", borderBottomRightRadius: "0.75rem" }}
          aria-label="Phone number"
        />

        {/* Hidden input for form submission */}
        <input
          type="hidden"
          name={name}
          value={`${selectedCountry.dial}${phoneNumber}`}
        />
      </div>

      {/* Dropdown Panel */}
      {isOpen && (
        <div
          className="absolute left-0 right-0 z-50 mt-1.5 rounded-xl border border-outline-variant bg-white shadow-2xl shadow-black/8"
          style={{ top: "100%" }}
          role="listbox"
          aria-label="Select country"
        >
          {/* Search */}
          <div className="border-b border-outline-variant/60 p-2">
            <div className="flex items-center gap-2 rounded-lg bg-surface-container-low px-3 py-2">
              <Search className="h-4 w-4 flex-shrink-0 text-[#76777d]" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search countries..."
                className="w-full bg-transparent text-sm text-black outline-none placeholder:text-[#76777d]"
              />
            </div>
          </div>

          {/* Country List */}
          <div className="max-h-56 overflow-y-auto overscroll-contain py-1">
            {filteredCountries.length === 0 ? (
              <div className="px-4 py-6 text-center text-sm text-[#76777d]">
                No countries found
              </div>
            ) : (
              filteredCountries.map((country) => {
                const isSelected =
                  selectedCountry.code === country.code &&
                  selectedCountry.name === country.name;
                return (
                  <button
                    key={`${country.code}-${country.name}`}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleCountrySelect(country)}
                    className={`flex w-full items-center gap-3 px-3 py-2 text-left transition-colors hover:bg-surface-container-low focus:bg-surface-container-low focus:outline-none ${
                      isSelected
                        ? "bg-surface-container-low"
                        : ""
                    }`}
                  >
                    <span className="text-base leading-none flex-shrink-0" role="img" aria-label={country.name}>
                      {country.flag}
                    </span>
                    <span className="flex-1 min-w-0 text-sm font-medium text-black truncate">
                      {country.name}
                    </span>
                    <span className="text-sm tabular-nums text-[#76777d] flex-shrink-0">
                      {country.dial}
                    </span>
                    {isSelected && (
                      <Check className="h-4 w-4 flex-shrink-0 text-[#006e2d]" />
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}