import React, { useState } from 'react';
import { CITIES_DATA } from '../data/mockCities';
import { AQIData } from '../types';
import { Layers, Plus, X, Award, BarChart3, Check } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';

interface CityCompareProps {
  initialCity: AQIData;
}

export const CityCompare: React.FC<CityCompareProps> = ({ initialCity }) => {
  const [selectedCities, setSelectedCities] = useState<AQIData[]>([
    initialCity,
    CITIES_DATA.find((c) => c.id === 'mumbai') || CITIES_DATA[1],
    CITIES_DATA.find((c) => c.id === 'bengaluru') || CITIES_DATA[2]
  ]);

  const [addCityModalOpen, setAddCityModalOpen] = useState(false);

  const handleAddCity = (city: AQIData) => {
    if (!selectedCities.some((c) => c.id === city.id)) {
      setSelectedCities([...selectedCities, city]);
    }
    setAddCityModalOpen(false);
  };

  const handleRemoveCity = (cityId: string) => {
    if (selectedCities.length > 2) {
      setSelectedCities(selectedCities.filter((c) => c.id !== cityId));
    }
  };

  // Find cleanest city
  const cleanestCity = [...selectedCities].sort((a, b) => a.aqi - b.aqi)[0];

  // Prepare chart data for Recharts
  const chartData = selectedCities.map((c) => ({
    city: c.city,
    AQI: c.aqi,
    'PM2.5': c.pollutants.pm25,
    PM10: c.pollutants.pm10,
    NO2: c.pollutants.no2,
    O3: c.pollutants.o3
  }));

  return (
    <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 shadow-2xl backdrop-blur-xl space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Layers className="h-4 w-4 text-emerald-400" />
            Multi-City Air Quality Matrix & Benchmarking
          </h3>
          <p className="text-xs text-white/50">Compare real-time pollution parameters across metros and regional stations.</p>
        </div>

        <button
          onClick={() => setAddCityModalOpen(true)}
          className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 px-5 py-2 text-xs font-extrabold text-black shadow-lg hover:scale-105 transition"
        >
          <Plus className="h-4 w-4" />
          Add City to Compare
        </button>
      </div>

      {/* Cleanest City Winner Badge */}
      <div className="rounded-2xl bg-emerald-500/15 border border-emerald-500/30 p-4 flex items-center justify-between backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30">
            <Award className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">Cleanest Air Quality Winner</span>
            <h4 className="text-sm font-bold text-white">{cleanestCity.city} ({cleanestCity.country})</h4>
          </div>
        </div>
        <div className="text-right">
          <span className="text-xl font-black text-emerald-400">AQI {cleanestCity.aqi}</span>
          <p className="text-[10px] text-white/50">{cleanestCity.category}</p>
        </div>
      </div>

      {/* Comparison Grid Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {selectedCities.map((city) => (
          <div
            key={city.id}
            className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-5 space-y-4 hover:border-white/20 transition backdrop-blur-md"
          >
            {selectedCities.length > 2 && (
              <button
                onClick={() => handleRemoveCity(city.id)}
                className="absolute top-3 right-3 text-white/40 hover:text-rose-400 transition"
              >
                <X className="h-4 w-4" />
              </button>
            )}

            <div className="flex items-center justify-between pr-6">
              <div>
                <h4 className="text-base font-bold text-white">{city.city}</h4>
                <p className="text-[11px] text-white/50">{city.country}</p>
              </div>
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl font-black text-sm text-black shadow-inner"
                style={{ backgroundColor: city.color }}
              >
                {city.aqi}
              </div>
            </div>

            <div className="space-y-2 text-xs divide-y divide-white/10 pt-1">
              <div className="flex justify-between py-1 text-white/80">
                <span className="text-white/50">Category:</span>
                <span className="font-bold" style={{ color: city.color }}>{city.category}</span>
              </div>
              <div className="flex justify-between py-1 text-white/80">
                <span className="text-white/50">PM2.5:</span>
                <span className="font-bold text-white">{city.pollutants.pm25} µg/m³</span>
              </div>
              <div className="flex justify-between py-1 text-white/80">
                <span className="text-white/50">PM10:</span>
                <span className="font-bold text-white">{city.pollutants.pm10} µg/m³</span>
              </div>
              <div className="flex justify-between py-1 text-white/80">
                <span className="text-white/50">NO2:</span>
                <span className="font-bold text-white">{city.pollutants.no2} ppb</span>
              </div>
              <div className="flex justify-between py-1 text-white/80">
                <span className="text-white/50">Temp & Humidity:</span>
                <span className="font-bold text-white">{city.weather.temp}°C | {city.weather.humidity}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Comparison Chart */}
      <div className="pt-4">
        <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-3 flex items-center gap-1.5">
          <BarChart3 className="h-4 w-4 text-emerald-400" />
          Comparative Pollutant Bar Chart
        </h4>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.08)" />
              <XAxis dataKey="city" stroke="rgba(255, 255, 255, 0.4)" fontSize={11} />
              <YAxis stroke="rgba(255, 255, 255, 0.4)" fontSize={11} />
              <Tooltip contentStyle={{ backgroundColor: 'rgba(8, 8, 8, 0.95)', borderColor: 'rgba(255, 255, 255, 0.15)', borderRadius: '16px', color: '#ffffff' }} />
              <Legend wrapperStyle={{ fontSize: '11px', color: '#e2e8f0' }} />
              <Bar dataKey="AQI" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="PM2.5" fill="#34d399" radius={[4, 4, 0, 0]} />
              <Bar dataKey="PM10" fill="#38bdf8" radius={[4, 4, 0, 0]} />
              <Bar dataKey="NO2" fill="#fbbf24" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Modal for adding city */}
      {addCityModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
          <div className="w-full max-w-md rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-2xl backdrop-blur-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h4 className="text-sm font-bold text-white">Select City to Compare</h4>
              <button onClick={() => setAddCityModalOpen(false)} className="text-white/40 hover:text-white">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 max-h-60 overflow-y-auto space-y-2">
              {CITIES_DATA.filter((c) => !selectedCities.some((sc) => sc.id === c.id)).map((city) => (
                <button
                  key={city.id}
                  onClick={() => handleAddCity(city)}
                  className="flex w-full items-center justify-between rounded-2xl bg-white/[0.03] border border-white/10 p-3 hover:bg-white/[0.08] transition text-left backdrop-blur-md"
                >
                  <div>
                    <p className="text-xs font-bold text-white">{city.city}, {city.country}</p>
                    <p className="text-[10px] text-white/50">AQI {city.aqi} • {city.category}</p>
                  </div>
                  <Plus className="h-4 w-4 text-emerald-400" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
