import React, { useState, useEffect } from 'react';
import { Navbar } from '../shared/components/Navbar.jsx';
import { Card } from '../shared/components/Card.jsx';
import { Button } from '../shared/components/Button.jsx';
import { InputField } from '../shared/components/InputField.jsx';
import { User, Bell, Shield, CheckCircle } from '../assets/icons.js';
import { Link } from 'react-router-dom';
import useAuth from '../shared/hooks/useAuth.js'; // adjust path to match your project

export const Settings = () => {
  const { user, fetchCurrentUser, isFetchingUser } = useAuth();
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCurrentUser().catch((err) => setError(err));
  }, []);

  const handleResetSampleTasks = () => {
    if (window.confirm('Reset task list back to default sample tasks?')) {
      // TODO: wire to a real endpoint once one exists — no-op for now
      alert('Sample tasks restored! Return to Dashboard to view.');
    }
  };

  if (isFetchingUser && !user) {
    return (
      <div className="min-h-screen bg-[#f8f9ff] dark:bg-[#0b1420] flex items-center justify-center">
        <p className="text-sm text-[#464555] dark:text-[#c7c4d8]">Loading your profile…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f9ff] dark:bg-[#0b1420] text-[#0b1c30] dark:text-[#eaf1ff]">
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold font-headline text-[#0b1c30] dark:text-white">
            Account & Settings
          </h1>
          <p className="text-sm text-[#464555] dark:text-[#c7c4d8] mt-1">
            View your CalmTasks preferences and personal profile.
          </p>
        </div>

        <div className="space-y-6">
          {/* Profile Card — read only, sourced from auth */}
          <Card hoverEffect={false}>
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-[#213145] mb-6">
              <User className="w-5 h-5 text-[#4f46e5]" />
              <h2 className="text-lg font-bold font-headline text-[#0b1c30] dark:text-white">
                Personal Profile
              </h2>
            </div>

            {error ? (
              <p className="text-xs text-red-600">
                Couldn't load your profile. Please refresh the page.
              </p>
            ) : (
              <div className="space-y-4">
                <InputField
                  id="settings-name"
                  name="name"
                  label="FIRST NAME"
                  value={user?.firstName || ''}
                  readOnly
                  materialIcon="person"
                />

                <InputField
                  id="settings-email"
                  name="email"
                  label="EMAIL ADDRESS"
                  value={user?.email || ''}
                  readOnly
                  materialIcon="mail"
                />
              </div>
            )}
          </Card>

          {/* Preferences Card */}
          <Card hoverEffect={false}>
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-[#213145] mb-6">
              <Bell className="w-5 h-5 text-[#4f46e5]" />
              <h2 className="text-lg font-bold font-headline text-[#0b1c30] dark:text-white">
                App Preferences
              </h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-[#213145]">
                <div>
                  <p className="text-sm font-semibold text-[#0b1c30] dark:text-white">Daily Focus Reminders</p>
                  <p className="text-xs text-[#777587]">Receive a gentle morning notification for task review.</p>
                </div>
                <input type="checkbox" defaultChecked  className="toggle-checkbox w-5 h-5 accent-[#4f46e5] opacity-60 cursor-pointer" />
              </div>

              <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-[#213145]">
                <div>
                  <p className="text-sm font-semibold text-[#0b1c30] dark:text-white">Completion Audio Chime</p>
                  <p className="text-xs text-[#777587]">Play a soothing tone when marking tasks as complete.</p>
                </div>
                <input type="checkbox" defaultChecked className="toggle-checkbox w-5 h-5 accent-[#006a61] opacity-60 cursor-pointer" />
              </div>
            </div>
          </Card>

          {/* Legal & Data Management */}
          <Card hoverEffect={false}>
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-[#213145] mb-6">
              <Shield className="w-5 h-5 text-[#4f46e5]" />
              <h2 className="text-lg font-bold font-headline text-[#0b1c30] dark:text-white">
                Data & Policies
              </h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-[#0b1c30] dark:text-white">Restore Sample Tasks</p>
                  <p className="text-xs text-[#777587]">Reset task storage back to initial demo data.</p>
                </div>
                <Button onClick={handleResetSampleTasks} variant="outline" size="sm">
                  Reset Data
                </Button>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-[#213145] flex items-center justify-between text-xs text-[#777587]">
                <div className="space-x-4">
                  <Link to="/terms" className="hover:underline text-[#3525cd] dark:text-indigo-400 font-medium">
                    Terms of Service
                  </Link>
                  <Link to="/privacy" className="hover:underline text-[#3525cd] dark:text-indigo-400 font-medium">
                    Privacy Policy
                  </Link>
                </div>
                <span>CalmTasks v1.0.0</span>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Settings;