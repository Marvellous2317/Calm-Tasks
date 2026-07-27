// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { InputField } from '../shared/components/InputField.js';
// import { Checkbox } from '../shared/components/Checkbox.js';
// import { Button } from '../shared/components/Button.js';
// import { googleLogo, appleLogo } from '../assets/image.js';
// import { saveUser } from '../utils/api/axios.js';
// import { validateEmail, validatePassword, validateName } from '../utils/helpers.js';

// export const SignUp = () => {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     password: '',
//     termsAccepted: false
//   });

//   const [errors, setErrors] = useState({});
//   const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success'

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : value
//     }));

//     if (errors[name]) {
//       setErrors((prev) => ({ ...prev, [name]: '' }));
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     // Validation
//     const newErrors = {};
//     if (!validateName(formData.name)) {
//       newErrors.name = 'Please enter your full name (at least 2 characters)';
//     }
//     if (!validateEmail(formData.email)) {
//       newErrors.email = 'Please enter a valid email address';
//     }
//     if (!validatePassword(formData.password)) {
//       newErrors.password = 'Password must be at least 8 characters long';
//     }
//     if (!formData.termsAccepted) {
//       newErrors.terms = 'You must accept the terms to continue';
//     }

//     if (Object.keys(newErrors).length > 0) {
//       setErrors(newErrors);
//       return;
//     }

//     // Micro-interaction state transitions
//     setStatus('loading');

//     setTimeout(() => {
//       setStatus('success');
//       saveUser({
//         name: formData.name,
//         email: formData.email,
//         avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256'
//       });

//       // Delay for redirect feel
//       setTimeout(() => {
//         navigate('/dashboard');
//       }, 1200);
//     }, 1200);
//   };

//   const handleSocialSignUp = (provider) => {
//     setStatus('loading');
//     setTimeout(() => {
//       saveUser({
//         name: provider === 'Google' ? 'Alex Rivera' : 'Alex R.',
//         email: provider === 'Google' ? 'alex.rivera@gmail.com' : 'alex@icloud.com'
//       });
//       navigate('/dashboard');
//     }, 800);
//   };

//   return (
//     <main className="min-h-screen flex items-center justify-center px-5 py-8 md:py-12 bg-[#f8f9ff] dark:bg-[#0b1420] text-[#0b1c30] dark:text-[#eaf1ff] relative overflow-hidden">
//       {/* Background Soft Ambient Decorators */}
//       <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden pointer-events-none">
//         <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] bg-[#4f46e5]/10 rounded-full blur-[100px]"></div>
//         <div className="absolute bottom-[-5%] right-[-5%] w-[35%] h-[35%] bg-[#86f2e4]/20 rounded-full blur-[90px]"></div>
//       </div>

//       {/* Main Card Container */}
//       <div className="w-full max-w-[440px] kinetic-card bg-white dark:bg-[#121f33] p-6 sm:p-8 md:p-10 rounded-xl shadow-[0_2px_4px_rgba(0,0,0,0.05)] border border-[#c7c4d8]/40 dark:border-[#213145]">
//         {/* Brand Anchor */}
//         <div className="flex flex-col items-center mb-8 text-center">
//           <div className="w-14 h-14 bg-[#4f46e5] rounded-xl flex items-center justify-center mb-4 shadow-lg text-white">
//             <span className="material-symbols-outlined text-[32px]">task_alt</span>
//           </div>
//           <h1 className="text-3xl font-bold font-headline text-[#3525cd] dark:text-indigo-400 tracking-tight">
//             CalmTasks
//           </h1>
//           <p className="text-base text-[#464555] dark:text-[#c7c4d8] mt-1">
//             Clarity and focus for your daily rhythm.
//           </p>
//         </div>

//         {/* Registration Form */}
//         <form onSubmit={handleSubmit} className="space-y-4" id="signup-form">
//           {/* Full Name */}
//           <InputField
//             id="name"
//             name="name"
//             label="FULL NAME"
//             type="text"
//             placeholder="Enter your name"
//             materialIcon="person"
//             value={formData.name}
//             onChange={handleChange}
//             error={errors.name}
//             required
//           />

//           {/* Email Address */}
//           <InputField
//             id="email"
//             name="email"
//             label="EMAIL ADDRESS"
//             type="email"
//             placeholder="name@example.com"
//             materialIcon="mail"
//             value={formData.email}
//             onChange={handleChange}
//             error={errors.email}
//             required
//           />

//           {/* Password */}
//           <InputField
//             id="password"
//             name="password"
//             label="PASSWORD"
//             type="password"
//             placeholder="Min. 8 characters"
//             materialIcon="lock"
//             value={formData.password}
//             onChange={handleChange}
//             error={errors.password}
//             required
//           />

//           {/* Terms Checkbox */}
//           <div className="pt-1">
//             <Checkbox
//               id="terms"
//               name="termsAccepted"
//               checked={formData.termsAccepted}
//               onChange={handleChange}
//               required
//             >
//               I agree to the{' '}
//               <Link to="/terms" className="text-[#3525cd] dark:text-indigo-400 font-semibold hover:underline">
//                 Terms of Service
//               </Link>{' '}
//               and{' '}
//               <Link to="/privacy" className="text-[#3525cd] dark:text-indigo-400 font-semibold hover:underline">
//                 Privacy Policy
//               </Link>
//               .
//             </Checkbox>
//             {errors.terms && <p className="text-xs text-red-500 mt-1">{errors.terms}</p>}
//           </div>

//           {/* Submit Button */}
//           <div className="pt-2">
//             <button
//               type="submit"
//               disabled={status !== 'idle'}
//               className={`w-full py-3 px-6 text-white text-base font-semibold rounded-lg shadow-[0_10px_15px_-3px_rgba(79,70,229,0.2)] transition-all flex items-center justify-center gap-2 cursor-pointer ${
//                 status === 'success'
//                   ? 'bg-[#006a61] shadow-[0_10px_15px_-3px_rgba(0,106,97,0.2)]'
//                   : 'bg-[#4f46e5] hover:bg-[#4338ca] active:scale-[0.98]'
//               }`}
//             >
//               {status === 'loading' && (
//                 <>
//                   <span className="material-symbols-outlined animate-spin text-[20px]">
//                     progress_activity
//                   </span>
//                   <span>Creating Account...</span>
//                 </>
//               )}
//               {status === 'success' && (
//                 <>
//                   <span className="material-symbols-outlined text-[20px]">check_circle</span>
//                   <span>Welcome to CalmTasks!</span>
//                 </>
//               )}
//               {status === 'idle' && (
//                 <>
//                   <span>Sign Up</span>
//                   <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
//                 </>
//               )}
//             </button>
//           </div>
//         </form>

//         {/* Social / Divider */}
//         <div className="relative my-6">
//           <div className="absolute inset-0 flex items-center">
//             <div className="w-full border-t border-[#c7c4d8] dark:border-[#213145]"></div>
//           </div>
//           <div className="relative flex justify-center text-xs font-semibold">
//             <span className="px-3 bg-white dark:bg-[#121f33] text-[#464555] dark:text-[#c7c4d8] uppercase tracking-widest">
//               Or continue with
//             </span>
//           </div>
//         </div>

//         {/* Social Buttons */}
//         <div className="grid grid-cols-2 gap-4">
//           <button
//             type="button"
//             onClick={() => handleSocialSignUp('Google')}
//             className="flex items-center justify-center gap-2 py-3 px-4 bg-white dark:bg-[#1a2b42] border border-[#c7c4d8] dark:border-[#213145] rounded-lg hover:bg-slate-50 dark:hover:bg-[#213145] transition-colors cursor-pointer"
//           >
//             <img src={googleLogo} alt="Google logo" className="w-5 h-5 object-contain" />
//             <span className="text-xs font-semibold text-[#0b1c30] dark:text-white">Google</span>
//           </button>

//           <button
//             type="button"
//             onClick={() => handleSocialSignUp('Apple')}
//             className="flex items-center justify-center gap-2 py-3 px-4 bg-white dark:bg-[#1a2b42] border border-[#c7c4d8] dark:border-[#213145] rounded-lg hover:bg-slate-50 dark:hover:bg-[#213145] transition-colors cursor-pointer"
//           >
//             <img src={appleLogo} alt="Apple logo" className="w-5 h-5 object-contain" />
//             <span className="text-xs font-semibold text-[#0b1c30] dark:text-white">Apple</span>
//           </button>
//         </div>

//         {/* Login Link */}
//         <div className="mt-8 text-center">
//           <p className="text-base text-[#464555] dark:text-[#c7c4d8]">
//             Already have an account?{' '}
//             <Link
//               to="/login"
//               className="text-[#3525cd] dark:text-indigo-400 font-bold hover:text-[#4f46e5] transition-colors ml-1"
//             >
//               Log in
//             </Link>
//           </p>
//         </div>
//       </div>
//     </main>
//   );
// };

// export default SignUp;
