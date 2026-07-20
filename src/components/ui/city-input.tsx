"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { MapPin, Loader2 } from "lucide-react";
import { useLocation, CITY_SUGGESTIONS } from "@/components/providers/location-provider";

interface CityInputProps {
  name: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  error?: string;
  /** light (default) for white bg forms, dark for dark bg forms */
  theme?: "light" | "dark";
}

export function CityInput({
  name,
  value,
  onChange,
  placeholder = "City, Country",
  required = false,
  error,
  theme = "light",
}: CityInputProps) {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Build suggestions: user's detected city first, then filtered static list
  const suggestions = useMemo(() => {
    const results: string[] = [];

    // Add detected city at the top if we have it
    if (location.city) {
      const detected = location.country
        ? `${location.city}, ${location.country}`
        : location.city;
      results.push(detected);
    }

    // Filter static suggestions based on input
    const query = value.toLowerCase().trim();
    const filtered = CITY_SUGGESTIONS.filter((city) => {
      const lower = city.toLowerCase();
      // Exclude if it's the same as detected city
      if (results[0] && lower === results[0].toLowerCase()) return false;
      // Show all if no query, or filter
      return !query || lower.includes(query);
    });

    results.push(...filtered);
    return results.slice(0, 8); // Cap at 8 suggestions
  }, [value, location.city, location.country]);

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (city: string) => {
    onChange(city);
    setIsOpen(false);
    inputRef.current?.focus();
  };

  const hasError = !!error;

  const inputClasses = `w-full rounded-lg border ${
    hasError ? "border-rose-400/60 ring-1 ring-rose-400/30" : "border-[#E5DFD2]"
  } bg-[#EDE8DC] px-3.5 py-2.5 pl-9 text-[15px] text-[#1A1A1A] placeholder-[#9A958A] outline-none transition-all focus:border-transparent focus:ring-2 ${
    hasError ? "focus:ring-rose-400" : "focus:ring-[#4CAF50]"
  }`;

  return (
    <div className="relative" ref={containerRef}>
      <div className="relative">
        <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9A958A]" />
        <input
          ref={inputRef}
          name={name}
          type="text"
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => {
            setIsOpen(true);
          }}
          onBlur={() => {}}
          placeholder={placeholder}
          required={required}
          autoComplete="off"
          className={inputClasses}
        />
        {location.status === "requesting" && (
          <Loader2 className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-[#9A958A]" />
        )}
      </div>

      {/* Error message */}
      {hasError && (
        <p className={`mt-1.5 text-xs font-medium ${theme === "light" ? "text-rose-600" : "text-rose-400"}`}>
          {error}
        </p>
      )}

      {/* Suggestions dropdown */}
      {isOpen && suggestions.length > 0 && (
        <div
          className="absolute left-0 right-0 z-50 mt-1.5 rounded-xl border border-[#E5DFD2] bg-white shadow-[0_16px_44px_rgba(26,22,14,0.12)]"
          style={{ top: "100%" }}
        >
          <div className="max-h-48 overflow-y-auto py-1">
            {suggestions.map((city, i) => {
              const isDetected =
                i === 0 && location.city && city.includes(location.city);
              return (
                <button
                  key={city}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()} // prevent blur
                  onClick={() => handleSelect(city)}
                  className="flex w-full items-center gap-2.5 px-3 py-2 text-left text-sm text-[#1A1A1A] transition-colors hover:bg-[#F5F2EA]"
                >
                  <MapPin
                    className={`h-3.5 w-3.5 flex-shrink-0 ${
                      isDetected ? "text-[#2E7D32]" : "text-[#9A958A]"
                    }`}
                  />
                  <span className="flex-1 truncate">{city}</span>
                  {isDetected && (
                    <span className="flex-shrink-0 rounded-full bg-[#EAF3EA] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#2E7D32]">
                      Detected
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
