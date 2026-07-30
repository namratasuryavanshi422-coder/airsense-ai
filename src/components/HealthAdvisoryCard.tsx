import React from 'react';
import { HealthAdvisory, AQICategory } from '../types';
import { ShieldCheck, HeartPulse, Activity, Home, Wind, AlertCircle } from 'lucide-react';

interface HealthAdvisoryCardProps {
  advisory: HealthAdvisory;
  category: AQICategory;
  aqi: number;
  color: string;
}

export const HealthAdvisoryCard: React.FC<HealthAdvisoryCardProps> = ({
  advisory,
  category,
  aqi,
  color
}) => {
  const getOutdoorActivityStatus = (aqiVal: number) => {
    if (aqiVal <= 50) return { label: 'Optimal for Outdoor Sports', rating: '5/5', badgeColor: 'text-emerald-400 bg-emerald-500/10' };
    if (aqiVal <= 100) return { label: 'Good with Moderate Breaks', rating: '4/5', badgeColor: 'text-amber-400 bg-amber-500/10' };
    if (aqiVal <= 150) return { label: 'Reduce Prolonged Workouts', rating: '2/5', badgeColor: 'text-orange-400 bg-orange-500/10' };
    if (aqiVal <= 200) return { label: 'Switch to Indoor Exercise', rating: '1/5', badgeColor: 'text-red-400 bg-red-500/10' };
    return { label: 'Avoid Outdoor Workouts', rating: '0/5', badgeColor: 'text-purple-400 bg-purple-500/10' };
  };

  const outdoorStatus = getOutdoorActivityStatus(aqi);

  return (
    <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 shadow-2xl backdrop-blur-xl space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 backdrop-blur-md">
            <HeartPulse className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Public Health & Medical Advisory</h3>
            <p className="text-xs text-white/50">Actionable guidance aligned with EPA and WHO exposure safety protocols.</p>
          </div>
        </div>

        <span
          className="rounded-full px-3.5 py-1 text-xs font-bold border backdrop-blur-md"
          style={{ backgroundColor: `${color}20`, color: color, borderColor: `${color}50` }}
        >
          {category} (AQI {aqi})
        </span>
      </div>

      {/* Advisory Modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* General Population */}
        <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-2 backdrop-blur-md">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            General Public Safety
          </span>
          <p className="text-xs text-white/80 leading-relaxed">{advisory.general}</p>
        </div>

        {/* Sensitive Groups */}
        <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-2 backdrop-blur-md">
          <span className="text-xs font-bold text-amber-400 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-amber-400" />
            Sensitive Vulnerable Groups
          </span>
          <p className="text-xs text-white/80 leading-relaxed">{advisory.sensitive}</p>
        </div>

        {/* Outdoor Recreation Rating */}
        <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-2 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-white flex items-center gap-2">
              <Activity className="h-4 w-4 text-cyan-400" />
              Outdoor Activity Rating
            </span>
            <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${outdoorStatus.badgeColor}`}>
              {outdoorStatus.rating}
            </span>
          </div>
          <p className="text-xs text-white/80 leading-relaxed">{advisory.outdoor}</p>
        </div>

        {/* Mask Protection */}
        <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-2 backdrop-blur-md">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Wind className="h-4 w-4 text-blue-400" />
            Respiratory Mask Requirement
          </span>
          <p className="text-xs text-white/80 leading-relaxed">{advisory.mask}</p>
        </div>

        {/* Indoor Air Purification */}
        <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-2 md:col-span-2 backdrop-blur-md">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Home className="h-4 w-4 text-indigo-400" />
            Indoor Ventilation & Air Purification Protocol
          </span>
          <p className="text-xs text-white/80 leading-relaxed">{advisory.ventilation}</p>
        </div>
      </div>
    </div>
  );
};
