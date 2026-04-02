'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Save } from 'lucide-react';
import Link from 'next/link';

interface ContactData {
  title: string;
  description: string;
  location: string;
  phone: string;
  email: string;
  whatsapp: string;
  businessHours: {
    'monday-friday': string;
    saturday: string;
    sunday: string;
  };
}

export default function ContactEditor() {
  const [data, setData] = useState<ContactData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      const response = await fetch('/api/admin/auth');
      const data = await response.json();
      if (!data.authenticated || !data.twoFactorVerified) {
        if (data.authenticated && !data.twoFactorVerified) {
          router.push('/admin/2fa');
        } else {
          router.push('/admin');
        }
        return;
      }
      const authData = await response.json();
      if (!authData.authenticated) {
        router.push('/admin');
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
        setData(content.contact);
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
        body: JSON.stringify({ contact: data }),
      });

      if (response.ok) {
        alert('Contact information updated successfully!');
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
          <h1 className="text-2xl font-bold">Edit Contact Information</h1>
        </div>
      </header>

      {/* Form */}
      <main className="px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="glass-card p-8 rounded-2xl space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Section Title
              </label>
              <input
                type="text"
                value={data.title}
                onChange={(e) => setData({ ...data, title: e.target.value })}
                className="w-full bg-[#0B0B0D] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Description
              </label>
              <textarea
                value={data.description}
                onChange={(e) => setData({ ...data, description: e.target.value })}
                rows={3}
                className="w-full bg-[#0B0B0D] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Location
                </label>
                <input
                  type="text"
                  value={data.location}
                  onChange={(e) => setData({ ...data, location: e.target.value })}
                  className="w-full bg-[#0B0B0D] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={data.phone}
                  onChange={(e) => setData({ ...data, phone: e.target.value })}
                  className="w-full bg-[#0B0B0D] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={data.email}
                  onChange={(e) => setData({ ...data, email: e.target.value })}
                  className="w-full bg-[#0B0B0D] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  WhatsApp Number
                </label>
                <input
                  type="tel"
                  value={data.whatsapp}
                  onChange={(e) => setData({ ...data, whatsapp: e.target.value })}
                  className="w-full bg-[#0B0B0D] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-4">
                Business Hours
              </label>
              <div className="space-y-3">
                <div className="flex items-center gap-4">
                  <label className="w-32 text-sm text-gray-400">Mon - Fri:</label>
                  <input
                    type="text"
                    value={data.businessHours['monday-friday']}
                    onChange={(e) => setData({
                      ...data,
                      businessHours: { ...data.businessHours, 'monday-friday': e.target.value }
                    })}
                    className="flex-1 bg-[#0B0B0D] border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all"
                  />
                </div>
                <div className="flex items-center gap-4">
                  <label className="w-32 text-sm text-gray-400">Saturday:</label>
                  <input
                    type="text"
                    value={data.businessHours.saturday}
                    onChange={(e) => setData({
                      ...data,
                      businessHours: { ...data.businessHours, saturday: e.target.value }
                    })}
                    className="flex-1 bg-[#0B0B0D] border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all"
                  />
                </div>
                <div className="flex items-center gap-4">
                  <label className="w-32 text-sm text-gray-400">Sunday:</label>
                  <input
                    type="text"
                    value={data.businessHours.sunday}
                    onChange={(e) => setData({
                      ...data,
                      businessHours: { ...data.businessHours, sunday: e.target.value }
                    })}
                    className="flex-1 bg-[#0B0B0D] border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all"
                  />
                </div>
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