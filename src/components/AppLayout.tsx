import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Lock, UserPlus, LogIn } from 'lucide-react';

const AppLayout: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Auto-redirect after brief splash
    const isLoggedIn = !!localStorage.getItem('testaing_current_user');
    const timer = setTimeout(() => {
      navigate(isLoggedIn ? '/welcome' : '/signin');
    }, 1200);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-700">
      {/* Animated background blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-96 w-96 animate-pulse rounded-full bg-blue-400 opacity-30 mix-blend-overlay blur-3xl" />
        <div className="absolute top-1/3 -right-40 h-96 w-96 animate-pulse rounded-full bg-purple-400 opacity-30 mix-blend-overlay blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 h-96 w-96 animate-pulse rounded-full bg-pink-400 opacity-20 mix-blend-overlay blur-3xl" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-10">
        <div className="mb-8 text-center">
          <div className="mb-4 flex justify-center">
            <div className="rounded-2xl bg-white/20 p-4 shadow-xl backdrop-blur-md">
              <ShieldCheck className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="bg-gradient-to-r from-white to-blue-200 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent drop-shadow-md sm:text-6xl">
            testAing
          </h1>
          <p className="mt-3 text-base font-medium text-blue-100">
            Engineering trust through testing
          </p>
          {/* Rotating innovation background effect */}
          <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
            <svg className="animate-spin-slow h-80 w-80 opacity-20" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="100" cy="100" r="80" stroke="#fff" strokeWidth="6" strokeDasharray="20 20" />
              <circle cx="100" cy="100" r="60" stroke="#60a5fa" strokeWidth="4" strokeDasharray="10 10" />
              <circle cx="100" cy="100" r="40" stroke="#a78bfa" strokeWidth="2" strokeDasharray="5 5" />
              <g>
                <circle cx="100" cy="30" r="6" fill="#fff" />
                <circle cx="170" cy="100" r="4" fill="#60a5fa" />
                <circle cx="100" cy="170" r="5" fill="#a78bfa" />
                <circle cx="30" cy="100" r="3" fill="#f472b6" />
              </g>
            </svg>
          </div>
        </div>

        <div className="grid w-full max-w-md gap-3">
          <button
            onClick={() => navigate('/signin')}
            className="flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-indigo-700 shadow-xl transition hover:scale-[1.02] hover:shadow-2xl"
          >
            <LogIn className="h-4 w-4" />
            Sign In to Your Account
          </button>
          <button
            onClick={() => navigate('/signup')}
            className="flex items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:scale-[1.02] hover:bg-white/20"
          >
            <UserPlus className="h-4 w-4" />
            Create a New Account
          </button>
        </div>

        <div className="mt-10 flex items-center gap-2 text-xs text-blue-100">
          <Lock className="h-3 w-3" />
          Your data is stored locally and never shared
        </div>
      </div>
    </div>
  );
};

export default AppLayout;
