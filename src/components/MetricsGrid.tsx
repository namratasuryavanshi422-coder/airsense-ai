import React from 'react';
import { Pollutants, WeatherData } from '../types';
import { Activity, Wind, Eye, Gauge, Flame, CloudRain, Sun, AlertTriangle } from 'lucide-react';

interface MetricsGridProps {
  pollutants: Pollutants;
  weather: WeatherData;
}

export const MetricsGrid: React.FC<MetricsGridProps> = ({ pollutants, weather }) => {
  const pollutantCards = [
    {
      name: 'PM2.5',
      label: 'Fine Particulate Matter',
      val: `${pollutants.pm25} µg/m³`,
      safeLimit: 'Safe: < 15 µg/m³ (WHO)',
      status: pollutants.pm25 <= 15 ? 'Good' : pollutants.pm25 <= 35 ? 'Moderate' : pollutants.pm25 <= 75 ? 'Unhealthy' : 'Severe',
      statusColor: pollutants.pm25 <= 15 ? 'text-emerald-400 bg-emerald-500/10' : pollutants.pm25 <= 35 ? 'text-amber-400 bg-amber-500/10' : 'text-red-400 bg-red-500/10',
      icon: Activity,
      desc: 'Tiny respirable particles (<2.5µm) capable of deep pulmonary penetration.'
    },
    {
      name: 'PM10',
      label: 'Coarse Particulate Matter',
      val: `${pollutants.pm10} µg/m³`,
      safeLimit: 'Safe: < 45 µg/m³ (WHO)',
      status: pollutants.pm10 <= 45 ? 'Good' : pollutants.pm10 <= 100 ? 'Moderate' : 'Unhealthy',
      statusColor: pollutants.pm10 <= 45 ? 'text-emerald-400 bg-emerald-500/10' : pollutants.pm10 <= 100 ? 'text-amber-400 bg-amber-500/10' : 'text-red-400 bg-red-500/10',
      icon: Activity,
      desc: 'Dust, pollen, and mold spores (<10µm) irritating upper airways.'
    },
    {
      name: 'NO2',
      label: 'Nitrogen Dioxide',
      val: `${pollutants.no2} ppb`,
      safeLimit: 'Safe: < 25 ppb',
      status: pollutants.no2 <= 25 ? 'Good' : pollutants.no2 <= 50 ? 'Moderate' : 'Unhealthy',
      statusColor: pollutants.no2 <= 25 ? 'text-emerald-400 bg-emerald-500/10' : pollutants.no2 <= 50 ? 'text-amber-400 bg-amber-500/10' : 'text-red-400 bg-red-500/10',
      icon: Flame,
      desc: 'Emitted from vehicle combustion engines; causes bronchial reactivity.'
    },
    {
      name: 'O3',
      label: 'Ground-level Ozone',
      val: `${pollutants.o3} ppb`,
      safeLimit: 'Safe: < 50 ppb',
      status: pollutants.o3 <= 50 ? 'Good' : pollutants.o3 <= 70 ? 'Moderate' : 'Unhealthy',
      statusColor: pollutants.o3 <= 50 ? 'text-emerald-400 bg-emerald-500/10' : pollutants.o3 <= 70 ? 'text-amber-400 bg-amber-500/10' : 'text-red-400 bg-red-500/10',
      icon: Sun,
      desc: 'Formed via photochemical reaction between sunlight and exhaust gases.'
    },
    {
      name: 'CO',
      label: 'Carbon Monoxide',
      val: `${pollutants.co} ppm`,
      safeLimit: 'Safe: < 4 ppm',
      status: pollutants.co <= 4 ? 'Good' : 'Elevated',
      statusColor: pollutants.co <= 4 ? 'text-emerald-400 bg-emerald-500/10' : 'text-amber-400 bg-amber-500/10',
      icon: AlertTriangle,
      desc: 'Odorless gas reducing blood oxygen transport capacity.'
    },
    {
      name: 'SO2',
      label: 'Sulfur Dioxide',
      val: `${pollutants.so2} ppb`,
      safeLimit: 'Safe: < 20 ppb',
      status: pollutants.so2 <= 20 ? 'Good' : 'Elevated',
      statusColor: pollutants.so2 <= 20 ? 'text-emerald-400 bg-emerald-500/10' : 'text-amber-400 bg-amber-500/10',
      icon: Flame,
      desc: 'Produced by industrial fossil fuel combustion & refineries.'
    }
  ];

  const weatherCards = [
    { name: 'Visibility', val: `${weather.visibility} km`, icon: Eye, note: weather.visibility > 8 ? 'Optimal' : 'Reduced' },
    { name: 'Atmospheric Pressure', val: `${weather.pressure} hPa`, icon: Gauge, note: 'Stable' },
    { name: 'Wind Velocity', val: `${weather.windSpeed} km/h`, icon: Wind, note: weather.windSpeed > 15 ? 'Dispersive' : 'Stagnant' },
    { name: 'UV Index', val: `${weather.uvIndex} / 12`, icon: Sun, note: weather.uvIndex > 6 ? 'High UV' : 'Moderate' }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xs font-semibold text-emerald-400 tracking-widest uppercase flex items-center gap-2">
          <Activity className="h-4 w-4 text-emerald-400" />
          Pollutant Concentrations & Diagnostics
        </h3>
        <p className="text-xs text-white/50 mt-0.5">Real-time breakdown compared against WHO environmental safety benchmarks.</p>
      </div>

      {/* Pollutants Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {pollutantCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <div
              key={i}
              className="group relative rounded-2xl border border-white/10 bg-white/[0.03] p-4.5 backdrop-blur-xl transition duration-300 hover:border-white/25 hover:bg-white/[0.06] shadow-xl"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Icon className="h-3.5 w-3.5 text-emerald-400" />
                  {card.name}
                  <span className="text-[10px] text-white/40 font-normal">({card.label})</span>
                </span>
                <span className={`px-2.5 py-0.5 text-[10px] font-extrabold rounded-full backdrop-blur-md border border-white/10 ${card.statusColor}`}>
                  {card.status}
                </span>
              </div>

              <div className="mt-3 flex items-baseline justify-between">
                <span className="text-2xl font-black text-white tracking-tight">{card.val}</span>
                <span className="text-[10px] font-semibold text-white/40">{card.safeLimit}</span>
              </div>

              <p className="mt-2 text-[11px] text-white/60 leading-snug line-clamp-2">
                {card.desc}
              </p>
            </div>
          );
        })}
      </div>

      {/* Weather Parameters Strip */}
      <div className="pt-2">
        <h4 className="text-xs font-semibold text-white/70 uppercase tracking-widest mb-3">
          Meteorological Atmospheric Metrics
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {weatherCards.map((w, i) => {
            const Icon = w.icon;
            return (
              <div key={i} className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 flex items-center gap-3 backdrop-blur-md shadow-lg">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-emerald-400 shrink-0 border border-white/10">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <span className="block text-[10px] font-medium text-white/50">{w.name}</span>
                  <span className="text-sm font-bold text-white">{w.val}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
