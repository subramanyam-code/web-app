import React from 'react';

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ title, subtitle, children }) => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-fuchsia-600 via-sky-600 to-emerald-500">
      {/* Animated background blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-96 w-96 animate-pulse rounded-full bg-fuchsia-400 opacity-30 mix-blend-overlay blur-3xl" />
        <div className="absolute top-1/3 -right-40 h-96 w-96 animate-pulse rounded-full bg-cyan-400 opacity-30 mix-blend-overlay blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 h-96 w-96 animate-pulse rounded-full bg-lime-400 opacity-25 mix-blend-overlay blur-3xl" />
      </div>

      {/* Rotating innovation background effect */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <svg className="animate-spin-slow w-full h-full opacity-20" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="100" cy="100" r="80" stroke="#f9a8d4" strokeWidth="6" strokeDasharray="20 20" />
          <circle cx="100" cy="100" r="60" stroke="#38bdf8" strokeWidth="4" strokeDasharray="10 10" />
          <circle cx="100" cy="100" r="40" stroke="#22c55e" strokeWidth="2" strokeDasharray="5 5" />
          <g>
            <circle cx="100" cy="30" r="6" fill="#f9a8d4" />
            <circle cx="170" cy="100" r="4" fill="#38bdf8" />
            <circle cx="100" cy="170" r="5" fill="#22c55e" />
            <circle cx="30" cy="100" r="3" fill="#fcd34d" />
          </g>
        </svg>
      </div>

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-10">
        {/* Brand */}
        <div className="mb-8 text-center">
          <h1 className="bg-gradient-to-r from-white to-blue-200 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent drop-shadow-md sm:text-6xl">
            testAing
          </h1>
          <p className="mt-2 text-sm font-medium text-blue-100">
            Engineering trust through testing
          </p>
        </div>

        {/* Card */}
        <div className="w-full max-w-md">
          <div className="rounded-2xl border border-white/30 bg-white/95 p-8 shadow-2xl backdrop-blur-xl">
            <div className="mb-6 text-center">
              <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
              <p className="mt-1 text-sm text-gray-500">{subtitle}</p>
            </div>
            {children}
          </div>
          <p className="mt-6 text-center text-xs text-blue-100">
            © {new Date().getFullYear()} testAing. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
