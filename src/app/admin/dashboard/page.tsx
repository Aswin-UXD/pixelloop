'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Settings, FileText, Users, Image, MessageSquare, BarChart3, LogOut } from 'lucide-react';

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState({ pageViews: 0, inquiries: 0, projects: 0, rating: 0 });

  useEffect(() => {
    // Check if authenticated and 2FA verified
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
    };
    checkAuth();

    // Fetch stats
    const fetchStats = async () => {
      try {
        const response = await fetch('/api/content');
        if (response.ok) {
          const content = await response.json();
          setStats(content.stats);
        }
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };
    fetchStats();
  }, [router]);

  const handleLogout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' });
    router.push('/admin');
  };

  const menuItems = [
    {
      title: 'Hero Section',
      description: 'Edit main headline and hero content',
      icon: <FileText size={24} />,
      href: '/admin/hero',
      color: 'text-blue-400'
    },
    {
      title: 'Services',
      description: 'Manage service offerings',
      icon: <Settings size={24} />,
      href: '/admin/services',
      color: 'text-green-400'
    },
    {
      title: 'Portfolio',
      description: 'Update project showcase',
      icon: <Image size={24} />,
      href: '/admin/portfolio',
      color: 'text-purple-400'
    },
    {
      title: 'Testimonials',
      description: 'Manage client reviews',
      icon: <MessageSquare size={24} />,
      href: '/admin/testimonials',
      color: 'text-yellow-400'
    },
    {
      title: 'Contact Info',
      description: 'Update contact details',
      icon: <Users size={24} />,
      href: '/admin/contact',
      color: 'text-red-400'
    },
    {
      title: 'Analytics',
      description: 'View site statistics',
      icon: <BarChart3 size={24} />,
      href: '/admin/analytics',
      color: 'text-cyan-400'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-white">
      {/* Header */}
      <header className="border-b border-white/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Pixelloop Admin</h1>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Dashboard</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuItems.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className="glass-card p-6 rounded-2xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className={`w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-4 ${item.color} group-hover:scale-110 transition-transform`}>
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </Link>
            ))}
          </div>

          {/* Quick Stats */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="glass-card p-6 rounded-2xl text-center">
              <div className="text-3xl font-bold text-[var(--color-brand-primary)] mb-2">{stats.pageViews.toLocaleString()}</div>
              <div className="text-gray-400">Page Views</div>
            </div>
            <div className="glass-card p-6 rounded-2xl text-center">
              <div className="text-3xl font-bold text-[var(--color-brand-highlight)] mb-2">{stats.inquiries}</div>
              <div className="text-gray-400">Inquiries</div>
            </div>
            <div className="glass-card p-6 rounded-2xl text-center">
              <div className="text-3xl font-bold text-green-400 mb-2">{stats.projects}</div>
              <div className="text-gray-400">Projects</div>
            </div>
            <div className="glass-card p-6 rounded-2xl text-center">
              <div className="text-3xl font-bold text-yellow-400 mb-2">{stats.rating}</div>
              <div className="text-gray-400">Rating</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}