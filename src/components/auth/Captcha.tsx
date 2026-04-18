import React, { useState, useEffect } from 'react';
import { RefreshCw } from 'lucide-react';

interface CaptchaProps {
  onValidate: (isValid: boolean) => void;
}

const generateCaptcha = (length = 6) => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

const Captcha: React.FC<CaptchaProps> = ({ onValidate }) => {
  const [captchaCode, setCaptchaCode] = useState(generateCaptcha());
  const [userInput, setUserInput] = useState('');

  useEffect(() => {
    onValidate(userInput === captchaCode);
  }, [userInput, captchaCode, onValidate]);

  const refresh = () => {
    setCaptchaCode(generateCaptcha());
    setUserInput('');
  };

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-700">Verify you're human</label>
      <div className="flex items-center gap-3">
        <div
          className="flex-1 select-none rounded-lg bg-gradient-to-r from-slate-100 to-slate-200 px-4 py-3 text-center font-mono text-xl font-bold tracking-[0.4em] text-gray-800"
          style={{
            backgroundImage:
              'repeating-linear-gradient(45deg, rgba(99,102,241,0.08) 0 2px, transparent 2px 8px)',
            textShadow: '1px 1px 2px rgba(0,0,0,0.15)',
          }}
        >
          <span className="italic" style={{ letterSpacing: '0.4em' }}>
            {captchaCode}
          </span>
        </div>
        <button
          type="button"
          onClick={refresh}
          className="rounded-lg bg-white p-3 shadow-sm ring-1 ring-gray-200 transition hover:bg-gray-50 hover:ring-indigo-300"
          aria-label="Refresh captcha"
        >
          <RefreshCw className="h-5 w-5 text-gray-600" />
        </button>
      </div>
      <input
        type="text"
        value={userInput}
        onChange={(e) => setUserInput(e.target.value.toUpperCase())}
        placeholder="Enter the code above"
        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
      />
      {userInput && userInput !== captchaCode && (
        <p className="text-xs text-red-500">Captcha does not match</p>
      )}
      {userInput && userInput === captchaCode && (
        <p className="text-xs text-green-600">Captcha verified ✓</p>
      )}
    </div>
  );
};

export default Captcha;
