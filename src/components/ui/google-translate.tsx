"use client";

import { useEffect, useState } from "react";
import { Globe } from "lucide-react";

export function GoogleTranslate() {
  const [isClient, setIsClient] = useState(false);
  const [currentLang, setCurrentLang] = useState("en");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsClient(true);
    
    if (!document.getElementById("google-translate-script")) {
      const script = document.createElement("script");
      script.id = "google-translate-script";
      script.src = "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);

      window.googleTranslateElementInit = () => {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "en",
            includedLanguages: "en,hi",
            layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
            autoDisplay: false,
          },
          "google_translate_element"
        );
      };
    }

    // Attempt to detect if Hindi is already active from cookies
    if (document.cookie.includes("googtrans=/en/hi")) {
      setCurrentLang("hi");
    }
  }, []);

  const toggleLanguage = () => {
    const nextLang = currentLang === "en" ? "hi" : "en";
    const host = window.location.hostname;
    const baseHost = host.startsWith("www.") ? host.substring(4) : host;
    
    if (nextLang === "en") {
      // Nuke all possible Google Translate cookies to force return to English
      const domains = [host, `.${host}`, baseHost, `.${baseHost}`];
      const paths = ["/", window.location.pathname];
      
      domains.forEach(d => {
        paths.forEach(p => {
          document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=${p};`;
          document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=${p}; domain=${d};`;
        });
      });
      
      // Just in case Google uses localStorage in some regions
      window.localStorage.removeItem("googtrans");
      window.sessionStorage.removeItem("googtrans");
    } else {
      // Set cookies for Hindi
      document.cookie = `googtrans=/en/hi; path=/`;
      document.cookie = `googtrans=/en/hi; path=/; domain=${host}`;
      document.cookie = `googtrans=/en/hi; path=/; domain=.${baseHost}`;
    }
    
    // Reload to apply changes
    window.location.reload();
  };

  if (!isClient) return null;

  return (
    <>
      {/* Hidden original widget */}
      <div 
        id="google_translate_element" 
        style={{ display: "none", width: 0, height: 0, overflow: "hidden" }}
      />
      
      {/* Custom Button UI */}
      <button
        onClick={toggleLanguage}
        className="group flex items-center gap-2 rounded-full border border-[#E5DFD2] bg-white px-3 py-2 text-[13px] font-medium text-[#1A1A1A] transition-all hover:border-[#4CAF50]/30 hover:bg-[#F5F2EA]"
      >
        <Globe className="h-4 w-4 text-[#4CAF50] transition-transform group-hover:rotate-12" />
        <span className="w-16 text-center font-bold">
          {currentLang === "en" ? "हिन्दी" : "English"}
        </span>
      </button>
    </>
  );
}

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    google: any;
    googleTranslateElementInit: () => void;
  }
}
