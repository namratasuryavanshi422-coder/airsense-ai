import React, { useState } from 'react';
import { Bell, BellRing, ShieldAlert, CheckCircle2, Sliders, Volume2, Trash2, Plus } from 'lucide-react';
import { AQIData, AlertRule, TriggeredAlert } from '../types';

interface AlertsManagerProps {
  selectedCity: AQIData;
  alertRules: AlertRule[];
  setAlertRules: React.Dispatch<React.SetStateAction<AlertRule[]>>;
  triggeredAlerts: TriggeredAlert[];
  onTriggerTestAlert: () => void;
}

export const AlertsManager: React.FC<AlertsManagerProps> = ({
  selectedCity,
  alertRules,
  setAlertRules,
  triggeredAlerts,
  onTriggerTestAlert
}) => {
  const [threshold, setThreshold] = useState(150);
  const [permissionGranted, setPermissionGranted] = useState(
    typeof Notification !== 'undefined' && Notification.permission === 'granted'
  );

  const handleRequestNotificationPermission = async () => {
    if (typeof Notification !== 'undefined') {
      const perm = await Notification.requestPermission();
      if (perm === 'granted') {
        setPermissionGranted(true);
        new Notification('AirSense AI Alerts Enabled', {
          body: 'You will now receive zero-latency push notifications when AQI exceeds your target safety thresholds.',
          icon: '/icon.png'
        });
      }
    }
  };

  const handleAddRule = () => {
    const newRule: AlertRule = {
      id: Date.now().toString(),
      city: selectedCity.city,
      thresholdAQI: threshold,
      enabled: true,
      notifyBrowser: true
    };
    setAlertRules([...alertRules, newRule]);
  };

  const handleDeleteRule = (id: string) => {
    setAlertRules(alertRules.filter((r) => r.id !== id));
  };

  const handleToggleRule = (id: string) => {
    setAlertRules(
      alertRules.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    );
  };

  return (
    <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 shadow-2xl backdrop-blur-xl space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <BellRing className="h-4 w-4 text-emerald-400" />
            Real-Time Threshold Alert Engine
          </h3>
          <p className="text-xs text-white/50">Configure instant browser and email triggers whenever air quality crosses custom safety thresholds.</p>
        </div>

        {!permissionGranted ? (
          <button
            onClick={handleRequestNotificationPermission}
            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-5 py-2 text-xs font-extrabold text-black shadow-lg hover:scale-105 transition"
          >
            <Bell className="h-4 w-4" />
            Enable Browser Push Notifications
          </button>
        ) : (
          <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3.5 py-1 text-xs font-bold text-emerald-400 border border-emerald-500/30 backdrop-blur-md">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Browser Push Active
          </span>
        )}
      </div>

      {/* Alert Rule Configurator */}
      <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 space-y-4 backdrop-blur-md">
        <h4 className="text-xs font-bold text-white uppercase tracking-widest flex items-center gap-1.5">
          <Sliders className="h-4 w-4 text-emerald-400" />
          Create New Alert Threshold Rule for {selectedCity.city}
        </h4>

        <div className="space-y-3">
          <div className="flex justify-between text-xs font-semibold text-white/80">
            <span>Trigger Notification when AQI exceeds:</span>
            <span className="text-emerald-400 font-extrabold text-sm">{threshold} AQI</span>
          </div>

          <input
            type="range"
            min="30"
            max="400"
            step="5"
            value={threshold}
            onChange={(e) => setThreshold(Number(e.target.value))}
            className="w-full accent-emerald-400 bg-white/10 rounded-lg h-2 cursor-pointer"
          />

          <div className="flex items-center justify-between pt-2">
            <button
              onClick={handleAddRule}
              className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 px-5 py-2 text-xs font-extrabold text-black shadow-lg transition hover:scale-105"
            >
              <Plus className="h-4 w-4" />
              Save Alert Rule
            </button>

            <button
              onClick={onTriggerTestAlert}
              className="flex items-center gap-1.5 rounded-full bg-white/5 hover:bg-white/10 px-4 py-2 text-xs font-semibold text-white border border-white/10 transition backdrop-blur-md"
            >
              <Volume2 className="h-3.5 w-3.5 text-emerald-400" />
              Simulate Test Notification
            </button>
          </div>
        </div>
      </div>

      {/* Active Rules List */}
      <div className="space-y-3">
        <h4 className="text-xs font-semibold text-white/50 uppercase tracking-widest">Active Station Rules ({alertRules.length})</h4>
        
        {alertRules.length === 0 ? (
          <p className="text-xs text-white/40 italic">No custom rules set. Add one above.</p>
        ) : (
          <div className="space-y-2">
            {alertRules.map((rule) => (
              <div
                key={rule.id}
                className="flex items-center justify-between rounded-2xl bg-white/[0.03] border border-white/10 p-3.5 backdrop-blur-md"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={rule.enabled}
                    onChange={() => handleToggleRule(rule.id)}
                    className="accent-emerald-400 h-4 w-4 cursor-pointer"
                  />
                  <div>
                    <p className="text-xs font-bold text-white">
                      {rule.city} Air Quality Alert
                    </p>
                    <p className="text-[11px] text-white/50">
                      Triggers when AQI &gt; <strong className="text-amber-400">{rule.thresholdAQI}</strong>
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => handleDeleteRule(rule.id)}
                  className="text-white/40 hover:text-rose-400 transition"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Triggered Alert History Feed */}
      <div className="pt-2">
        <h4 className="text-xs font-semibold text-white/50 uppercase tracking-widest mb-3">Recent Station Alert Log Feed</h4>
        <div className="space-y-2">
          {triggeredAlerts.length === 0 ? (
            <p className="text-xs text-white/40 italic">No threshold breaches logged today.</p>
          ) : (
            triggeredAlerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-center justify-between rounded-2xl bg-rose-500/10 border border-rose-500/20 p-3 text-xs backdrop-blur-md"
              >
                <div className="flex items-center gap-2.5">
                  <ShieldAlert className="h-4 w-4 text-rose-400 shrink-0" />
                  <div>
                    <span className="font-bold text-rose-300">{alert.city}: {alert.message}</span>
                    <p className="text-[10px] text-white/40">{alert.timestamp}</p>
                  </div>
                </div>
                <span className="font-extrabold text-rose-400 bg-rose-500/20 px-2.5 py-0.5 rounded-full border border-rose-500/30">
                  AQI {alert.aqi}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
