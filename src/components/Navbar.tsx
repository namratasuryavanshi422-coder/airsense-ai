import React, { useState } from 'react';
import {
  Wind,
  Search,
  MapPin,
  BarChart3,
  Sparkles,
  Layers,
  Bell,
  User,
  ShieldAlert,
  Moon,
  Sun,
  Laptop,
  Menu,
  X,
  Map,
  Activity
} from 'lucide-react';
import { AQIData, UserProfile } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedCity: AQIData;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  userProfile: UserProfile;
  setUserProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  theme: 'dark' | 'light' | 'system';
  setTheme: (theme: 'dark' | 'light' | 'system') => void;
  unreadAlertsCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  selectedCity,
  onOpenSearch,
  onOpenAccount,
  userProfile,
  theme,
  setTheme,
  unreadAlertsCount
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Activity },
    { id: 'map', label: 'Live Map', icon: Map },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'insights', label: 'AI Insights', icon: Sparkles, badge: 'AI' },
    { id: 'compare', label: 'Compare', icon: Layers },
    { id: 'alerts', label: 'Alerts', icon: Bell, count: unreadAlertsCount },
    { id: 'admin', label: 'Telemetry', icon: ShieldAlert }
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/40 backdrop-blur-xl transition-all">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo & Brand */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('landing')}
            className="group flex items-center gap-3 text-left focus:outline-none"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-400 via-cyan-400 to-blue-500 shadow-lg shadow-emerald-500/20 transition group-hover:scale-105">
              <Wind className="h-5 w-5 text-black stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold tracking-tight text-white text-lg bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                  AirSense AI
                </span>
                <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/30">
                  PRO
                </span>
              </div>
              <p className="hidden sm:block text-[10px] font-semibold uppercase tracking-widest text-emerald-400/80">
                Atmospheric Intelligence
              </p>
            </div>
          </button>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-white/[0.03] p-1.5 rounded-full border border-white/10 backdrop-blur-md">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`relative flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all ${
                  isActive
                    ? 'bg-white/15 text-white border border-white/20 shadow-md backdrop-blur-md'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${isActive ? 'text-emerald-400' : 'text-white/50'}`} />
                <span>{item.label}</span>
                {item.badge && (
                  <span className="rounded-full bg-gradient-to-r from-emerald-400 to-cyan-500 px-1.5 py-0.2 text-[9px] font-extrabold text-black">
                    {item.badge}
                  </span>
                )}
                {item.count !== undefined && item.count > 0 && (
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Actions: City Search Trigger & Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Active City Selector Trigger */}
          <button
            onClick={onOpenSearch}
            className="flex items-center gap-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-1.5 text-xs font-medium text-white/90 transition shadow-xs group backdrop-blur-md focus:ring-2 ring-emerald-500/50"
          >
            <MapPin className="h-3.5 w-3.5 text-emerald-400 group-hover:animate-bounce" />
            <span className="max-w-[100px] sm:max-w-[130px] truncate font-semibold">{selectedCity.city}</span>
            <span
              className="inline-block h-2 w-2 rounded-full shadow-xs"
              style={{ backgroundColor: selectedCity.color }}
            />
            <Search className="h-3 w-3 text-white/40 ml-1" />
            <span className="hidden xl:inline text-[10px] text-white/30 tracking-widest uppercase ml-1">⌘K</span>
          </button>

          {/* Theme Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => setThemeMenuOpen(!themeMenuOpen)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 border border-white/10 text-white/60 hover:text-white transition backdrop-blur-md"
              title="Change theme"
            >
              {theme === 'dark' ? (
                <Moon className="h-4 w-4 text-emerald-400" />
              ) : theme === 'light' ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Laptop className="h-4 w-4 text-white/60" />
              )}
            </button>

            {themeMenuOpen && (
              <div className="absolute right-0 mt-2 w-36 rounded-2xl border border-white/15 bg-black/80 p-1.5 shadow-2xl backdrop-blur-xl z-50">
                <button
                  onClick={() => {
                    setTheme('dark');
                    setThemeMenuOpen(false);
                  }}
                  className={`flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-xs font-medium ${
                    theme === 'dark' ? 'bg-emerald-500/20 text-emerald-300' : 'text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <Moon className="h-3.5 w-3.5" />
                  Dark Glass
                </button>
                <button
                  onClick={() => {
                    setTheme('light');
                    setThemeMenuOpen(false);
                  }}
                  className={`flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-xs font-medium ${
                    theme === 'light' ? 'bg-amber-500/20 text-amber-300' : 'text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <Sun className="h-3.5 w-3.5" />
                  Light Mode
                </button>
                <button
                  onClick={() => {
                    setTheme('system');
                    setThemeMenuOpen(false);
                  }}
                  className={`flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-xs font-medium ${
                    theme === 'system' ? 'bg-white/20 text-white' : 'text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <Laptop className="h-3.5 w-3.5" />
                  System Default
                </button>
              </div>
            )}
          </div>

          {/* User Account Trigger */}
          <button
            onClick={onOpenAccount}
            className="flex items-center gap-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-1.5 transition backdrop-blur-md"
          >
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-tr from-emerald-400 to-cyan-500 text-black font-extrabold text-xs">
              {userProfile.name.charAt(0)}
            </div>
            <span className="hidden md:inline text-xs font-semibold text-white/90">
              {userProfile.name}
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex lg:hidden h-9 w-9 items-center justify-center rounded-full bg-white/5 border border-white/10 text-white/60 hover:text-white"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-black/80 px-4 py-3 backdrop-blur-2xl">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-2.5 px-3 py-2.5 text-xs font-semibold rounded-2xl border transition ${
                    isActive
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                      : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? 'text-emerald-400' : 'text-white/50'}`} />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="ml-auto rounded-full bg-emerald-400 px-1.5 py-0.2 text-[9px] font-extrabold text-black">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
