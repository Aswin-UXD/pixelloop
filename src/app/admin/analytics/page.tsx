'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Save, TrendingUp, Users, FileText, Star } from 'lucide-react';
import Link from 'next/link';

interface StatsData {
  pageViews: number;
  inquiries: number;
  projects: number;
  rating: number;
}

export default function AnalyticsEditor() {
  const [data, setData] = useState<StatsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      const response = await fetch('/api/admin/auth');
      const authData = await response.json();
      if (!authData.authenticated || !authData.twoFactorVerified) {
        if (authData.authenticated && !authData.twoFactorVerified) {
          router.push('/admin/2fa');
        } else {
          router.push('/admin');
        }
        return;
      }
      fetchData();
    };
    checkAuth();
  }, [router]);

  const fetchData = async () => {
    try {
      const response = await fetch('/api/content');
      if (response.ok) {
        const content = await response.json();
        setData(content.stats);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!data) return;

    setSaving(true);
    try {
      const response = await fetch('/api/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stats: data }),
      });

      if (response.ok) {
        alert('Analytics updated successfully!');
      } else {
        alert('Failed to save changes');
      }
    } catch (error) {
      console.error('Error saving data:', error);
      alert('Error saving changes');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B0B0D] text-white flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-[#0B0B0D] text-white flex items-center justify-center">
        <div className="text-xl">Error loading data</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-white">
      {/* Header */}
      <header className="border-b border-white/10 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <Link
            href="/admin/dashboard"
            className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Dashboard
          </Link>
          <h1 className="text-2xl font-bold">Edit Analytics</h1>
        </div>
      </header>

      {/* Form */}
      <main className="px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="glass-card p-8 rounded-2xl space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-xl font-semibold mb-2">Website Statistics</h2>
              <p className="text-gray-400">Update the analytics displayed on the admin dashboard</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass p-6 rounded-xl">
                <div className="flex items-center gap-3 mb-4">
                  <TrendingUp size={24} className="text-[var(--color-brand-primary)]" />
                  <h3 className="text-lg font-semibold">Page Views</h3>
                </div>
                <input
                  type="number"
                  value={data.pageViews}
                  onChange={(e) => setData({ ...data, pageViews: parseInt(e.target.value) || 0 })}
                  className="w-full bg-[#0B0B0D] border border-white/10 rounded-xl px-4 py-3 text-white text-2xl font-bold focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all"
                />
              </div>

              <div className="glass p-6 rounded-xl">
                <div className="flex items-center gap-3 mb-4">
                  <Users size={24} className="text-[var(--color-brand-highlight)]" />
                  <h3 className="text-lg font-semibold">Inquiries</h3>
                </div>
                <input
                  type="number"
                  value={data.inquiries}
                  onChange={(e) => setData({ ...data, inquiries: parseInt(e.target.value) || 0 })}
                  className="w-full bg-[#0B0B0D] border border-white/10 rounded-xl px-4 py-3 text-white text-2xl font-bold focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all"
                />
              </div>

              <div className="glass p-6 rounded-xl">
                <div className="flex items-center gap-3 mb-4">
                  <FileText size={24} className="text-green-400" />
                  <h3 className="text-lg font-semibold">Projects</h3>
                </div>
                <input
                  type="number"
                  value={data.projects}
                  onChange={(e) => setData({ ...data, projects: parseInt(e.target.value) || 0 })}
                  className="w-full bg-[#0B0B0D] border border-white/10 rounded-xl px-4 py-3 text-white text-2xl font-bold focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all"
                />
              </div>

              <div className="glass p-6 rounded-xl">
                <div className="flex items-center gap-3 mb-4">
                  <Star size={24} className="text-yellow-400" />
                  <h3 className="text-lg font-semibold">Rating</h3>
                </div>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="5"
                  value={data.rating}
                  onChange={(e) => setData({ ...data, rating: parseFloat(e.target.value) || 0 })}
                  className="w-full bg-[#0B0B0D] border border-white/10 rounded-xl px-4 py-3 text-white text-2xl font-bold focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all"
                />
              </div>
            </div>

            <div className="flex justify-end pt-6">
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-2 px-6 py-3 bg-[var(--color-brand-primary)] hover:bg-[var(--color-brand-glow)] text-white font-medium rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save size={16} />
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}