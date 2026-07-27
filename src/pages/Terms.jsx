import React from 'react';
import { Navbar } from '../shared/components/Navbar.jsx';
import { Card } from '../shared/components/Card.jsx';
import { Link } from 'react-router-dom';
import { ArrowRight } from '../assets/icons.js';

export const Terms = () => {
  return (
    <div className="min-h-screen bg-[#f8f9ff] dark:bg-[#0b1420] text-[#0b1c30] dark:text-[#eaf1ff]">
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <Card hoverEffect={false}>
          <div className="border-b border-slate-100 dark:border-[#213145] pb-6 mb-6">
            <h1 className="text-3xl font-bold font-headline text-[#3525cd] dark:text-indigo-400">
              Terms of Service
            </h1>
            <p className="text-sm text-[#777587] mt-1">Last updated: July 22, 2026</p>
          </div>

          <div className="space-y-6 text-sm leading-relaxed text-[#464555] dark:text-[#c7c4d8]">
            <section>
              <h2 className="text-base font-bold text-[#0b1c30] dark:text-white mb-2">1. Acceptance of Terms</h2>
              <p>
                By creating an account or using CalmTasks, you agree to comply with and be bound by these Terms of Service. If you do not agree, please do not use the service.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-[#0b1c30] dark:text-white mb-2">2. Calm Tasks Philosophy</h2>
              <p>
                CalmTasks is designed to promote mental clarity, thoughtful organization, and daily rhythm. Users are responsible for managing their account data and task content respectfully.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-[#0b1c30] dark:text-white mb-2">3. User Data & Local Storage</h2>
              <p>
                All your task lists and personal preferences are stored securely in client browser storage and local state sessions. You maintain full ownership and control over your tasks at all times.
              </p>
            </section>

            <div className="pt-6 border-t border-slate-100 dark:border-[#213145] flex items-center justify-between">
              <Link to="/signup" className="text-[#3525cd] font-semibold hover:underline inline-flex items-center gap-1">
                Back to Sign Up <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
};

export default Terms;
