// Centralized image and asset exports
import React from 'react';

// Official Google 'G' Logo SVG Data URI
export const googleLogo = "https://lh3.googleusercontent.com/aida-public/AB6AXuDmrFspxGqwkaU_cB3UbKYReIvA2Az_YDM7ZP88shWjSwsOVKkCcAa2I3obu55KKcnpj7UtjQJbDolCsckBW4NYfWAYZCi2dZAE_6PYtceiUX_KT9rrPQz-E-gPQRuhWPUsDAG_N3PrtHGNdbtdL_TN4GqvooVyPZA5SCcJzegRij5La0jAUGzHDHFCdpLnMG_KO8hlV_bjiHCG81RvYD8Iij30Dh20dK8KLSkHNUqmdWzbJpd3CzwguUmPAXkogaLr5C2Z0XPtuJ8";

// Official Apple Logo SVG Data URI
export const appleLogo = "https://lh3.googleusercontent.com/aida-public/AB6AXuBjt2OvaaYkur8xfTHVDzcwYK9Kes0j92GPZj-szODYimJNoJIpw73mERcScStBNeJTKZyLG_B6AAf_cEqoUaeyWjfYGFcJa671HL1GPDxINO-HSinb03C1_OwcqpDfvNBpxPNnp6VKeidnQN1VsvlZhP3z690aDLqhGyLJa_OQCcLz1pYgKqVIvnfZKcsD1NWhGJ1foBU61LXLitHglXvoPHkK4q59RRqZki42iyHO0PmsD86mvcoYQfk6FyZ-497OqDQMmK8E3Yo";

// CalmTasks Brand Icon Component
export const BrandIcon = ({ className = "w-14 h-14" }) => (
  <div className={`${className} bg-[#4f46e5] rounded-xl flex items-center justify-center shadow-lg text-white`}>
    <span className="material-symbols-outlined text-[32px]">task_alt</span>
  </div>
);

// User Avatar Placeholder
export const userAvatar = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256";

// Zen Calm Focus Illustration Placeholder
export const calmFocusIllustration = "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=600";
