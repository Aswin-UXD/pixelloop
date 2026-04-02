'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

function AdminTwoFactorContent() {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState('');
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const sid = searchParams.get('sessionId');
    if (sid) {
      setSessionId(sid);
    } else {
      router.push('/admin');
    }
  }, [searchParams, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ twoFactorCode: code, sessionId }),
      });

      if (response.ok) {
        router.push('/admin/dashboard');
      } else {
        const data = await response.json();
        setError(data.error || 'Invalid code');
      }
    } catch (error) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setLoading(true);
    setError('');

    try {
      // Resend 2FA code by re-authenticating with password
      // In production, you'd store the password temporarily or use a different method
      const response = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: 'admin123' }), // This should be handled differently in production
      });

      if (response.ok) {
        const data = await response.json();
        if (data.requiresTwoFactor) {
          setSessionId(data.sessionId);
          setError('');
          alert('New 2FA code sent!');
        }
      } else {
        setError('Failed to resend code');
      }
    } catch (error) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0D] flex items-center justify-center px-4">
      <div className="max-w-md w-full glass-card p-8 rounded-2xl">
        <h1 className="text-2xl font-bold text-white text-center mb-2">Two-Factor Authentication</h1>
        <p className="text-gray-400 text-center mb-6">
          Enter the 6-digit code sent to your admin email/phone
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              Verification Code
            </label>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              className="w-full bg-[#0B0B0D] border border-white/10 rounded-xl px-4 py-3 text-white text-center text-2xl font-mono tracking-widest focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all"
              placeholder="000000"
              maxLength={6}
              required
            />
          </div>

          {error && (
            <p className="text-red-400 text-sm text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading || code.length !== 6}
            className="w-full py-3 bg-[var(--color-brand-primary)] hover:bg-[var(--color-brand-glow)] text-white font-medium rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Verifying...' : 'Verify Code'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={handleResend}
            disabled={loading}
            className="text-[var(--color-brand-primary)] hover:text-[var(--color-brand-glow)] text-sm transition-colors disabled:opacity-50"
          >
            Didn't receive code? Resend
          </button>
        </div>

        <div className="mt-4 text-center">
          <button
            onClick={() => router.push('/admin')}
            className="text-gray-400 hover:text-white text-sm transition-colors"
          >
            ← Back to Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminTwoFactor() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#0B0B0D] flex items-center justify-center">
        <div className="text-xl text-white">Loading...</div>
      </div>
    }>
      <AdminTwoFactorContent />
    </Suspense>
  );
}