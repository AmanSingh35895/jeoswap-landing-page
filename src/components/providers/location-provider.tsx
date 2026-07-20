"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";

type LocationState = {
  status: "idle" | "requesting" | "granted" | "denied" | "unsupported";
  coords: { lat: number; lng: number } | null;
  city: string | null;
  region: string | null;
  country: string | null;
  error: string | null;
};

type LocationContextValue = LocationState & {
  requestPermission: () => Promise<void>;
};

const LocationContext = createContext<LocationContextValue | null>(null);

export function useLocation() {
  const ctx = useContext(LocationContext);
  if (!ctx) {
    throw new Error("useLocation must be used inside <LocationProvider>");
  }
  return ctx;
}

// A curated list of major cities for offline suggestions when geocoding is not available
const CITY_SUGGESTIONS = [
  "San Francisco, US",
  "New York, US",
  "Los Angeles, US",
  "Chicago, US",
  "Austin, US",
  "Seattle, US",
  "London, UK",
  "Berlin, DE",
  "Paris, FR",
  "Amsterdam, NL",
  "Toronto, CA",
  "Mumbai, IN",
  "Bangalore, IN",
  "Delhi, IN",
  "Hyderabad, IN",
  "Singapore, SG",
  "Tokyo, JP",
  "Sydney, AU",
  "Dubai, AE",
  "Nairobi, KE",
  "Lagos, NG",
  "Kigali, RW",
  "Dar es Salaam, TZ",
  "Kampala, UG",
  "Addis Ababa, ET",
  "Cape Town, ZA",
  "São Paulo, BR",
  "Mexico City, MX",
  "Stockholm, SE",
  "Oslo, NO",
  "Copenhagen, DK",
];

export { CITY_SUGGESTIONS };

async function reverseGeocode(
  lat: number,
  lng: number
): Promise<{ city: string | null; region: string | null; country: string | null }> {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&accept-language=en`,
      { headers: { "User-Agent": "Jeoswap/1.0" } }
    );
    if (!res.ok) throw new Error("Geocode failed");
    const data = await res.json();
    const addr = data.address || {};
    return {
      city: addr.city || addr.town || addr.village || addr.county || null,
      region: addr.state || addr.state_district || null,
      country: addr.country || null,
    };
  } catch {
    return { city: null, region: null, country: null };
  }
}

export function LocationProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<LocationState>({
    status: "idle",
    coords: null,
    city: null,
    region: null,
    country: null,
    error: null,
  });

  const requestPermission = useCallback(async () => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setState((s) => ({ ...s, status: "unsupported" }));
      return;
    }

    setState((s) => ({ ...s, status: "requesting", error: null }));

    try {
      const position = await new Promise<GeolocationPosition>(
        (resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject, {
            enableHighAccuracy: false,
            timeout: 10000,
            maximumAge: 600000, // 10 minutes
          });
        }
      );

      const { latitude, longitude } = position.coords;
      const geo = await reverseGeocode(latitude, longitude);

      setState({
        status: "granted",
        coords: { lat: latitude, lng: longitude },
        city: geo.city,
        region: geo.region,
        country: geo.country,
        error: null,
      });
    } catch (err) {
      if (
        err instanceof GeolocationPositionError &&
        err.code === err.PERMISSION_DENIED
      ) {
        setState((s) => ({
          ...s,
          status: "denied",
          error: "Location access was denied.",
        }));
      } else {
        setState((s) => ({
          ...s,
          status: "idle",
          error: "Could not retrieve location.",
        }));
      }
    }
  }, []);

  // Auto-request on mount
  useEffect(() => {
    // Small delay to avoid blocking initial render
    const timer = setTimeout(() => {
      if (state.status === "idle") {
        requestPermission();
      }
    }, 1500);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <LocationContext.Provider value={{ ...state, requestPermission }}>
      {children}
    </LocationContext.Provider>
  );
}
