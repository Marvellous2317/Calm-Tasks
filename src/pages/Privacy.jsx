import React from 'react';
import { Navbar } from '../shared/components/Navbar.jsx';
import { Card } from '../shared/components/Card.jsx';
import { Link } from 'react-router-dom';
import { ArrowRight } from '../assets/icons.js';

export const Privacy = () => {
  return (
    <div className="min-h-screen bg-[#f8f9ff] dark:bg-[#0b1420] text-[#0b1c30] dark:text-[#eaf1ff]">
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <Card hoverEffect={false}>
          <div className="border-b border-slate-100 dark:border-[#213145] pb-6 mb-6">
            <h1 className="text-3xl font-bold font-headline text-[#3525cd] dark:text-indigo-400">
              Privacy Policy
            </h1>
            <p className="text-sm text-[#777587] mt-1">Last updated: July 22, 2026</p>
          </div>

          <div className="space-y-6 text-sm leading-relaxed text-[#464555] dark:text-[#c7c4d8]">
            <section>
              <h2 className="text-base font-bold text-[#0b1c30] dark:text-white mb-2">1. Data Privacy Principles</h2>
              <p>
                Your privacy is core to our mission of providing a calm, distraction-free environment. We do not sell your personal information or share task records with third-party advertisers.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-[#0b1c30] dark:text-white mb-2">2. Information We Collect</h2>
              <p>
                We only collect basic account information (such as name and email address) during registration to personalize your focus score and task dashboard experience.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-[#0b1c30] dark:text-white mb-2">3. Security & Control</h2>
              <p>
                You can view, export, or reset your saved tasks and account details at any time from the Settings menu.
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

export default Privacy;
