import React, { useState, useEffect } from 'react';
import { CITIES_DATA } from './data/mockCities';
import { AQIData, UserProfile, AlertRule, TriggeredAlert } from './types';
import { Navbar } from './components/Navbar';
import { HeroLanding } from './components/HeroLanding';
import { AQIGaugeCard } from './components/AQIGaugeCard';
import { MetricsGrid } from './components/MetricsGrid';
import { AirQualityMap } from './components/AirQualityMap';
import { CitySearchModal } from './components/CitySearchModal';
import { HistoricalCharts } from './components/HistoricalCharts';
import { HealthAdvisoryCard } from './components/HealthAdvisoryCard';
import { AIInsightsSection } from './components/AIInsightsSection';
import { CityCompare } from './components/CityCompare';
import { AlertsManager } from './components/AlertsManager';
import { AdminDashboard } from './components/AdminDashboard';
import { AccountSettingsModal } from './components/AccountSettingsModal';
import { Footer } from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [selectedCity, setSelectedCity] = useState<AQIData>(CITIES_DATA[0]); // Default Delhi
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Modals
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  // User State
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: 'Suryavanshi',
    email: 'namratasuryavanshi422@gmail.com',
    avatar: '',
    homeCity: 'Delhi',
    sensitivities: ['Asthma or Respiratory Conditions'],
    alertThreshold: 150,
    theme: 'dark',
    favorites: ['delhi', 'mumbai', 'bengaluru'],
    recentSearches: ['Delhi', 'Mumbai', 'Bengaluru', 'New York']
  });

  const [theme, setTheme] = useState<'dark' | 'light' | 'system'>('dark');

  // Alert Rules State
  const [alertRules, setAlertRules] = useState<AlertRule[]>([
    { id: '1', city: 'Delhi', thresholdAQI: 200, enabled: true, notifyBrowser: true },
    { id: '2', city: 'Mumbai', thresholdAQI: 120, enabled: true, notifyBrowser: true }
  ]);

  const [triggeredAlerts, setTriggeredAlerts] = useState<TriggeredAlert[]>([
    {
      id: 'a1',
      city: 'Delhi',
      aqi: 268,
      message: 'Air Quality crossed Very Unhealthy threshold (200 AQI). Wear an N95 mask.',
      timestamp: '10 mins ago',
      severity: 'critical'
    }
  ]);

  // Fetch Live Air Quality from Server API
  const handleSelectCity = async (cityObj: AQIData) => {
    setSelectedCity(cityObj);

    // Track recent search
    if (!userProfile.recentSearches.includes(cityObj.city)) {
      setUserProfile((prev) => ({
        ...prev,
        recentSearches: [cityObj.city, ...prev.recentSearches.slice(0, 4)]
      }));
    }

    try {
      const res = await fetch(`/api/air-quality?city=${encodeURIComponent(cityObj.city)}`);
      const data = await res.json();
      if (data.success && data.data) {
        setSelectedCity(data.data);
      }
    } catch (e) {
      console.warn('Using station fallback data');
    }
  };

  const handleRefreshCity = async () => {
    setIsRefreshing(true);
    try {
      const res = await fetch(`/api/air-quality?city=${encodeURIComponent(selectedCity.city)}`);
      const data = await res.json();
      if (data.success && data.data) {
        setSelectedCity(data.data);
      }
    } catch (e) {
      console.warn('Station refresh failed');
    } finally {
      setTimeout(() => setIsRefreshing(false), 500);
    }
  };

  const handleToggleFavorite = (cityId: string) => {
    setUserProfile((prev) => {
      const exists = prev.favorites.includes(cityId);
      const newFavs = exists ? prev.favorites.filter((id) => id !== cityId) : [...prev.favorites, cityId];
      return { ...prev, favorites: newFavs };
    });
  };

  const handleTriggerTestAlert = () => {
    const testAlert: TriggeredAlert = {
      id: Date.now().toString(),
      city: selectedCity.city,
      aqi: selectedCity.aqi,
      message: `Test Alert Triggered: ${selectedCity.city} AQI is ${selectedCity.aqi} (${selectedCity.category}).`,
      timestamp: 'Just now',
      severity: selectedCity.aqi > 150 ? 'critical' : 'warning'
    };
    setTriggeredAlerts([testAlert, ...triggeredAlerts]);

    if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
      new Notification(`AirSense AI Alert: ${selectedCity.city}`, {
        body: testAlert.message,
        icon: '/icon.png'
      });
    }
  };

  return (
    <div className={`min-h-screen font-sans antialiased relative overflow-x-hidden transition-colors duration-300 ${
      theme === 'light' ? 'bg-slate-100 text-slate-900' : 'bg-[#030303] text-white'
    }`}>
      {/* Background Ambient Glows (Frosted Glass Theme) */}
      <div className="fixed top-[-100px] left-[-100px] w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="fixed bottom-[-100px] right-[-100px] w-[600px] h-[600px] bg-emerald-900/10 rounded-full blur-[150px] pointer-events-none z-0" />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-cyan-950/15 rounded-full blur-[180px] pointer-events-none z-0" />

      {/* Navbar Header */}
      <div className="relative z-10">
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          selectedCity={selectedCity}
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenAccount={() => setIsAccountOpen(true)}
          userProfile={userProfile}
          setUserProfile={setUserProfile}
          theme={theme}
          setTheme={setTheme}
          unreadAlertsCount={triggeredAlerts.length}
        />
      </div>

      {/* Main App Container */}
      <main className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* LANDING TAB */}
        {activeTab === 'landing' && (
          <HeroLanding
            onExploreDashboard={() => setActiveTab('dashboard')}
            onExploreMap={() => setActiveTab('map')}
            selectedCity={selectedCity}
          />
        )}

        {/* DASHBOARD TAB */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-fadeIn">
            {/* Top Row: Master Gauge Card + AI Insights Preview */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <AQIGaugeCard
                  cityData={selectedCity}
                  onRefresh={handleRefreshCity}
                  isRefreshing={isRefreshing}
                  onToggleFavorite={handleToggleFavorite}
                  isFavorite={userProfile.favorites.includes(selectedCity.id)}
                />
              </div>

              <div>
                <HealthAdvisoryCard
                  advisory={selectedCity.healthAdvisory}
                  category={selectedCity.category}
                  aqi={selectedCity.aqi}
                  color={selectedCity.color}
                />
              </div>
            </div>

            {/* Pollutants & Weather Diagnostics Grid */}
            <MetricsGrid
              pollutants={selectedCity.pollutants}
              weather={selectedCity.weather}
            />

            {/* AI Insights Engine Section */}
            <AIInsightsSection selectedCity={selectedCity} />

            {/* Historical Charts */}
            <HistoricalCharts selectedCity={selectedCity} />
          </div>
        )}

        {/* LIVE MAP TAB */}
        {activeTab === 'map' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-white">Interactive Air Quality Map</h2>
                <p className="text-xs text-slate-400">Click any city pin on the vector tile map to inspect real-time station parameters.</p>
              </div>
            </div>
            <AirQualityMap
              selectedCity={selectedCity}
              onSelectCity={(city) => {
                handleSelectCity(city);
                setActiveTab('dashboard');
              }}
            />
          </div>
        )}

        {/* HISTORICAL ANALYTICS TAB */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <HistoricalCharts selectedCity={selectedCity} />
          </div>
        )}

        {/* AI INSIGHTS TAB */}
        {activeTab === 'insights' && (
          <div className="space-y-6">
            <AIInsightsSection selectedCity={selectedCity} />
          </div>
        )}

        {/* CITY COMPARE TAB */}
        {activeTab === 'compare' && (
          <div className="space-y-6">
            <CityCompare initialCity={selectedCity} />
          </div>
        )}

        {/* ALERTS TAB */}
        {activeTab === 'alerts' && (
          <div className="space-y-6">
            <AlertsManager
              selectedCity={selectedCity}
              alertRules={alertRules}
              setAlertRules={setAlertRules}
              triggeredAlerts={triggeredAlerts}
              onTriggerTestAlert={handleTriggerTestAlert}
            />
          </div>
        )}

        {/* TELEMETRY ADMIN TAB */}
        {activeTab === 'admin' && (
          <div className="space-y-6">
            <AdminDashboard />
          </div>
        )}

      </main>

      {/* City Search Modal */}
      <CitySearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectCity={handleSelectCity}
        recentSearches={userProfile.recentSearches}
        favoriteCities={userProfile.favorites}
        onToggleFavorite={handleToggleFavorite}
      />

      {/* Account Settings Modal */}
      <AccountSettingsModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        userProfile={userProfile}
        setUserProfile={setUserProfile}
      />

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />
    </div>
  );
}
