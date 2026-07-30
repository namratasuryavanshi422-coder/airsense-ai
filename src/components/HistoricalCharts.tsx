import React, { useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend
} from 'recharts';
import { getHistoricalData } from '../data/mockCities';
import { AQIData } from '../types';
import { Calendar, BarChart3, TrendingUp, PieChart as PieIcon, Download, Layers } from 'lucide-react';

interface HistoricalChartsProps {
  selectedCity: AQIData;
}

export const HistoricalCharts: React.FC<HistoricalChartsProps> = ({ selectedCity }) => {
  const [timeframe, setTimeframe] = useState<'24h' | '7d' | '30d' | '12m'>('24h');
  const [activeChartType, setActiveChartType] = useState<'line' | 'area' | 'bar' | 'pie'>('line');

  const historyData = getHistoricalData(selectedCity.id, timeframe);

  // Pollutant composition for pie chart
  const latestPoint = historyData[historyData.length - 1] || historyData[0];
  const pieData = [
    { name: 'PM2.5', value: latestPoint.pm25, color: '#34d399' },
    { name: 'PM10', value: latestPoint.pm10, color: '#38bdf8' },
    { name: 'NO2', value: latestPoint.no2, color: '#fbbf24' },
    { name: 'O3', value: latestPoint.o3, color: '#818cf8' },
    { name: 'SO2', value: latestPoint.so2, color: '#f87171' }
  ];

  const handleExportCSV = () => {
    const headers = 'Timestamp,AQI,PM2.5,PM10,CO,NO2,SO2,O3,Temperature\n';
    const rows = historyData
      .map((p) => `${p.timestamp},${p.aqi},${p.pm25},${p.pm10},${p.co},${p.no2},${p.so2},${p.o3},${p.temp}`)
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `AirSense_${selectedCity.city}_${timeframe}_Historical.csv`;
    a.click();
  };

  return (
    <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 shadow-2xl backdrop-blur-xl space-y-6">
      
      {/* Chart Control Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-emerald-400" />
            Historical Environmental Analytics ({selectedCity.city})
          </h3>
          <p className="text-xs text-white/50">Track air quality fluctuations, seasonal particulate trends, and gaseous dispersion.</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Timeframe Selector */}
          <div className="flex rounded-full bg-white/5 p-1 border border-white/10 backdrop-blur-md">
            {(['24h', '7d', '30d', '12m'] as const).map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`px-3 py-1 text-xs font-semibold rounded-full transition ${
                  timeframe === tf
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {tf.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Export CSV Button */}
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 rounded-full bg-white/5 hover:bg-white/10 px-4 py-1.5 text-xs font-semibold text-white border border-white/10 transition backdrop-blur-md"
          >
            <Download className="h-3.5 w-3.5 text-emerald-400" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Chart Type Toggle Tabs */}
      <div className="flex items-center gap-2 flex-wrap">
        <button
          onClick={() => setActiveChartType('line')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition backdrop-blur-md ${
            activeChartType === 'line'
              ? 'bg-white/15 text-white border border-white/20'
              : 'text-white/50 hover:text-white hover:bg-white/5'
          }`}
        >
          <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
          AQI Line Trend
        </button>

        <button
          onClick={() => setActiveChartType('area')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition backdrop-blur-md ${
            activeChartType === 'area'
              ? 'bg-white/15 text-white border border-white/20'
              : 'text-white/50 hover:text-white hover:bg-white/5'
          }`}
        >
          <Layers className="h-3.5 w-3.5 text-cyan-400" />
          PM2.5 vs PM10 Area
        </button>

        <button
          onClick={() => setActiveChartType('bar')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition backdrop-blur-md ${
            activeChartType === 'bar'
              ? 'bg-white/15 text-white border border-white/20'
              : 'text-white/50 hover:text-white hover:bg-white/5'
          }`}
        >
          <BarChart3 className="h-3.5 w-3.5 text-amber-400" />
          Gases Bar Breakdown
        </button>

        <button
          onClick={() => setActiveChartType('pie')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition backdrop-blur-md ${
            activeChartType === 'pie'
              ? 'bg-white/15 text-white border border-white/20'
              : 'text-white/50 hover:text-white hover:bg-white/5'
          }`}
        >
          <PieIcon className="h-3.5 w-3.5 text-indigo-400" />
          Pollutant Share
        </button>
      </div>

      {/* Main Recharts Display Area */}
      <div className="h-80 w-full pt-4">
        <ResponsiveContainer width="100%" height="100%">
          {activeChartType === 'line' ? (
            <LineChart data={historyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.08)" />
              <XAxis dataKey="timestamp" stroke="rgba(255, 255, 255, 0.4)" fontSize={11} />
              <YAxis stroke="rgba(255, 255, 255, 0.4)" fontSize={11} domain={[0, 'auto']} />
              <Tooltip
                contentStyle={{ backgroundColor: 'rgba(8, 8, 8, 0.95)', borderColor: 'rgba(255, 255, 255, 0.15)', borderRadius: '16px', color: '#ffffff' }}
              />
              <Line
                type="monotone"
                dataKey="aqi"
                name="Air Quality Index"
                stroke="#10b981"
                strokeWidth={3}
                dot={{ fill: '#10b981', r: 4 }}
                activeDot={{ r: 6, fill: '#34d399' }}
              />
            </LineChart>
          ) : activeChartType === 'area' ? (
            <AreaChart data={historyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.08)" />
              <XAxis dataKey="timestamp" stroke="rgba(255, 255, 255, 0.4)" fontSize={11} />
              <YAxis stroke="rgba(255, 255, 255, 0.4)" fontSize={11} />
              <Tooltip
                contentStyle={{ backgroundColor: 'rgba(8, 8, 8, 0.95)', borderColor: 'rgba(255, 255, 255, 0.15)', borderRadius: '16px', color: '#ffffff' }}
              />
              <Legend wrapperStyle={{ fontSize: '11px', color: '#e2e8f0' }} />
              <Area type="monotone" dataKey="pm25" name="PM2.5 (µg/m³)" stroke="#34d399" fill="#34d39920" strokeWidth={2} />
              <Area type="monotone" dataKey="pm10" name="PM10 (µg/m³)" stroke="#38bdf8" fill="#38bdf820" strokeWidth={2} />
            </AreaChart>
          ) : activeChartType === 'bar' ? (
            <BarChart data={historyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.08)" />
              <XAxis dataKey="timestamp" stroke="rgba(255, 255, 255, 0.4)" fontSize={11} />
              <YAxis stroke="rgba(255, 255, 255, 0.4)" fontSize={11} />
              <Tooltip
                contentStyle={{ backgroundColor: 'rgba(8, 8, 8, 0.95)', borderColor: 'rgba(255, 255, 255, 0.15)', borderRadius: '16px', color: '#ffffff' }}
              />
              <Legend wrapperStyle={{ fontSize: '11px', color: '#e2e8f0' }} />
              <Bar dataKey="no2" name="NO2 (ppb)" fill="#fbbf24" radius={[4, 4, 0, 0]} />
              <Bar dataKey="o3" name="Ozone (ppb)" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="so2" name="SO2 (ppb)" fill="#f87171" radius={[4, 4, 0, 0]} />
            </BarChart>
          ) : (
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ backgroundColor: 'rgba(8, 8, 8, 0.95)', borderColor: 'rgba(255, 255, 255, 0.15)', borderRadius: '16px', color: '#ffffff' }}
              />
            </PieChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};
