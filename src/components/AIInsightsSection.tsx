import React, { useState, useEffect } from 'react';
import { Sparkles, RefreshCw, AlertTriangle, TrendingUp, Clock, ShieldCheck, Zap } from 'lucide-react';
import { AQIData, AIInsight } from '../types';

interface AIInsightsSectionProps {
  selectedCity: AQIData;
}

export const AIInsightsSection: React.FC<AIInsightsSectionProps> = ({ selectedCity }) => {
  const [insight, setInsight] = useState<AIInsight | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [aiSource, setAiSource] = useState<string>('gemini-3.6-flash');

  const fetchAIInsights = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/ai/insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          city: selectedCity.city,
          aqi: selectedCity.aqi,
          pollutants: selectedCity.pollutants,
          weather: selectedCity.weather
        })
      });
      const data = await res.json();
      if (data.success) {
        setInsight(data.data);
        if (data.aiSource) setAiSource(data.aiSource);
      }
    } catch (err) {
      console.error('Failed to fetch AI Insights:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAIInsights();
  }, [selectedCity.id]);

  return (
    <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 shadow-2xl backdrop-blur-xl space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-tr from-emerald-400 via-cyan-400 to-blue-500 text-black font-extrabold shadow-lg shadow-emerald-500/20">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-white">Gemini Environmental Intelligence</h3>
              <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/30">
                {aiSource.includes('gemini') ? 'Gemini 3.6 Flash' : 'Rule Engine'}
              </span>
            </div>
            <p className="text-xs text-white/50">Generative atmospheric analysis and predictive forecasting for {selectedCity.city}.</p>
          </div>
        </div>

        <button
          onClick={fetchAIInsights}
          disabled={isLoading}
          className="flex items-center gap-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 text-xs font-semibold text-emerald-400 transition backdrop-blur-md disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          <span>Regenerate Analysis</span>
        </button>
      </div>

      {isLoading ? (
        <div className="py-12 text-center space-y-3">
          <Sparkles className="h-8 w-8 text-emerald-400 animate-spin mx-auto" />
          <p className="text-xs font-medium text-white/70">Synthesizing multi-pollutant satellite vectors & weather patterns...</p>
        </div>
      ) : insight ? (
        <div className="space-y-6">
          
          {/* Main AI Atmospheric Summary Box */}
          <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-2 backdrop-blur-md">
            <div className="flex items-center justify-between text-xs font-bold text-emerald-400">
              <span className="flex items-center gap-1.5">
                <Zap className="h-4 w-4" />
                Atmospheric Diagnosis & Key Observations
              </span>
              <span className="text-[11px] text-cyan-400 font-bold">
                AQI Trend: {insight.trend.toUpperCase()} ({insight.improvementPct > 0 ? `+${insight.improvementPct}%` : `${insight.improvementPct}%`})
              </span>
            </div>
            <p className="text-xs text-white/90 leading-relaxed font-medium">
              "{insight.summary}"
            </p>
          </div>

          {/* Key Pollution Drivers & Recommendations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-2 backdrop-blur-md">
              <h4 className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                <AlertTriangle className="h-3.5 w-3.5" />
                Primary Pollution Drivers
              </h4>
              <ul className="space-y-1.5 text-xs text-white/80">
                {insight.keyFactors.map((f, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-amber-400 font-bold">•</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-2 backdrop-blur-md">
              <h4 className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5" />
                Strategic AI Recommendations
              </h4>
              <ul className="space-y-1.5 text-xs text-white/80">
                {insight.recommendations.map((r, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">•</span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Predictive 24-Hour Timeline */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-semibold text-white/80 uppercase tracking-widest flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-emerald-400" />
                24-Hour Predictive AQI Forecast
              </h4>
              <div className="flex items-center gap-4 text-[11px] text-white/50">
                <span>Peak Window: <strong className="text-amber-400">{insight.peakHour}</strong></span>
                <span>Safest Window: <strong className="text-emerald-400">{insight.safetyWindow}</strong></span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {insight.forecast24h.map((fc, i) => (
                <div key={i} className="rounded-2xl bg-white/[0.03] border border-white/10 p-3.5 space-y-1.5 backdrop-blur-md">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">{fc.hour}</span>
                    <span className="text-xs font-bold text-emerald-400">AQI {fc.predictedAQI}</span>
                  </div>
                  <span className="inline-block text-[10px] font-semibold text-white/50">
                    Category: {fc.category}
                  </span>
                  <p className="text-[11px] text-white/60 leading-tight">
                    {fc.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      ) : null}
    </div>
  );
};
