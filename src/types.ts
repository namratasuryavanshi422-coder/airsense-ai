export type AQICategory =
  | 'Good'
  | 'Moderate'
  | 'Unhealthy for Sensitive Groups'
  | 'Unhealthy'
  | 'Very Unhealthy'
  | 'Hazardous';

export interface Pollutants {
  pm25: number; // ug/m3
  pm10: number; // ug/m3
  co: number;   // ppm or ug/m3
  no2: number;  // ppb or ug/m3
  so2: number;  // ppb or ug/m3
  o3: number;   // ppb or ug/m3
}

export interface WeatherData {
  temp: number;      // Celsius
  humidity: number;  // %
  windSpeed: number; // km/h
  pressure: number;  // hPa
  condition: string; // e.g. "Haze", "Clear", "Partly Cloudy"
  icon: string;
  visibility: number; // km
  uvIndex: number;
}

export interface HealthAdvisory {
  general: string;
  sensitive: string;
  mask: string;
  outdoor: string;
  ventilation: string;
}

export interface AQIData {
  id: string;
  city: string;
  country: string;
  location: string;
  lat: number;
  lng: number;
  aqi: number;
  category: AQICategory;
  color: string;
  bgColor: string;
  textColor: string;
  primaryPollutant: string;
  weather: WeatherData;
  pollutants: Pollutants;
  healthAdvisory: HealthAdvisory;
  updatedAt: string;
  isFavorite?: boolean;
}

export interface HistoricalPoint {
  timestamp: string;
  aqi: number;
  pm25: number;
  pm10: number;
  co: number;
  no2: number;
  so2: number;
  o3: number;
  temp: number;
  humidity: number;
}

export interface AIInsight {
  summary: string;
  keyFactors: string[];
  recommendations: string[];
  forecast24h: {
    hour: string;
    predictedAQI: number;
    category: AQICategory;
    summary: string;
  }[];
  peakHour: string;
  safetyWindow: string;
  trend: 'improving' | 'deteriorating' | 'stable';
  improvementPct: number;
}

export interface AlertRule {
  id: string;
  city: string;
  thresholdAQI: number;
  enabled: boolean;
  notifyBrowser: boolean;
  lastTriggered?: string;
}

export interface TriggeredAlert {
  id: string;
  city: string;
  aqi: number;
  message: string;
  timestamp: string;
  severity: 'info' | 'warning' | 'critical';
}

export interface AdminStats {
  totalRequests: number;
  activeUsers: number;
  topCities: { city: string; count: number; aqi: number }[];
  apiStatus: {
    service: string;
    status: 'operational' | 'degraded' | 'maintenance';
    latencyMs: number;
    uptime: string;
  }[];
  latencyHistory: { time: string; ms: number }[];
  requestDistribution: { name: string; value: number }[];
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  homeCity: string;
  sensitivities: string[];
  alertThreshold: number;
  theme: 'dark' | 'light' | 'system';
  favorites: string[];
  recentSearches: string[];
}
