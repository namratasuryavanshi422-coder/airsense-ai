import React, { useState } from 'react';
import { User, X, Mail, MapPin, HeartPulse, Check, Lock, Save } from 'lucide-react';
import { UserProfile } from '../types';

interface AccountSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  setUserProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
}

export const AccountSettingsModal: React.FC<AccountSettingsModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  setUserProfile
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'health' | 'auth'>('profile');
  const [name, setName] = useState(userProfile.name);
  const [email, setEmail] = useState(userProfile.email);
  const [homeCity, setHomeCity] = useState(userProfile.homeCity);
  const [sensitivities, setSensitivities] = useState<string[]>(userProfile.sensitivities);
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const sensitivityOptions = [
    'Asthma or Respiratory Conditions',
    'Cardiac / Heart Sensitivity',
    'Elderly (>65 years)',
    'Children / Infant In Care',
    'Outdoor Athlete / Runner',
    'Seasonal Pollen Allergy'
  ];

  const handleToggleSensitivity = (opt: string) => {
    if (sensitivities.includes(opt)) {
      setSensitivities(sensitivities.filter((s) => s !== opt));
    } else {
      setSensitivities([...sensitivities, opt]);
    }
  };

  const handleSave = () => {
    setUserProfile({
      ...userProfile,
      name,
      email,
      homeCity,
      sensitivities
    });
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
      <div className="relative w-full max-w-lg rounded-[2rem] border border-white/10 bg-white/[0.05] shadow-2xl p-6 overflow-hidden backdrop-blur-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30">
              <User className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Account & Profile Settings</h3>
              <p className="text-xs text-white/50">Manage user profile, personal health sensitivities, and home station.</p>
            </div>
          </div>

          <button onClick={onClose} className="rounded-full bg-white/10 p-2 text-white/60 hover:text-white transition">
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex border-b border-white/10 my-4 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('profile')}
            className={`pb-2 px-3 transition border-b-2 ${
              activeTab === 'profile' ? 'border-emerald-400 text-emerald-300' : 'border-transparent text-white/50 hover:text-white'
            }`}
          >
            Personal Details
          </button>
          <button
            onClick={() => setActiveTab('health')}
            className={`pb-2 px-3 transition border-b-2 ${
              activeTab === 'health' ? 'border-emerald-400 text-emerald-300' : 'border-transparent text-white/50 hover:text-white'
            }`}
          >
            Health Profile
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'profile' ? (
          <div className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-white/70 block mb-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-2.5 h-4 w-4 text-white/40" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-2xl bg-white/[0.03] border border-white/10 pl-10 pr-3 py-2 text-xs font-medium text-white focus:outline-none focus:border-emerald-400"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-white/70 block mb-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-2.5 h-4 w-4 text-white/40" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-2xl bg-white/[0.03] border border-white/10 pl-10 pr-3 py-2 text-xs font-medium text-white focus:outline-none focus:border-emerald-400"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-white/70 block mb-1">Home Station City</label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-2.5 h-4 w-4 text-white/40" />
                <input
                  type="text"
                  value={homeCity}
                  onChange={(e) => setHomeCity(e.target.value)}
                  className="w-full rounded-2xl bg-white/[0.03] border border-white/10 pl-10 pr-3 py-2 text-xs font-medium text-white focus:outline-none focus:border-emerald-400"
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <span className="text-xs text-white/50 block">
              Selecting health conditions enables tailored AI health recommendations:
            </span>
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {sensitivityOptions.map((opt, i) => {
                const isSelected = sensitivities.includes(opt);
                return (
                  <button
                    key={i}
                    onClick={() => handleToggleSensitivity(opt)}
                    className={`flex w-full items-center justify-between rounded-2xl border p-3 text-xs font-semibold transition backdrop-blur-md ${
                      isSelected
                        ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                        : 'bg-white/[0.03] border-white/10 text-white/80 hover:bg-white/[0.08]'
                    }`}
                  >
                    <span>{opt}</span>
                    <div className={`flex h-4 w-4 items-center justify-center rounded-lg border ${isSelected ? 'bg-emerald-400 border-emerald-400 text-black font-extrabold' : 'border-white/20'}`}>
                      {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
          {savedSuccess && (
            <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
              <Check className="h-4 w-4" /> Profile Updated!
            </span>
          )}
          <div className="flex gap-2 ml-auto">
            <button
              onClick={onClose}
              className="rounded-full bg-white/5 hover:bg-white/10 px-4 py-2 text-xs font-semibold text-white/80 border border-white/10 transition backdrop-blur-md"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 px-5 py-2 text-xs font-extrabold text-black shadow-lg hover:scale-105 transition"
            >
              <Save className="h-4 w-4" />
              Save Preferences
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
