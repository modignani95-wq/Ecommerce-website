import React, {useState} from 'react';
import {AlertCircle, Eye, EyeOff, Lock, X} from 'lucide-react';
import {useStore} from '../context/StoreContext';
import {BrandMark} from './BrandMark';

export const AuthModal: React.FC = () => {
  const {authModalOpen, setAuthModalOpen, login} = useStore();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!authModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = login(identifier, password);
    if (!res.ok) {
      setError(res.error || 'Invalid phone/email or password.');
      return;
    }
    setError(null);
    setIdentifier('');
    setPassword('');
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div
        className="absolute inset-0 bg-[#1A2332]/45 backdrop-blur-[2px] animate-fade-in"
        onClick={() => setAuthModalOpen(false)}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Sign in to ROYL Supermarket"
        className="relative w-full sm:max-w-[400px] rounded-t-3xl sm:rounded-2xl bg-white border border-[#E2E8F0] shadow-2xl overflow-hidden animate-fade-slide-up pb-safe max-h-[90vh] overflow-y-auto overscroll-contain"
      >
        <div className="px-6 pt-6 pb-4 flex items-start justify-between gap-2">
          <div>
            <BrandMark variant="header-lockup" />
            <h2 className="mt-4 text-lg font-bold text-[#1A2332] tracking-[-0.02em]">
              Sign in to your account
            </h2>
            <p className="text-xs text-[#475569] mt-1">
              Enter your registered mobile number or email to continue.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAuthModalOpen(false)}
            className="royl-btn-press w-9 h-9 rounded-full bg-[#F8F9FA] border border-[#E2E8F0] text-[#475569] hover:text-[#1A2332] inline-flex items-center justify-center shrink-0"
            aria-label="Close sign in"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 pb-7 space-y-4">
          <div>
            <label htmlFor="royl-auth-id" className="block text-xs font-semibold text-[#1A2332] mb-1.5">
              Email or Mobile Number
            </label>
            <input
              id="royl-auth-id"
              type="text"
              autoComplete="username"
              value={identifier}
              onChange={(e) => {
                setIdentifier(e.target.value);
                setError(null);
              }}
              placeholder="name@example.com or 10-digit mobile"
              className="w-full h-11 rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] px-4 text-base sm:text-sm text-[#1A2332] placeholder:text-[#64748B] focus:bg-white focus:border-[#0A4D92] focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label htmlFor="royl-auth-pw" className="block text-xs font-semibold text-[#1A2332] mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                id="royl-auth-pw"
                type={showPw ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(null);
                }}
                placeholder="Enter your password"
                className="w-full h-11 rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] pl-4 pr-11 text-base sm:text-sm text-[#1A2332] placeholder:text-[#64748B] focus:bg-white focus:border-[#0A4D92] focus:outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPw((s) => !s)}
                className="royl-btn-press absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full inline-flex items-center justify-center text-[#475569] hover:text-[#1A2332]"
                aria-label={showPw ? 'Hide password' : 'Show password'}
              >
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="flex items-start gap-2 rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-[#DC2626]">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="royl-btn-press w-full h-11 rounded-full bg-[#0A4D92] hover:bg-[#07396D] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-sm"
          >
            <Lock className="w-4 h-4" />
            Sign In
          </button>

          <p className="text-[11px] text-center text-[#64748B] leading-relaxed">
            New shoppers can sign in with any 10-digit mobile number or email (4+ character password).
          </p>
        </form>
      </div>
    </div>
  );
};
