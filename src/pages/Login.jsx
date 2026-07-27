import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { InputField } from '../shared/components/InputField.jsx';
import { Checkbox } from '../shared/components/Checkbox.jsx';
import { googleLogo, appleLogo } from '../assets/image.js';

import { validateEmail, validatePassword } from '../utils/helpers.js';
import useAuth from '../shared/hooks/useAuth.js';
import Loader from '../shared/components/Loader.jsx';

export const Login = () => {
  const navigate = useNavigate();
  const { login, isLoggingIn } = useAuth();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    rememberMe: true
  });

  const [errors, setErrors] = useState({});
  // const [status, setStatus] = useState('idle');
  const [apiError, setApiError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    
    const trimmedPassword = formData.password.trim();
    const credentials = { 
      username: formData.username, 
      password: trimmedPassword 
    };

    try {
      await login(credentials); 
      console.log('Login successful!');
      navigate('/dashboard');
    } catch (error) {
      console.log(error.response?.data?.message || 'Login failed');
    }
  };


  const handleSocialLogin = (provider) => {
    setStatus('loading');
    setTimeout(() => {
      saveUser({
        name: 'Alex Rivera',
        email: provider === 'Google' ? 'alex.rivera@gmail.com' : 'alex@icloud.com'
      });
      navigate('/dashboard');
    }, 800);
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-5 py-8 md:py-12 bg-[#f8f9ff] dark:bg-[#0b1420] text-[#0b1c30] dark:text-[#eaf1ff] relative overflow-hidden">
      <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[45%] h-[45%] bg-[#4f46e5]/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-5%] left-[-5%] w-[35%] h-[35%] bg-[#86f2e4]/20 rounded-full blur-[90px]"></div>
      </div>

      <div className="w-full max-w-110 kinetic-card bg-white dark:bg-[#121f33] p-6 sm:p-8 md:p-10 rounded-xl shadow-[0_2px_4px_rgba(0,0,0,0.05)] border border-[#c7c4d8]/40 dark:border-[#213145]">
        {/* Brand Anchor */}
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="w-14 h-14 bg-[#4f46e5] rounded-xl flex items-center justify-center mb-4 shadow-lg text-white">
            <span className="material-symbols-outlined text-[32px]">task_alt</span>
          </div>
          <h1 className="text-3xl font-bold font-headline text-[#3525cd] dark:text-indigo-400 tracking-tight">
            Welcome Back
          </h1>
          <p className="text-base text-[#464555] dark:text-[#c7c4d8] mt-1">
            Sign in to access your calm task rhythm.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <InputField
            id="username"
            name="username"
            label="USERNAME"
            type="text"
            placeholder=""
            // materialIcon="mail"
            value={formData.username}
            onChange={handleChange}
            error={errors.username}
            required
          />

          <InputField
            id="password"
            name="password"
            label="PASSWORD"
            type="password"
            placeholder="Enter your password"
            // materialIcon="lock"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
            required
          />

          <div className="flex items-center justify-between text-xs pt-1">
            {/* <Checkbox
              id="remember"
              name="rememberMe"
              checked={formData.rememberMe}
              onChange={handleChange}
            >
              Remember me
            </Checkbox> */}
            <a
              href="#forgot"
              onClick={(e) => {
                e.preventDefault();
                alert('A password reset link has been sent to your email.');
              }}
              className="text-[#3525cd] dark:text-indigo-400 font-semibold hover:underline"
            >
              Forgot password?
            </a>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoggingIn}
              className='w-full py-3 px-6 text-white text-base font-semibold rounded-lg shadow-[0_10px_15px_-3px_rgba(79,70,229,0.2)] transition-all flex items-center justify-center gap-2 cursor-pointer bg-[#4f46e5] hover:bg-[#4338ca] active:scale-[0.98]'
            >
              {isLoggingIn ? <Loader/> : 'Login'}
              {/* {status === 'loading' && (
                <>
                  <span className="material-symbols-outlined animate-spin text-[20px]">
                    progress_activity
                  </span>
                  <span>Signing in...</span>
                </>
              )}
              {status === 'success' && (
                <>
                  <span className="material-symbols-outlined text-[20px]">check_circle</span>
                  <span>Success!</span>
                </>
              )}
              {status === 'idle' && (
                <>
                  <span>Log In</span>
                  <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                </>
              )} */}
            </button>
          </div>
        </form>

        {/* Social Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[#c7c4d8] dark:border-[#213145]"></div>
          </div>
          <div className="relative flex justify-center text-xs font-semibold">
            <span className="px-3 bg-white dark:bg-[#121f33] text-[#464555] dark:text-[#c7c4d8] uppercase tracking-widest">
              Or continue with
            </span>
          </div>
        </div>

        {/* Social Buttons */}
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => handleSocialLogin('Google')}
            className="flex items-center justify-center gap-2 py-3 px-4 bg-white dark:bg-[#1a2b42] border border-[#c7c4d8] dark:border-[#213145] rounded-lg hover:bg-slate-50 dark:hover:bg-[#213145] transition-colors cursor-pointer"
          >
            <img src={googleLogo} alt="Google logo" className="w-5 h-5 object-contain" />
            <span className="text-xs font-semibold text-[#0b1c30] dark:text-white">Google</span>
          </button>

          <button
            type="button"
            onClick={() => handleSocialLogin('Apple')}
            className="flex items-center justify-center gap-2 py-3 px-4 bg-white dark:bg-[#1a2b42] border border-[#c7c4d8] dark:border-[#213145] rounded-lg hover:bg-slate-50 dark:hover:bg-[#213145] transition-colors cursor-pointer"
          >
            <img src={appleLogo} alt="Apple logo" className="w-5 h-5 object-contain" />
            <span className="text-xs font-semibold text-[#0b1c30] dark:text-white">Apple</span>
          </button>
        </div>

        {/* Sign Up Link */}
        <div className="mt-8 text-center">
          <p className="text-base text-[#464555] dark:text-[#c7c4d8]">
            Don't have an account?{' '}
            <Link
              to="/signup"
              className="text-[#3525cd] dark:text-indigo-400 font-bold hover:text-[#4f46e5] transition-colors ml-1"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
};

export default Login;
