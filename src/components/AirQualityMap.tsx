import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { AQIData } from '../types';
import { CITIES_DATA } from '../data/mockCities';
import { MapPin, Navigation, Info, ShieldAlert } from 'lucide-react';

interface AirQualityMapProps {
  selectedCity: AQIData;
  onSelectCity: (city: AQIData) => void;
}

export const AirQualityMap: React.FC<AirQualityMapProps> = ({ selectedCity, onSelectCity }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletInstance = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    if (!leafletInstance.current) {
      // Initialize Leaflet map centered on selected city or default India/Global view
      const map = L.map(mapRef.current, {
        center: [selectedCity.lat, selectedCity.lng],
        zoom: 5,
        zoomControl: false
      });

      // Dark theme tile layer
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap &copy; CARTO',
        maxZoom: 19
      }).addTo(map);

      // Add zoom control to top-right
      L.control.zoom({ position: 'topright' }).addTo(map);

      leafletInstance.current = map;
    } else {
      leafletInstance.current.setView([selectedCity.lat, selectedCity.lng], leafletInstance.current.getZoom());
    }

    const map = leafletInstance.current;

    // Clear existing markers
    map.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        map.removeLayer(layer);
      }
    });

    // Render city markers
    CITIES_DATA.forEach((city) => {
      const isSelected = city.id === selectedCity.id;
      
      const customIcon = L.divIcon({
        className: 'custom-aqi-marker',
        html: `
          <div style="
            background-color: ${city.color};
            color: #020617;
            font-weight: 800;
            font-size: 11px;
            padding: 3px 8px;
            border-radius: 12px;
            box-shadow: 0 4px 14px ${city.color}60;
            border: ${isSelected ? '2px solid #ffffff' : '1px solid rgba(255,255,255,0.4)'};
            transform: ${isSelected ? 'scale(1.2)' : 'scale(1)'};
            transition: all 0.2s ease;
            cursor: pointer;
            white-space: nowrap;
            display: flex;
            align-items: center;
            gap: 4px;
          ">
            <span>${city.city}</span>
            <span style="background: rgba(0,0,0,0.25); color: white; padding: 1px 5px; border-radius: 8px;">${city.aqi}</span>
          </div>
        `,
        iconSize: [80, 30],
        iconAnchor: [40, 15]
      });

      const marker = L.marker([city.lat, city.lng], { icon: customIcon }).addTo(map);

      // Create rich popup
      const popupContent = `
        <div style="font-family: system-ui, -apple-system, sans-serif; padding: 4px; color: #f8fafc; min-width: 180px;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 6px;">
            <strong style="font-size: 14px; color: #ffffff;">${city.city}</strong>
            <span style="background-color: ${city.color}; color: #020617; padding: 2px 6px; border-radius: 8px; font-weight: 800; font-size: 11px;">
              AQI ${city.aqi}
            </span>
          </div>
          <div style="font-size: 11px; color: #94a3b8; margin-bottom: 8px;">
            Category: <strong style="color: ${city.color};">${city.category}</strong><br/>
            Temp: ${city.weather.temp}°C | PM2.5: ${city.pollutants.pm25} µg/m³
          </div>
          <button id="pop-btn-${city.id}" style="
            width: 100%;
            background: linear-gradient(to right, #06b6d4, #2563eb);
            color: white;
            border: none;
            padding: 6px 12px;
            border-radius: 8px;
            font-size: 11px;
            font-weight: 600;
            cursor: pointer;
          ">
            Inspect Station Data
          </button>
        </div>
      `;

      marker.bindPopup(popupContent, {
        className: 'dark-leaflet-popup'
      });

      marker.on('popupopen', () => {
        const btn = document.getElementById(`pop-btn-${city.id}`);
        if (btn) {
          btn.onclick = () => {
            onSelectCity(city);
          };
        }
      });
    });

  }, [selectedCity, onSelectCity]);

  const handleCenterOnSelected = () => {
    if (leafletInstance.current) {
      leafletInstance.current.setView([selectedCity.lat, selectedCity.lng], 8, { animate: true });
    }
  };

  return (
    <div className="relative h-[600px] w-full rounded-[2rem] border border-white/10 bg-white/[0.03] overflow-hidden shadow-2xl backdrop-blur-xl">
      {/* Map Container */}
      <div ref={mapRef} className="h-full w-full z-10" />

      {/* Floating Map Controls */}
      <div className="absolute top-4 left-4 z-20 flex flex-col gap-2">
        <button
          onClick={handleCenterOnSelected}
          className="flex items-center gap-2 rounded-full bg-black/60 border border-white/15 px-4 py-2 text-xs font-semibold text-white shadow-2xl backdrop-blur-md hover:bg-black/80 transition"
        >
          <Navigation className="h-3.5 w-3.5 text-emerald-400" />
          Focus {selectedCity.city}
        </button>
      </div>

      {/* Map Legend */}
      <div className="absolute bottom-4 right-4 z-20 rounded-2xl bg-black/70 border border-white/15 p-3.5 shadow-2xl backdrop-blur-xl hidden sm:block max-w-xs">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-bold text-white uppercase tracking-widest">AQI Index Scale</span>
          <Info className="h-3.5 w-3.5 text-white/50" />
        </div>
        <div className="grid grid-cols-6 gap-1 text-[9px] font-extrabold text-black text-center">
          <div className="bg-emerald-400 py-1 rounded-lg">0-50</div>
          <div className="bg-amber-400 py-1 rounded-lg">51-100</div>
          <div className="bg-orange-400 py-1 rounded-lg">101-150</div>
          <div className="bg-red-500 py-1 rounded-lg text-white">151-200</div>
          <div className="bg-purple-500 py-1 rounded-lg text-white">201-300</div>
          <div className="bg-rose-950 py-1 rounded-lg text-rose-300 border border-rose-700">301+</div>
        </div>
      </div>
    </div>
  );
};
