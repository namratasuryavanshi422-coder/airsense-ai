import { AQIData, AQICategory, HistoricalPoint } from '../types';

export const AQI_LEVELS = [
  { min: 0, max: 50, category: 'Good' as AQICategory, color: '#10B981', bgColor: 'bg-emerald-500/10', textColor: 'text-emerald-400', border: 'border-emerald-500/30' },
  { min: 51, max: 100, category: 'Moderate' as AQICategory, color: '#F59E0B', bgColor: 'bg-amber-500/10', textColor: 'text-amber-400', border: 'border-amber-500/30' },
  { min: 101, max: 150, category: 'Unhealthy for Sensitive Groups' as AQICategory, color: '#F97316', bgColor: 'bg-orange-500/10', textColor: 'text-orange-400', border: 'border-orange-500/30' },
  { min: 151, max: 200, category: 'Unhealthy' as AQICategory, color: '#EF4444', bgColor: 'bg-red-500/10', textColor: 'text-red-400', border: 'border-red-500/30' },
  { min: 201, max: 300, category: 'Very Unhealthy' as AQICategory, color: '#8B5CF6', bgColor: 'bg-purple-500/10', textColor: 'text-purple-400', border: 'border-purple-500/30' },
  { min: 301, max: 500, category: 'Hazardous' as AQICategory, color: '#991B1B', bgColor: 'bg-rose-950/40', textColor: 'text-rose-400', border: 'border-rose-700/50' },
];

export function getAQICategory(aqi: number) {
  if (aqi <= 50) return AQI_LEVELS[0];
  if (aqi <= 100) return AQI_LEVELS[1];
  if (aqi <= 150) return AQI_LEVELS[2];
  if (aqi <= 200) return AQI_LEVELS[3];
  if (aqi <= 300) return AQI_LEVELS[4];
  return AQI_LEVELS[5];
}

export function generateHealthAdvisory(aqi: number) {
  if (aqi <= 50) {
    return {
      general: 'Air quality is considered satisfactory, and air pollution poses little or no risk.',
      sensitive: 'No special precautions needed for sensitive groups.',
      mask: 'Masks are not required.',
      outdoor: 'Ideal conditions for outdoor sports, jogging, and recreation.',
      ventilation: 'Feel free to open windows and let clean fresh air inside.'
    };
  } else if (aqi <= 100) {
    return {
      general: 'Air quality is acceptable; however, some pollutants may pose a moderate health concern.',
      sensitive: 'Unusually sensitive individuals should consider limiting prolonged outdoor exertion.',
      mask: 'Optional for individuals with chronic respiratory issues.',
      outdoor: 'Safe for outdoor activities, but take short breaks if feeling breathless.',
      ventilation: 'Ventilate home during peak afternoon hours when humidity is low.'
    };
  } else if (aqi <= 150) {
    return {
      general: 'Members of sensitive groups may experience health effects. The general public is less likely to be affected.',
      sensitive: 'Children, elderly, and people with asthma or heart conditions should limit prolonged outdoor exposure.',
      mask: 'N95 or KN95 mask recommended when outdoors near busy roads.',
      outdoor: 'Reduce strenuous outdoor workouts; move activities indoors if possible.',
      ventilation: 'Keep windows closed during early morning haze; run air purifier.'
    };
  } else if (aqi <= 200) {
    return {
      general: 'Everyone may begin to experience health effects; members of sensitive groups may experience more serious health effects.',
      sensitive: 'Sensitive groups should avoid all physical outdoor activities.',
      mask: 'Wear an N95 mask whenever stepping outside.',
      outdoor: 'Avoid outdoor exercise. Switch to indoor gym or yoga workouts.',
      ventilation: 'Close all windows. Keep HEPA air purifiers running continuously.'
    };
  } else if (aqi <= 300) {
    return {
      general: 'Health alert: Everyone may experience more serious health effects.',
      sensitive: 'Sensitive groups should stay strictly indoors and keep medicine handy.',
      mask: 'Mandatory high-filtration N95/N99 mask outdoors.',
      outdoor: 'Cancel all outdoor sports and non-essential outdoor travel.',
      ventilation: 'Seal doors/windows and operate HEPA purifiers on high speed.'
    };
  } else {
    return {
      general: 'Health emergency: Entire population is likely to be affected by severe respiratory irritation.',
      sensitive: 'Emergency conditions for asthma and cardiac patients. Seek medical assistance if distress occurs.',
      mask: 'Do not go outdoors without a sealed N99 or respirator mask.',
      outdoor: 'Prohibited outdoor activity. Stay strictly inside sealed indoor environment.',
      ventilation: 'Run multi-stage HEPA + Activated Carbon filtration at maximum capacity.'
    };
  }
}

export const CITIES_DATA: AQIData[] = [
  {
    id: 'delhi',
    city: 'Delhi',
    country: 'India',
    location: 'Anand Vihar, New Delhi',
    lat: 28.6139,
    lng: 77.209,
    aqi: 268,
    category: 'Very Unhealthy',
    color: '#8B5CF6',
    bgColor: 'bg-purple-500/10',
    textColor: 'text-purple-400',
    primaryPollutant: 'PM2.5',
    weather: {
      temp: 32,
      humidity: 68,
      windSpeed: 8,
      pressure: 1008,
      condition: 'Dense Haze',
      icon: 'wind',
      visibility: 2.5,
      uvIndex: 6
    },
    pollutants: { pm25: 148, pm10: 242, co: 2.1, no2: 78, so2: 18, o3: 42 },
    healthAdvisory: generateHealthAdvisory(268),
    updatedAt: 'Just now'
  },
  {
    id: 'mumbai',
    city: 'Mumbai',
    country: 'India',
    location: 'BKC, Mumbai',
    lat: 19.076,
    lng: 72.8777,
    aqi: 132,
    category: 'Unhealthy for Sensitive Groups',
    color: '#F97316',
    bgColor: 'bg-orange-500/10',
    textColor: 'text-orange-400',
    primaryPollutant: 'PM10',
    weather: {
      temp: 30,
      humidity: 82,
      windSpeed: 16,
      pressure: 1011,
      condition: 'Humid Haze',
      icon: 'cloud-fog',
      visibility: 5.0,
      uvIndex: 8
    },
    pollutants: { pm25: 64, pm10: 128, co: 1.2, no2: 45, so2: 12, o3: 35 },
    healthAdvisory: generateHealthAdvisory(132),
    updatedAt: '2 mins ago'
  },
  {
    id: 'bengaluru',
    city: 'Bengaluru',
    country: 'India',
    location: 'Silk Board, Bengaluru',
    lat: 12.9716,
    lng: 77.5946,
    aqi: 58,
    category: 'Moderate',
    color: '#F59E0B',
    bgColor: 'bg-amber-500/10',
    textColor: 'text-amber-400',
    primaryPollutant: 'NO2',
    weather: {
      temp: 24,
      humidity: 62,
      windSpeed: 14,
      pressure: 1015,
      condition: 'Partly Cloudy',
      icon: 'cloud-sun',
      visibility: 8.5,
      uvIndex: 7
    },
    pollutants: { pm25: 18, pm10: 45, co: 0.8, no2: 38, so2: 6, o3: 28 },
    healthAdvisory: generateHealthAdvisory(58),
    updatedAt: '5 mins ago'
  },
  {
    id: 'pune',
    city: 'Pune',
    country: 'India',
    location: 'Shivajinagar, Pune',
    lat: 18.5204,
    lng: 73.8567,
    aqi: 84,
    category: 'Moderate',
    color: '#F59E0B',
    bgColor: 'bg-amber-500/10',
    textColor: 'text-amber-400',
    primaryPollutant: 'PM2.5',
    weather: {
      temp: 27,
      humidity: 58,
      windSpeed: 12,
      pressure: 1013,
      condition: 'Pleasant Breezy',
      icon: 'sun',
      visibility: 9.0,
      uvIndex: 7
    },
    pollutants: { pm25: 28, pm10: 62, co: 0.9, no2: 32, so2: 8, o3: 30 },
    healthAdvisory: generateHealthAdvisory(84),
    updatedAt: '3 mins ago'
  },
  {
    id: 'hyderabad',
    city: 'Hyderabad',
    country: 'India',
    location: 'Gachibowli, Hyderabad',
    lat: 17.385,
    lng: 78.4867,
    aqi: 112,
    category: 'Unhealthy for Sensitive Groups',
    color: '#F97316',
    bgColor: 'bg-orange-500/10',
    textColor: 'text-orange-400',
    primaryPollutant: 'PM2.5',
    weather: {
      temp: 31,
      humidity: 55,
      windSpeed: 10,
      pressure: 1010,
      condition: 'Sunny Haze',
      icon: 'sun-dim',
      visibility: 6.0,
      uvIndex: 9
    },
    pollutants: { pm25: 42, pm10: 92, co: 1.1, no2: 41, so2: 11, o3: 38 },
    healthAdvisory: generateHealthAdvisory(112),
    updatedAt: 'Just now'
  },
  {
    id: 'chennai',
    city: 'Chennai',
    country: 'India',
    location: 'Adyar, Chennai',
    lat: 13.0827,
    lng: 80.2707,
    aqi: 72,
    category: 'Moderate',
    color: '#F59E0B',
    bgColor: 'bg-amber-500/10',
    textColor: 'text-amber-400',
    primaryPollutant: 'O3',
    weather: {
      temp: 33,
      humidity: 78,
      windSpeed: 18,
      pressure: 1009,
      condition: 'Coastal Breeze',
      icon: 'wind',
      visibility: 8.0,
      uvIndex: 10
    },
    pollutants: { pm25: 22, pm10: 54, co: 0.7, no2: 29, so2: 7, o3: 48 },
    healthAdvisory: generateHealthAdvisory(72),
    updatedAt: '1 min ago'
  },
  {
    id: 'kolkata',
    city: 'Kolkata',
    country: 'India',
    location: 'Rabindra Bharati, Kolkata',
    lat: 22.5726,
    lng: 88.3639,
    aqi: 188,
    category: 'Unhealthy',
    color: '#EF4444',
    bgColor: 'bg-red-500/10',
    textColor: 'text-red-400',
    primaryPollutant: 'PM2.5',
    weather: {
      temp: 30,
      humidity: 76,
      windSpeed: 6,
      pressure: 1010,
      condition: 'Heavy Haze',
      icon: 'cloud-fog',
      visibility: 3.5,
      uvIndex: 6
    },
    pollutants: { pm25: 112, pm10: 175, co: 1.8, no2: 64, so2: 16, o3: 31 },
    healthAdvisory: generateHealthAdvisory(188),
    updatedAt: '4 mins ago'
  },
  {
    id: 'tokyo',
    city: 'Tokyo',
    country: 'Japan',
    location: 'Shinjuku, Tokyo',
    lat: 35.6762,
    lng: 139.6503,
    aqi: 28,
    category: 'Good',
    color: '#10B981',
    bgColor: 'bg-emerald-500/10',
    textColor: 'text-emerald-400',
    primaryPollutant: 'O3',
    weather: {
      temp: 21,
      humidity: 50,
      windSpeed: 15,
      pressure: 1018,
      condition: 'Clear Sky',
      icon: 'sun',
      visibility: 12.0,
      uvIndex: 5
    },
    pollutants: { pm25: 7, pm10: 15, co: 0.3, no2: 14, so2: 2, o3: 26 },
    healthAdvisory: generateHealthAdvisory(28),
    updatedAt: 'Just now'
  },
  {
    id: 'london',
    city: 'London',
    country: 'United Kingdom',
    location: 'Westminster, London',
    lat: 51.5074,
    lng: -0.1278,
    aqi: 38,
    category: 'Good',
    color: '#10B981',
    bgColor: 'bg-emerald-500/10',
    textColor: 'text-emerald-400',
    primaryPollutant: 'NO2',
    weather: {
      temp: 18,
      humidity: 65,
      windSpeed: 20,
      pressure: 1020,
      condition: 'Mild Breeze',
      icon: 'cloud',
      visibility: 10.0,
      uvIndex: 4
    },
    pollutants: { pm25: 9, pm10: 18, co: 0.4, no2: 24, so2: 3, o3: 22 },
    healthAdvisory: generateHealthAdvisory(38),
    updatedAt: '10 mins ago'
  },
  {
    id: 'newyork',
    city: 'New York',
    country: 'United States',
    location: 'Central Park, NY',
    lat: 40.7128,
    lng: -74.006,
    aqi: 44,
    category: 'Good',
    color: '#10B981',
    bgColor: 'bg-emerald-500/10',
    textColor: 'text-emerald-400',
    primaryPollutant: 'PM2.5',
    weather: {
      temp: 23,
      humidity: 54,
      windSpeed: 14,
      pressure: 1016,
      condition: 'Sunny',
      icon: 'sun',
      visibility: 10.0,
      uvIndex: 6
    },
    pollutants: { pm25: 11, pm10: 22, co: 0.5, no2: 18, so2: 4, o3: 31 },
    healthAdvisory: generateHealthAdvisory(44),
    updatedAt: 'Just now'
  },
  {
    id: 'beijing',
    city: 'Beijing',
    country: 'China',
    location: 'Chaoyang, Beijing',
    lat: 39.9042,
    lng: 116.4074,
    aqi: 165,
    category: 'Unhealthy',
    color: '#EF4444',
    bgColor: 'bg-red-500/10',
    textColor: 'text-red-400',
    primaryPollutant: 'PM2.5',
    weather: {
      temp: 26,
      humidity: 45,
      windSpeed: 9,
      pressure: 1012,
      condition: 'Smoggy Haze',
      icon: 'wind',
      visibility: 4.0,
      uvIndex: 6
    },
    pollutants: { pm25: 84, pm10: 142, co: 1.5, no2: 58, so2: 14, o3: 38 },
    healthAdvisory: generateHealthAdvisory(165),
    updatedAt: '3 mins ago'
  },
  {
    id: 'paris',
    city: 'Paris',
    country: 'France',
    location: 'Eiffel Tower, Paris',
    lat: 48.8566,
    lng: 2.3522,
    aqi: 41,
    category: 'Good',
    color: '#10B981',
    bgColor: 'bg-emerald-500/10',
    textColor: 'text-emerald-400',
    primaryPollutant: 'NO2',
    weather: {
      temp: 22,
      humidity: 58,
      windSpeed: 11,
      pressure: 1017,
      condition: 'Partly Cloudy',
      icon: 'cloud-sun',
      visibility: 10.0,
      uvIndex: 5
    },
    pollutants: { pm25: 10, pm10: 20, co: 0.4, no2: 26, so2: 3, o3: 25 },
    healthAdvisory: generateHealthAdvisory(41),
    updatedAt: '6 mins ago'
  },
  {
    id: 'sydney',
    city: 'Sydney',
    country: 'Australia',
    location: 'Circular Quay, Sydney',
    lat: -33.8688,
    lng: 151.2093,
    aqi: 22,
    category: 'Good',
    color: '#10B981',
    bgColor: 'bg-emerald-500/10',
    textColor: 'text-emerald-400',
    primaryPollutant: 'O3',
    weather: {
      temp: 19,
      humidity: 62,
      windSpeed: 22,
      pressure: 1022,
      condition: 'Crisp & Clear',
      icon: 'sun',
      visibility: 15.0,
      uvIndex: 6
    },
    pollutants: { pm25: 5, pm10: 11, co: 0.2, no2: 10, so2: 1, o3: 20 },
    healthAdvisory: generateHealthAdvisory(22),
    updatedAt: 'Just now'
  }
];

export function getHistoricalData(cityId: string, timeframe: '24h' | '7d' | '30d' | '12m'): HistoricalPoint[] {
  const city = CITIES_DATA.find((c) => c.id === cityId) || CITIES_DATA[0];
  const baseAQI = city.aqi;
  const points: HistoricalPoint[] = [];

  if (timeframe === '24h') {
    for (let i = 24; i >= 0; i--) {
      const hour = new Date(Date.now() - i * 3600000);
      const timeStr = hour.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      // Simulate diurnal cycle (higher pollution during morning/evening rush 8am & 8pm)
      const hourNum = hour.getHours();
      const peakFactor = (hourNum >= 7 && hourNum <= 10) || (hourNum >= 18 && hourNum <= 22) ? 1.25 : 0.85;
      const noise = (Math.sin(i * 0.5) * 15 + Math.cos(i) * 10);
      const calculatedAQI = Math.max(15, Math.round(baseAQI * peakFactor + noise));

      points.push({
        timestamp: timeStr,
        aqi: calculatedAQI,
        pm25: Math.round(calculatedAQI * 0.55),
        pm10: Math.round(calculatedAQI * 0.95),
        co: +(calculatedAQI * 0.008).toFixed(1),
        no2: Math.round(calculatedAQI * 0.25),
        so2: Math.round(calculatedAQI * 0.08),
        o3: Math.round(calculatedAQI * 0.18),
        temp: Math.round(city.weather.temp + Math.sin(i) * 3),
        humidity: Math.round(city.weather.humidity + Math.cos(i) * 8)
      });
    }
  } else if (timeframe === '7d') {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(Date.now() - i * 86400000);
      const dayLabel = `${days[d.getDay()]} ${d.getDate()}`;
      const noise = Math.sin(i) * 25;
      const calculatedAQI = Math.max(20, Math.round(baseAQI + noise));

      points.push({
        timestamp: dayLabel,
        aqi: calculatedAQI,
        pm25: Math.round(calculatedAQI * 0.52),
        pm10: Math.round(calculatedAQI * 0.9),
        co: +(calculatedAQI * 0.007).toFixed(1),
        no2: Math.round(calculatedAQI * 0.24),
        so2: Math.round(calculatedAQI * 0.07),
        o3: Math.round(calculatedAQI * 0.19),
        temp: Math.round(city.weather.temp + (i % 2 === 0 ? 1 : -1)),
        humidity: Math.round(city.weather.humidity + (i % 3 === 0 ? 4 : -3))
      });
    }
  } else if (timeframe === '30d') {
    for (let i = 30; i >= 0; i -= 2) {
      const d = new Date(Date.now() - i * 86400000);
      const dayLabel = `${d.getDate()} ${d.toLocaleString('default', { month: 'short' })}`;
      const noise = Math.sin(i * 0.4) * 35;
      const calculatedAQI = Math.max(20, Math.round(baseAQI + noise));

      points.push({
        timestamp: dayLabel,
        aqi: calculatedAQI,
        pm25: Math.round(calculatedAQI * 0.54),
        pm10: Math.round(calculatedAQI * 0.92),
        co: +(calculatedAQI * 0.008).toFixed(1),
        no2: Math.round(calculatedAQI * 0.23),
        so2: Math.round(calculatedAQI * 0.08),
        o3: Math.round(calculatedAQI * 0.17),
        temp: Math.round(city.weather.temp + Math.sin(i) * 4),
        humidity: Math.round(city.weather.humidity + Math.cos(i) * 6)
      });
    }
  } else {
    // 12 months
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentMonth = new Date().getMonth();
    for (let i = 11; i >= 0; i--) {
      const idx = (currentMonth - i + 12) % 12;
      const monthLabel = months[idx];
      // Winter months higher AQI for northern hemisphere cities
      const winterFactor = (idx <= 1 || idx >= 10) ? 1.35 : 0.8;
      const calculatedAQI = Math.max(15, Math.round(baseAQI * winterFactor));

      points.push({
        timestamp: monthLabel,
        aqi: calculatedAQI,
        pm25: Math.round(calculatedAQI * 0.55),
        pm10: Math.round(calculatedAQI * 0.95),
        co: +(calculatedAQI * 0.008).toFixed(1),
        no2: Math.round(calculatedAQI * 0.25),
        so2: Math.round(calculatedAQI * 0.08),
        o3: Math.round(calculatedAQI * 0.22),
        temp: Math.round(city.weather.temp + (idx > 4 && idx < 9 ? 6 : -4)),
        humidity: Math.round(city.weather.humidity + (idx > 5 && idx < 9 ? 12 : -5))
      });
    }
  }

  return points;
}
