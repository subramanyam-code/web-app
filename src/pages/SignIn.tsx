import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, LogIn, CheckCircle2, AlertCircle } from 'lucide-react';
import AuthLayout from '@/components/auth/AuthLayout';

const SignIn: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const isFormValid = email.trim() && password.trim();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const users: Array<{ email: string; password: string }> = JSON.parse(
      localStorage.getItem('testaing_users') || '[]'
    );
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

    if (!user) {
      setError('No account found with this email. Please sign up first.');
      return;
    }
    if (user.password !== password) {
      setError('Incorrect password. Please try again.');
      return;
    }

    // Successful login
    localStorage.setItem('testaing_current_user', JSON.stringify({ email: user.email }));
    setSuccess(true);
    setTimeout(() => navigate('/welcome'), 1500);
  };

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to continue to testAing">
      {success ? (
        <div className="flex flex-col items-center space-y-3 py-6 text-center">
          <CheckCircle2 className="h-16 w-16 text-green-500" />
          <h3 className="text-xl font-bold text-gray-900">Login successful!</h3>
          <p className="text-sm text-gray-600">Taking you to your dashboard…</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {/* Email */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Email address</label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError('');
                }}
                placeholder="yourname@gmail.com"
                className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Password</label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError('');
                }}
                placeholder="Your password"
                className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-10 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            <div className="mt-2 text-right">
              <Link
                to="/forgot-password"
                className="text-xs font-semibold text-indigo-600 transition hover:text-indigo-800 hover:underline"
              >
                Forgot password?
              </Link>
            </div>
          </div>


          {/* Error */}
          {error && (
            <div className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-700">
              <AlertCircle className="h-4 w-4 flex-shrink-0" />
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={!isFormValid}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:from-blue-700 hover:to-purple-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:shadow-lg"
          >
            <LogIn className="h-4 w-4" />
            Sign In
          </button>

          <p className="pt-2 text-center text-sm text-gray-600">
            New user?{' '}
            <Link
              to="/signup"
              className="font-semibold text-indigo-600 transition hover:text-indigo-800 hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </form>
      )}
    </AuthLayout>
  );
};

export default SignIn;
