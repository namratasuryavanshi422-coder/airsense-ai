import React from 'react';
import { Wind, ShieldCheck, Globe, Code2, Heart, Sparkles } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="mt-16 border-t border-white/10 bg-black/40 backdrop-blur-2xl text-white/50 py-12 text-xs">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-white/10 pb-8">
          
          {/* Brand */}
          <div className="space-y-2 max-w-sm">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-tr from-emerald-400 via-cyan-400 to-blue-500 text-black font-extrabold shadow-lg">
                <Wind className="h-5 w-5" />
              </div>
              <span className="font-bold text-white text-base tracking-tight">AirSense AI</span>
            </div>
            <p className="text-white/50 text-xs leading-relaxed">
              Real-time atmospheric intelligence platform featuring Gemini 3.6 Flash environmental analysis, 24-hour predictive forecasting, and interactive spatial maps.
            </p>
          </div>

          {/* Nav Quick Links */}
          <div className="flex flex-wrap gap-6 text-white/80 font-semibold">
            <button onClick={() => setActiveTab('dashboard')} className="hover:text-emerald-400 transition">Dashboard</button>
            <button onClick={() => setActiveTab('map')} className="hover:text-emerald-400 transition">Live Map</button>
            <button onClick={() => setActiveTab('analytics')} className="hover:text-emerald-400 transition">Historical Charts</button>
            <button onClick={() => setActiveTab('insights')} className="hover:text-emerald-400 transition">AI Insights</button>
            <button onClick={() => setActiveTab('compare')} className="hover:text-emerald-400 transition">Compare Cities</button>
            <button onClick={() => setActiveTab('admin')} className="hover:text-emerald-400 transition">Telemetry</button>
          </div>
        </div>

        {/* Bottom Attribution Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-white/40 text-[11px]">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Telemetry Status: <strong className="text-emerald-400">Operational</strong> (Sub-50ms)</span>
            <span>|</span>
            <span>APIs: OpenAQ, OpenWeather, Gemini 3.6 Flash</span>
          </div>

          <p className="text-center sm:text-right">
            AirSense AI Engine • Software Engineering Portfolio Showcase
          </p>
        </div>

      </div>
    </footer>
  );
};
