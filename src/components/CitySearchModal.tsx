import React, { useState } from 'react';
import { Search, X, MapPin, Star, History, Crosshair, Sparkles } from 'lucide-react';
import { AQIData } from '../types';
import { CITIES_DATA } from '../data/mockCities';

interface CitySearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCity: (city: AQIData) => void;
  recentSearches: string[];
  favoriteCities: string[];
  onToggleFavorite: (cityId: string) => void;
}

export const CitySearchModal: React.FC<CitySearchModalProps> = ({
  isOpen,
  onClose,
  onSelectCity,
  recentSearches,
  favoriteCities,
  onToggleFavorite
}) => {
  const [query, setQuery] = useState('');
  const [isLocating, setIsLocating] = useState(false);

  if (!isOpen) return null;

  const filteredCities = CITIES_DATA.filter((c) =>
    c.city.toLowerCase().includes(query.toLowerCase()) ||
    c.country.toLowerCase().includes(query.toLowerCase()) ||
    c.location.toLowerCase().includes(query.toLowerCase())
  );

  const handleLocateMe = () => {
    setIsLocating(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setIsLocating(false);
          // Pick closest city (e.g. Pune / Mumbai or closest coordinates)
          const lat = pos.coords.latitude;
          const lng = pos.coords.longitude;
          let minDist = Infinity;
          let closest = CITIES_DATA[0];
          for (const c of CITIES_DATA) {
            const d = Math.hypot(c.lat - lat, c.lng - lng);
            if (d < minDist) {
              minDist = d;
              closest = c;
            }
          }
          onSelectCity(closest);
          onClose();
        },
        () => {
          setIsLocating(false);
          // Default to Pune or Delhi if blocked
          onSelectCity(CITIES_DATA[0]);
          onClose();
        }
      );
    } else {
      setIsLocating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-black/70 backdrop-blur-md">
      <div className="relative w-full max-w-xl rounded-[2rem] border border-white/10 bg-white/[0.05] shadow-2xl p-6 overflow-hidden backdrop-blur-2xl">
        
        {/* Header Search Input */}
        <div className="flex items-center gap-3 border-b border-white/10 pb-4">
          <Search className="h-5 w-5 text-emerald-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search city (e.g. Delhi, Mumbai, Bengaluru, Tokyo, London)..."
            className="w-full bg-transparent text-sm font-medium text-white placeholder-white/40 focus:outline-none"
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-white/40 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="rounded-full bg-white/10 p-2 text-white/60 hover:text-white transition"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Locate Me Action */}
        <div className="mt-4 flex items-center justify-between">
          <button
            onClick={handleLocateMe}
            disabled={isLocating}
            className="flex items-center gap-2 rounded-full bg-emerald-500/20 border border-emerald-500/30 px-4 py-2 text-xs font-bold text-emerald-400 hover:bg-emerald-500/30 transition backdrop-blur-md"
          >
            <Crosshair className={`h-4 w-4 ${isLocating ? 'animate-spin' : ''}`} />
            <span>{isLocating ? 'Detecting GPS Coordinates...' : 'Use Current Device Location'}</span>
          </button>
        </div>

        {/* Recent Searches Chips */}
        {recentSearches.length > 0 && !query && (
          <div className="mt-4">
            <span className="text-[11px] font-semibold text-white/40 uppercase tracking-widest flex items-center gap-1.5 mb-2">
              <History className="h-3.5 w-3.5 text-white/40" />
              Recent Searches
            </span>
            <div className="flex flex-wrap gap-2">
              {recentSearches.map((cityName, idx) => {
                const cityObj = CITIES_DATA.find((c) => c.city.toLowerCase() === cityName.toLowerCase());
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      if (cityObj) {
                        onSelectCity(cityObj);
                        onClose();
                      }
                    }}
                    className="flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs font-semibold text-white hover:bg-white/10 transition backdrop-blur-md"
                  >
                    <MapPin className="h-3 w-3 text-emerald-400" />
                    <span>{cityName}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* City Results List */}
        <div className="mt-5 max-h-80 overflow-y-auto space-y-2 pr-1">
          {filteredCities.length > 0 ? (
            filteredCities.map((city) => {
              const isFav = favoriteCities.includes(city.id);
              return (
                <div
                  key={city.id}
                  className="group flex items-center justify-between rounded-2xl bg-white/[0.03] border border-white/10 p-3 hover:border-white/20 hover:bg-white/[0.06] transition cursor-pointer backdrop-blur-md"
                  onClick={() => {
                    onSelectCity(city);
                    onClose();
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-xl font-black text-sm text-black shadow-inner"
                      style={{ backgroundColor: city.color }}
                    >
                      {city.aqi}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white group-hover:text-emerald-400 transition">
                        {city.city}, <span className="text-xs font-normal text-white/50">{city.country}</span>
                      </h4>
                      <p className="text-[11px] text-white/40">{city.location}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className="text-xs font-bold px-3 py-0.5 rounded-full border backdrop-blur-md"
                      style={{ backgroundColor: `${city.color}20`, color: city.color, borderColor: `${city.color}40` }}
                    >
                      {city.category}
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(city.id);
                      }}
                      className="text-white/40 hover:text-amber-400 transition"
                    >
                      <Star className={`h-4 w-4 ${isFav ? 'fill-amber-400 text-amber-400' : ''}`} />
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="py-8 text-center text-white/50">
              <p className="text-xs">No matching cities found for "{query}".</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
