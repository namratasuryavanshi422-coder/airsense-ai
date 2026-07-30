import React from 'react';
import { RefreshCw, Star, MapPin, Wind, Thermometer, Droplets, Compass, ShieldAlert } from 'lucide-react';
import { AQIData } from '../types';

interface AQIGaugeCardProps {
  cityData: AQIData;
  onRefresh: () => void;
  isRefreshing: boolean;
  onToggleFavorite: (cityId: string) => void;
  isFavorite: boolean;
}

export const AQIGaugeCard: React.FC<AQIGaugeCardProps> = ({
  cityData,
  onRefresh,
  isRefreshing,
  onToggleFavorite,
  isFavorite
}) => {
  // Calculate SVG arc sweep angle (0 to 180 degrees)
  const clampedAQI = Math.min(500, Math.max(0, cityData.aqi));
  const percentage = clampedAQI / 500;
  const strokeDashoffset = 283 - 283 * percentage; // circumference for radius 45 is ~283

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 shadow-2xl backdrop-blur-xl transition-all hover:border-white/20">
      {/* Ambient Glow Effect */}
      <div
        className="absolute -top-16 -right-16 h-48 w-48 rounded-full blur-3xl opacity-25 pointer-events-none"
        style={{ backgroundColor: cityData.color }}
      />

      {/* Header Bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-white/10 text-emerald-400 border border-white/10 backdrop-blur-md">
            <MapPin className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              {cityData.city}
              <span className="text-xs font-normal text-white/50">({cityData.country})</span>
            </h2>
            <p className="text-[11px] font-medium text-emerald-400/80">{cityData.location}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onToggleFavorite(cityData.id)}
            className={`flex h-9 w-9 items-center justify-center rounded-2xl border transition backdrop-blur-md ${
              isFavorite
                ? 'bg-amber-500/20 border-amber-500/40 text-amber-400'
                : 'bg-white/5 border-white/10 text-white/50 hover:text-white hover:bg-white/10'
            }`}
            title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Star className={`h-4 w-4 ${isFavorite ? 'fill-amber-400 text-amber-400' : ''}`} />
          </button>

          <button
            onClick={onRefresh}
            disabled={isRefreshing}
            className="flex h-9 w-9 items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10 transition backdrop-blur-md disabled:opacity-50"
            title="Refresh Station Data"
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin text-emerald-400' : ''}`} />
          </button>
        </div>
      </div>

      {/* AQI Gauge Display */}
      <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Semi-circular Gauge SVG */}
        <div className="relative flex flex-col items-center justify-center p-2">
          <svg className="h-40 w-48 overflow-visible" viewBox="0 0 100 60">
            {/* Background Arc */}
            <path
              d="M 10 50 A 40 40 0 0 1 90 50"
              fill="none"
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="10"
              strokeLinecap="round"
            />
            {/* Value Arc */}
            <path
              d="M 10 50 A 40 40 0 0 1 90 50"
              fill="none"
              stroke={cityData.color}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray="126"
              strokeDashoffset={126 - 126 * percentage}
              className="transition-all duration-1000 ease-out drop-shadow-md"
            />
          </svg>

          {/* Number Overlay */}
          <div className="absolute top-12 flex flex-col items-center text-center">
            <span className="text-4xl font-black text-white tracking-tighter leading-none">{cityData.aqi}</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 mt-1">AQI Index</span>
          </div>
        </div>

        {/* AQI Details Panel */}
        <div className="flex-1 w-full space-y-3">
          <div className="flex items-center justify-between">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold border shadow-xs backdrop-blur-md"
              style={{
                backgroundColor: `${cityData.color}20`,
                color: cityData.color,
                borderColor: `${cityData.color}50`
              }}
            >
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: cityData.color }} />
              {cityData.category}
            </span>
            <span className="text-xs text-white/50 font-medium">Updated: {cityData.updatedAt}</span>
          </div>

          <div className="rounded-2xl bg-white/[0.03] p-3.5 border border-white/10 backdrop-blur-md">
            <div className="flex items-center justify-between text-xs">
              <span className="text-white/60">Primary Pollutant:</span>
              <span className="font-bold text-white px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15">
                {cityData.primaryPollutant} ({cityData.pollutants.pm25} µg/m³)
              </span>
            </div>
          </div>

          <p className="text-xs text-white/80 leading-relaxed bg-white/[0.02] p-3.5 rounded-2xl border border-white/10 backdrop-blur-md">
            <strong className="text-emerald-400">Health Advice:</strong> {cityData.healthAdvisory.general}
          </p>
        </div>
      </div>

      {/* Mini Weather Strip */}
      <div className="mt-6 grid grid-cols-4 gap-2.5 pt-4 border-t border-white/10 text-center">
        <div className="p-2.5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
          <Thermometer className="h-3.5 w-3.5 mx-auto text-amber-400 mb-1" />
          <span className="block text-[10px] text-white/50">Temp</span>
          <span className="text-xs font-bold text-white">{cityData.weather.temp}°C</span>
        </div>

        <div className="p-2.5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
          <Droplets className="h-3.5 w-3.5 mx-auto text-cyan-400 mb-1" />
          <span className="block text-[10px] text-white/50">Humidity</span>
          <span className="text-xs font-bold text-white">{cityData.weather.humidity}%</span>
        </div>

        <div className="p-2.5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
          <Wind className="h-3.5 w-3.5 mx-auto text-emerald-400 mb-1" />
          <span className="block text-[10px] text-white/50">Wind</span>
          <span className="text-xs font-bold text-white">{cityData.weather.windSpeed} km/h</span>
        </div>

        <div className="p-2.5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
          <Compass className="h-3.5 w-3.5 mx-auto text-purple-400 mb-1" />
          <span className="block text-[10px] text-white/50">UV Index</span>
          <span className="text-xs font-bold text-white">{cityData.weather.uvIndex} / 12</span>
        </div>
      </div>
    </div>
  );
};
