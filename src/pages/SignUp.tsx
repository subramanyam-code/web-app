import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Phone, Lock, Eye, EyeOff, UserPlus, CheckCircle2, AlertCircle } from 'lucide-react';
import AuthLayout from '@/components/auth/AuthLayout';
import Captcha from '@/components/auth/Captcha';

interface FormData {
  email: string;
  mobile: string;
  password: string;
  confirmPassword: string;
}

interface FormErrors {
  email?: string;
  mobile?: string;
  password?: string;
  confirmPassword?: string;
}

const SignUp: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<FormData>({
    email: '',
    mobile: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [captchaValid, setCaptchaValid] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [success, setSuccess] = useState(false);

  // Validation
  const errors: FormErrors = useMemo(() => {
    const e: FormErrors = {};
    if (formData.email && !/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(formData.email)) {
      e.email = 'Email must be a valid Gmail address (e.g. name@gmail.com)';
    }
    if (formData.mobile && !/^\d{10}$/.test(formData.mobile)) {
      e.mobile = 'Mobile number must be exactly 10 digits';
    }
    if (formData.password && formData.password.length < 6) {
      e.password = 'Password must be at least 6 characters';
    }
    if (formData.confirmPassword && formData.confirmPassword !== formData.password) {
      e.confirmPassword = 'Passwords do not match';
    }
    return e;
  }, [formData]);

  const isFormValid =
    formData.email &&
    formData.mobile &&
    formData.password &&
    formData.confirmPassword &&
    Object.keys(errors).length === 0 &&
    captchaValid;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setSubmitError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    // Check if user exists
    const existingUsers = JSON.parse(localStorage.getItem('testaing_users') || '[]');
    if (existingUsers.some((u: { email: string }) => u.email === formData.email)) {
      setSubmitError('An account with this email already exists');
      return;
    }

    // Save user
    const newUser = {
      email: formData.email,
      mobile: formData.mobile,
      password: formData.password, // Note: in production, never store plain passwords
      createdAt: new Date().toISOString(),
    };
    existingUsers.push(newUser);
    localStorage.setItem('testaing_users', JSON.stringify(existingUsers));

    setSuccess(true);
    setTimeout(() => navigate('/signin'), 1800);
  };

  return (
    <AuthLayout title="Create your account" subtitle="Join testAing in just a few seconds">
      {success ? (
        <div className="flex flex-col items-center space-y-3 py-6 text-center">
          <CheckCircle2 className="h-16 w-16 text-green-500" />
          <h3 className="text-xl font-bold text-gray-900">Account created!</h3>
          <p className="text-sm text-gray-600">Redirecting you to sign in…</p>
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
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="yourname@gmail.com"
                className={`w-full rounded-lg border bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:ring-2 ${
                  errors.email
                    ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                    : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-200'
                }`}
              />
            </div>
            {errors.email && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-500">
                <AlertCircle className="h-3 w-3" /> {errors.email}
              </p>
            )}
          </div>

          {/* Mobile */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Mobile number</label>
            <div className="relative">
              <Phone className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                type="tel"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                maxLength={10}
                placeholder="10-digit mobile number"
                className={`w-full rounded-lg border bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:ring-2 ${
                  errors.mobile
                    ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                    : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-200'
                }`}
              />
            </div>
            {errors.mobile && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-500">
                <AlertCircle className="h-3 w-3" /> {errors.mobile}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Password</label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="At least 6 characters"
                className={`w-full rounded-lg border bg-white py-2.5 pl-10 pr-10 text-sm outline-none transition focus:ring-2 ${
                  errors.password
                    ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                    : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-200'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-500">
                <AlertCircle className="h-3 w-3" /> {errors.password}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Confirm password</label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                type={showConfirm ? 'text' : 'password'}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter your password"
                className={`w-full rounded-lg border bg-white py-2.5 pl-10 pr-10 text-sm outline-none transition focus:ring-2 ${
                  errors.confirmPassword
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
            {errors.confirmPassword && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-500">
                <AlertCircle className="h-3 w-3" /> {errors.confirmPassword}
              </p>
            )}
          </div>

          {/* Captcha */}
          <Captcha onValidate={setCaptchaValid} />

          {/* Submit error */}
          {submitError && (
            <div className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-700">
              <AlertCircle className="h-4 w-4 flex-shrink-0" />
              {submitError}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={!isFormValid}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:from-blue-700 hover:to-purple-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:shadow-lg"
          >
            <UserPlus className="h-4 w-4" />
            Create Account
          </button>

          <p className="pt-2 text-center text-sm text-gray-600">
            Already have an account?{' '}
            <Link
              to="/signin"
              className="font-semibold text-indigo-600 transition hover:text-indigo-800 hover:underline"
            >
              Sign In
            </Link>
          </p>
        </form>
      )}
    </AuthLayout>
  );
};

export default SignUp;
