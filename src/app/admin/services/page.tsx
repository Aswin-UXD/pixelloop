'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Save, Plus, Trash2 } from 'lucide-react';
import Link from 'next/link';

interface Service {
  id: string;
  title: string;
  icon: string;
  features: string[];
}

export default function ServicesEditor() {
  const [data, setData] = useState<Service[]>([]);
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
        setData(content.services);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const response = await fetch('/api/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ services: data }),
      });

      if (response.ok) {
        alert('Services updated successfully!');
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

  const addService = () => {
    const newService: Service = {
      id: `service-${Date.now()}`,
      title: '',
      icon: 'PenTool',
      features: ['']
    };
    setData([...data, newService]);
  };

  const updateService = (index: number, field: keyof Service, value: string | string[]) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };
    setData(updated);
  };

  const updateFeature = (serviceIndex: number, featureIndex: number, value: string) => {
    const updated = [...data];
    updated[serviceIndex].features[featureIndex] = value;
    setData(updated);
  };

  const addFeature = (serviceIndex: number) => {
    const updated = [...data];
    updated[serviceIndex].features.push('');
    setData(updated);
  };

  const removeFeature = (serviceIndex: number, featureIndex: number) => {
    const updated = [...data];
    updated[serviceIndex].features.splice(featureIndex, 1);
    setData(updated);
  };

  const removeService = (index: number) => {
    if (confirm('Are you sure you want to delete this service?')) {
      setData(data.filter((_, i) => i !== index));
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B0B0D] text-white flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-white">
      {/* Header */}
      <header className="border-b border-white/10 px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Link
              href="/admin/dashboard"
              className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
            >
              <ArrowLeft size={16} />
              Back to Dashboard
            </Link>
            <h1 className="text-2xl font-bold">Edit Services</h1>
          </div>
          <button
            onClick={addService}
            className="flex items-center gap-2 px-4 py-2 bg-[var(--color-brand-primary)] hover:bg-[var(--color-brand-glow)] text-white font-medium rounded-lg transition-colors"
          >
            <Plus size={16} />
            Add Service
          </button>
        </div>
      </header>

      {/* Form */}
      <main className="px-6 py-8">
        <div className="max-w-6xl mx-auto space-y-6">
          {data.map((service, index) => (
            <div key={service.id} className="glass-card p-6 rounded-2xl">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-semibold">Service {index + 1}</h3>
                <button
                  onClick={() => removeService(index)}
                  className="p-2 text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-lg transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Title
                  </label>
                  <input
                    type="text"
                    value={service.title}
                    onChange={(e) => updateService(index, 'title', e.target.value)}
                    className="w-full bg-[#0B0B0D] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Icon (Lucide icon name)
                  </label>
                  <input
                    type="text"
                    value={service.icon}
                    onChange={(e) => updateService(index, 'icon', e.target.value)}
                    className="w-full bg-[#0B0B0D] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-medium text-gray-400">
                    Features
                  </label>
                  <button
                    onClick={() => addFeature(index)}
                    className="text-sm px-3 py-1 bg-[var(--color-brand-primary)] hover:bg-[var(--color-brand-glow)] text-white rounded-lg transition-colors"
                  >
                    Add Feature
                  </button>
                </div>
                {service.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={feature}
                      onChange={(e) => updateFeature(index, featureIndex, e.target.value)}
                      className="flex-1 bg-[#0B0B0D] border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all"
                      placeholder="Enter feature..."
                    />
                    <button
                      onClick={() => removeFeature(index, featureIndex)}
                      className="p-2 text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-lg transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}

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
      </main>
    </div>
  );
}