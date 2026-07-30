import React from 'react';
import {
  Wind,
  Sparkles,
  ShieldCheck,
  Globe,
  ArrowRight,
  TrendingUp,
  MapPin,
  Activity,
  Zap,
  BarChart2,
  CheckCircle2
} from 'lucide-react';
import { AQIData } from '../types';

interface HeroLandingProps {
  onExploreDashboard: () => void;
  onExploreMap: () => void;
  selectedCity: AQIData;
}

export const HeroLanding: React.FC<HeroLandingProps> = ({
  onExploreDashboard,
  onExploreMap,
  selectedCity
}) => {
  const stats = [
    { label: 'Active Station Sensors', value: '14,280+', change: '+12% this month', icon: Globe },
    { label: 'AI Forecast Precision', value: '96.4%', change: 'Powered by Gemini 3.6', icon: Sparkles },
    { label: 'Global Cities Tracked', value: '185+', change: 'Real-time telemetry', icon: Activity },
    { label: 'Health Alerts Pushed', value: '1.2M+', change: 'Zero-latency trigger', icon: Zap }
  ];

  const features = [
    {
      title: 'Hyperlocal AQI Telemetry',
      desc: 'Real-time monitoring of PM2.5, PM10, CO, NO2, SO2, and Ozone parameters measured every 60 seconds.',
      icon: Activity,
      gradient: 'from-emerald-400 to-cyan-500'
    },
    {
      title: 'Gemini AI Insights Engine',
      desc: 'Generates intelligent atmospheric summaries, identifying particulate drivers and predicting air quality shifts.',
      icon: Sparkles,
      gradient: 'from-cyan-400 to-blue-500'
    },
    {
      title: 'Interactive Spatial Heatmap',
      desc: 'Explore color-coded global and city-level atmospheric maps with precise geolocation pinpoints.',
      icon: MapPin,
      gradient: 'from-blue-400 to-indigo-500'
    },
    {
      title: 'Predictive 24-Hour Forecast',
      desc: 'Algorithmic forecasting pinpoints peak pollution hours and recommends optimal outdoor safety windows.',
      icon: TrendingUp,
      gradient: 'from-emerald-500 to-teal-600'
    }
  ];

  return (
    <div className="relative overflow-hidden pt-4 pb-16 text-white">

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Top Eyebrow Tag */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-1.5 text-xs font-bold text-emerald-400 border border-emerald-500/30 shadow-xl backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>AirSense AI v2.5 Engine Online</span>
            <span className="text-white/20">|</span>
            <span className="text-white/70">Powered by Gemini 3.6 & OpenAQ</span>
          </div>
        </div>

        {/* Main Headline */}
        <div className="mt-8 text-center max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Real-Time Air Quality Intelligence{' '}
            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Driven by AI
            </span>
          </h1>
          <p className="mt-6 text-base sm:text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
            Monitor real-time AQI, analyze 6 core atmospheric pollutants, receive predictive 24-hour health forecasts, and compare global cities with enterprise accuracy.
          </p>

          {/* Call to Action Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onExploreDashboard}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 px-8 py-4 text-sm font-extrabold text-black shadow-2xl shadow-emerald-500/20 transition-all hover:scale-105 focus:outline-none"
            >
              <Activity className="h-4 w-4" />
              <span>Launch Live Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              onClick={onExploreMap}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white/5 border border-white/10 px-8 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/10"
            >
              <MapPin className="h-4 w-4 text-emerald-400" />
              <span>Explore Interactive Map</span>
            </button>
          </div>
        </div>

        {/* Live Preview Floating Card */}
        <div className="mt-12 relative mx-auto max-w-4xl rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 shadow-2xl backdrop-blur-xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div
                className="flex h-16 w-16 items-center justify-center rounded-2xl shadow-inner font-black text-2xl text-white border border-white/20"
                style={{ backgroundColor: selectedCity.color }}
              >
                {selectedCity.aqi}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-white">{selectedCity.city}, {selectedCity.country}</span>
                  <span
                    className="rounded-full px-3 py-0.5 text-xs font-bold border backdrop-blur-md"
                    style={{ backgroundColor: `${selectedCity.color}20`, color: selectedCity.color, borderColor: `${selectedCity.color}50` }}
                  >
                    {selectedCity.category}
                  </span>
                </div>
                <p className="text-xs text-white/50 mt-1">
                  Primary Pollutant: <span className="text-white font-semibold">{selectedCity.primaryPollutant}</span> | Temp: {selectedCity.weather.temp}°C
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="flex-1 md:flex-none text-right">
                <p className="text-xs text-white/40 font-medium">Health Advisory</p>
                <p className="text-xs font-semibold text-white/90 line-clamp-1 max-w-[280px]">
                  {selectedCity.healthAdvisory.mask}
                </p>
              </div>
              <button
                onClick={onExploreDashboard}
                className="rounded-full bg-white/10 hover:bg-white/20 px-4 py-2 text-xs font-bold text-emerald-400 border border-white/15 transition backdrop-blur-md whitespace-nowrap"
              >
                Inspect Station →
              </button>
            </div>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={i}
                className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition hover:border-white/20 shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white/50">{stat.label}</span>
                  <Icon className="h-4 w-4 text-emerald-400" />
                </div>
                <p className="mt-2 text-2xl font-black text-white tracking-tight">{stat.value}</p>
                <p className="mt-1 text-[11px] font-bold text-emerald-400">{stat.change}</p>
              </div>
            );
          })}
        </div>

        {/* Feature Cards Grid */}
        <div className="mt-16">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-2xl font-extrabold text-white">Engineered for Environmental Precision</h2>
            <p className="text-xs text-white/50 mt-1">A comprehensive suite designed for public health, environmental researchers, and active citizens.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feat, i) => {
              const Icon = feat.icon;
              return (
                <div
                  key={i}
                  className="group relative rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06] shadow-2xl"
                >
                  <div className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-tr ${feat.gradient} text-black shadow-lg mb-4 font-bold`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">{feat.title}</h3>
                  <p className="mt-2 text-xs text-white/60 leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};
