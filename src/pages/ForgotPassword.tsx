import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  KeyRound,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import AuthLayout from '@/components/auth/AuthLayout';

interface StoredUser {
  email: string;
  mobile: string;
  password: string;
  createdAt?: string;
}

const ForgotPassword: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: verify, 2: new password, 3: success

  // Step 1 fields
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [verifyError, setVerifyError] = useState('');

  // Step 2 fields
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // ---------- Validation ----------
  const emailError = useMemo(() => {
    if (!email) return '';
    return /^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email)
      ? ''
      : 'Email must be a valid Gmail address';
  }, [email]);

  const mobileError = useMemo(() => {
    if (!mobile) return '';
    return /^\d{10}$/.test(mobile) ? '' : 'Mobile number must be exactly 10 digits';
  }, [mobile]);

  const passwordError = useMemo(() => {
    if (!newPassword) return '';
    return newPassword.length >= 6 ? '' : 'Password must be at least 6 characters';
  }, [newPassword]);

  const confirmError = useMemo(() => {
    if (!confirmPassword) return '';
    return confirmPassword === newPassword ? '' : 'Passwords do not match';
  }, [confirmPassword, newPassword]);

  const canVerify = email && mobile && !emailError && !mobileError;
  const canReset =
    newPassword && confirmPassword && !passwordError && !confirmError;

  // ---------- Handlers ----------
  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setVerifyError('');
    if (!canVerify) return;

    const users: StoredUser[] = JSON.parse(
      localStorage.getItem('testaing_users') || '[]'
    );

    const matched = users.find(
      (u) =>
        u.email.toLowerCase() === email.toLowerCase().trim() &&
        u.mobile === mobile.trim()
    );

    if (!matched) {
      // More helpful error: check which piece doesn't match
      const emailExists = users.some(
        (u) => u.email.toLowerCase() === email.toLowerCase().trim()
      );
      if (!emailExists) {
        setVerifyError('No account found with this email address.');
      } else {
        setVerifyError(
          'The mobile number does not match our records for this email.'
        );
      }
      return;
    }

    setStep(2);
  };

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canReset) return;

    const users: StoredUser[] = JSON.parse(
      localStorage.getItem('testaing_users') || '[]'
    );

    const updated = users.map((u) =>
      u.email.toLowerCase() === email.toLowerCase().trim() &&
      u.mobile === mobile.trim()
        ? { ...u, password: newPassword }
        : u
    );

    localStorage.setItem('testaing_users', JSON.stringify(updated));

    // If this user was the "current user", log them out to force re-login
    const current = localStorage.getItem('testaing_current_user');
    if (current) {
      const cu = JSON.parse(current);
      if (cu.email?.toLowerCase() === email.toLowerCase().trim()) {
        localStorage.removeItem('testaing_current_user');
      }
    }

    setStep(3);
    setTimeout(() => navigate('/signin'), 2200);
  };

  // ---------- Render helpers ----------
  const Stepper = () => (
    <div className="mb-6 flex items-center justify-center gap-2">
      {[1, 2, 3].map((n) => (
        <React.Fragment key={n}>
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition ${
              step >= n
                ? 'bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-md'
                : 'bg-gray-200 text-gray-500'
            }`}
          >
            {step > n ? <CheckCircle2 className="h-4 w-4" /> : n}
          </div>
          {n < 3 && (
            <div
              className={`h-1 w-10 rounded-full transition ${
                step > n ? 'bg-gradient-to-r from-blue-600 to-purple-600' : 'bg-gray-200'
              }`}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );

  // ---------- Step 1: Verify Identity ----------
  if (step === 1) {
    return (
      <AuthLayout
        title="Forgot your password?"
        subtitle="Verify your identity to reset your password"
      >
        <Stepper />
        <form onSubmit={handleVerify} className="space-y-4" noValidate>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Registered email
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setVerifyError('');
                }}
                placeholder="yourname@gmail.com"
                className={`w-full rounded-lg border bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:ring-2 ${
                  emailError
                    ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                    : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-200'
                }`}
              />
            </div>
            {emailError && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-500">
                <AlertCircle className="h-3 w-3" /> {emailError}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Registered mobile number
            </label>
            <div className="relative">
              <Phone className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                type="tel"
                value={mobile}
                onChange={(e) => {
                  setMobile(e.target.value.replace(/\D/g, ''));
                  setVerifyError('');
                }}
                maxLength={10}
                placeholder="10-digit mobile number"
                className={`w-full rounded-lg border bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:ring-2 ${
                  mobileError
                    ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                    : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-200'
                }`}
              />
            </div>
            {mobileError && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-500">
                <AlertCircle className="h-3 w-3" /> {mobileError}
              </p>
            )}
          </div>

          {verifyError && (
            <div className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-700">
              <AlertCircle className="h-4 w-4 flex-shrink-0" />
              {verifyError}
            </div>
          )}

          <button
            type="submit"
            disabled={!canVerify}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:from-blue-700 hover:to-purple-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:shadow-lg"
          >
            Verify Identity
            <ArrowRight className="h-4 w-4" />
          </button>

          <p className="pt-2 text-center text-sm text-gray-600">
            Remembered your password?{' '}
            <Link
              to="/signin"
              className="font-semibold text-indigo-600 transition hover:text-indigo-800 hover:underline"
            >
              Back to Sign In
            </Link>
          </p>
        </form>
      </AuthLayout>
    );
  }

  // ---------- Step 2: Set New Password ----------
  if (step === 2) {
    return (
      <AuthLayout
        title="Set a new password"
        subtitle="Choose a strong password for your account"
      >
        <Stepper />
        <form onSubmit={handleReset} className="space-y-4" noValidate>
          <div className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
              <span>Identity verified for <strong>{email}</strong></span>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              New password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                type={showNew ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="At least 6 characters"
                className={`w-full rounded-lg border bg-white py-2.5 pl-10 pr-10 text-sm outline-none transition focus:ring-2 ${
                  passwordError
                    ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                    : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-200'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowNew((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showNew ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            {passwordError && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-500">
                <AlertCircle className="h-3 w-3" /> {passwordError}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Confirm new password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                type={showConfirm ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
                className={`w-full rounded-lg border bg-white py-2.5 pl-10 pr-10 text-sm outline-none transition focus:ring-2 ${
                  confirmError
                    ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                    : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-200'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowConfirm((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showConfirm ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            {confirmError && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-500">
                <AlertCircle className="h-3 w-3" /> {confirmError}
              </p>
            )}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
            <button
              type="submit"
              disabled={!canReset}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:from-blue-700 hover:to-purple-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:shadow-lg"
            >
              <KeyRound className="h-4 w-4" />
              Reset Password
            </button>
          </div>
        </form>
      </AuthLayout>
    );
  }

  // ---------- Step 3: Success ----------
  return (
    <AuthLayout
      title="Password reset successful"
      subtitle="Your password has been updated"
    >
      <Stepper />
      <div className="flex flex-col items-center space-y-3 py-4 text-center">
        <CheckCircle2 className="h-16 w-16 text-green-500" />
        <h3 className="text-xl font-bold text-gray-900">All done!</h3>
        <p className="text-sm text-gray-600">
          You can now sign in with your new password.
        </p>
        <p className="text-xs text-gray-400">Redirecting to Sign In…</p>
      </div>
    </AuthLayout>
  );
};

export default ForgotPassword;
