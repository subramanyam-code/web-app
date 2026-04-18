import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, ShieldCheck, Mail, Calendar } from 'lucide-react';
import AuthLayout from '@/components/auth/AuthLayout';

const Welcome: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<{ email: string } | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('testaing_current_user');
    if (!stored) {
      navigate('/signin');
      return;
    }
    setUser(JSON.parse(stored));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('testaing_current_user');
    navigate('/signin');
  };

  if (!user) return null;

  return (
    <AuthLayout title="You're signed in" subtitle="Welcome to your testAing dashboard">
      <div className="space-y-5">
        <div className="flex items-center justify-center">
          <div className="rounded-full bg-gradient-to-br from-blue-500 to-purple-600 p-4 shadow-lg">
            <ShieldCheck className="h-10 w-10 text-white" />
          </div>
        </div>

        <div className="space-y-3 rounded-lg bg-gray-50 p-4">
          <div className="flex items-center gap-3 text-sm">
            <Mail className="h-4 w-4 text-indigo-600" />
            <span className="font-medium text-gray-600">Email:</span>
            <span className="text-gray-900">{user.email}</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Calendar className="h-4 w-4 text-indigo-600" />
            <span className="font-medium text-gray-600">Session:</span>
            <span className="text-gray-900">{new Date().toLocaleString()}</span>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-red-500 to-pink-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:from-red-600 hover:to-pink-700 hover:shadow-xl"
        >
          <LogOut className="h-4 w-4" />
          Log Out
        </button>
      </div>
    </AuthLayout>
  );
};

export default Welcome;
