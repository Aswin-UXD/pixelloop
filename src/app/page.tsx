import Link from "next/link";
import { ArrowRight, MessageCircle, Phone, Monitor, Megaphone, PenTool, Zap, Target, CheckCircle2, MapPin, Mail, TrendingUp, Users, BarChart3, Smartphone, Globe, Heart, Star, Play, Share2, Eye, MousePointer } from "lucide-react";
import { ParallaxSection, DigitalMarketingAnimations } from "@/components/ParallaxComponents";
import { ThreeScene } from "@/components/ThreeScene";

interface Service {
  id: string;
  title: string;
  icon: string;
  features: string[];
}

interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  category: string;
  year: number;
  link: string;
  image?: string;
}

interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
}

interface Content {
  hero: any;
  services: Service[];
  portfolio: PortfolioItem[];
  testimonials: Testimonial[];
  contact: any;
  stats: any;
}

// Fetch data from API
async function getContent(): Promise<Content> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/content`, {
      cache: 'no-store' // Always fetch fresh data
    });
    if (!res.ok) throw new Error('Failed to fetch content');
    return res.json();
  } catch (error) {
    console.error('Error fetching content:', error);
    // Return default content if API fails
    return {
      hero: {
        badge: "Kanyakumari's Premium Digital Agency",
        headline: "Build a Digital Presence That Converts",
        subheadline: "We help local businesses grow with high-end branding, strategic social media, and high-performance websites.",
        ctaPrimary: "Get Free Consultation",
        ctaSecondary: "WhatsApp Now",
        whatsappUrl: "https://wa.me/910000000000"
      },
      services: [
        {
          id: "branding",
          title: "Digital Branding",
          icon: "PenTool",
          features: ["Logo design", "Posters & Banners", "Brand identity"]
        },
        {
          id: "social",
          title: "Social Media",
          icon: "Megaphone",
          features: ["Content creation", "Reels strategy", "Growth optimization"]
        },
        {
          id: "web",
          title: "Web Design",
          icon: "Monitor",
          features: ["Business websites", "Landing pages", "Portfolio sites"]
        }
      ],
      portfolio: [
        {
          id: "agency-redesign",
          title: "Agency Redesign",
          category: "Websites",
          description: "Modern layout with high conversion rates.",
          year: 2024,
          link: "#",
          image: ""
        },
        {
          id: "cafe-identity",
          title: "Cafe Identity",
          category: "Branding",
          description: "Logo and menu design for local cafe.",
          year: 2024,
          link: "#",
          image: ""
        },
        {
          id: "event-campaign",
          title: "Event Campaign",
          category: "Posters",
          description: "Social media posters for a music event.",
          year: 2024,
          link: "#",
          image: ""
        }
      ],
      testimonials: [
        {
          id: "rahul-m",
          name: "Rahul M.",
          role: "Local Business Owner",
          text: "Pixelloop transformed our online presence. Our new website is clean, modern, and we've seen a 40% increase in leads within a month.",
          rating: 5
        },
        {
          id: "sneha-p",
          name: "Sneha P.",
          role: "Cafe Manager",
          text: "Their social media strategies and graphic design work are top-notch. They perfectly captured the vibe of our cafe.",
          rating: 5
        },
        {
          id: "arun-k",
          name: "Arun K.",
          role: "Startup Founder",
          text: "Fast delivery without compromising on quality. The futuristic touch they bring to their UI designs is phenomenal.",
          rating: 5
        }
      ],
      contact: {
        title: "Let's start your project.",
        description: "Fill out the form and our team will get back to you within 24 hours. We're excited to hear about your business goals.",
        location: "Peyankuzhi, Vettuvilai, Kanyakumari District, Tamil Nadu",
        phone: "+91 00000 00000",
        email: "hello@pixelloop.agency",
        whatsapp: "+91 00000 00000",
        businessHours: {
          "monday-friday": "9:00 AM - 6:00 PM",
          "saturday": "10:00 AM - 4:00 PM",
          "sunday": "Closed"
        }
      },
      stats: {
        pageViews: 0,
        inquiries: 0,
        projects: 0,
        rating: 0
      }
    };
  }
}

export default async function Home() {
  const content = await getContent();
  return (
    <main className="flex min-h-screen flex-col items-center">

      {/* 🔹 HERO SECTION */}
      <section id="home" className="w-full min-h-screen flex items-center justify-center pt-24 pb-12 px-6 lg:px-8 relative overflow-hidden">
        {/* Parallax Background Layers */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          {/* Background Layer - Slow parallax */}
          <ParallaxSection speed={0.2}>
            <div className="absolute top-[10%] left-[-20%] w-[600px] h-[600px] bg-[var(--color-brand-primary)] rounded-full mix-blend-screen filter blur-[200px] opacity-15"></div>
            <div className="absolute top-[30%] right-[-15%] w-[500px] h-[500px] bg-[var(--color-brand-highlight)] rounded-full mix-blend-screen filter blur-[180px] opacity-20"></div>
          </ParallaxSection>

          {/* Mid Layer - Medium parallax */}
          <ParallaxSection speed={0.4}>
            <div className="absolute top-[50%] left-[10%] w-[300px] h-[300px] bg-purple-500/10 rounded-full mix-blend-screen filter blur-[100px] opacity-30"></div>
            <div className="absolute bottom-[20%] right-[20%] w-[400px] h-[400px] bg-cyan-500/10 rounded-full mix-blend-screen filter blur-[120px] opacity-25"></div>
          </ParallaxSection>

          {/* Foreground Layer - Fast parallax */}
          <ParallaxSection speed={0.6}>
            <div className="absolute top-[70%] left-[30%] w-[200px] h-[200px] bg-pink-500/15 rounded-full mix-blend-screen filter blur-[80px] opacity-40"></div>
          </ParallaxSection>

          {/* Subtle Grid */}
          <div className="absolute inset-x-0 inset-y-0 bg-[url('https://res.cloudinary.com/dxfq3iotg/image/upload/v1709633842/grid-dark_wzvjxv.png')] bg-[length:100px_100px] opacity-[0.03]"></div>
        </div>

        {/* Digital Marketing Animations */}
        <DigitalMarketingAnimations />

        <div className="max-w-[1200px] w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center relative z-10">
          <ParallaxSection speed={0.1}>
            <div className="space-y-8 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-[var(--color-brand-highlight)]/30 text-[var(--color-brand-highlight)] text-xs font-semibold tracking-wider uppercase mb-2 animate-fade-in">
                <span className="w-2 h-2 rounded-full bg-[var(--color-brand-highlight)] animate-pulse"></span>
                {content.hero.badge}
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight text-white drop-shadow-lg animate-slide-up">
                {content.hero.headline.split(' ').slice(0, -1).join(' ')} <br className="hidden md:block" />
                {content.hero.headline.split(' ').slice(-1)} <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-brand-primary)] to-[var(--color-brand-highlight)] text-glow animate-glow-pulse">Converts</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-xl animate-slide-up" style={{ animationDelay: '0.2s' }}>
                {content.hero.subheadline}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4 animate-slide-up" style={{ animationDelay: '0.4s' }}>
                <Link href="#contact" className="px-8 py-4 bg-[var(--color-brand-primary)] hover:bg-[var(--color-brand-glow)] text-white font-medium rounded-full box-glow-strong transition-all hover:scale-105 flex items-center justify-center gap-2 group animate-bounce-gentle">
                  {content.hero.ctaPrimary}
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
                </Link>
                <a href={content.hero.whatsappUrl} target="_blank" rel="noopener noreferrer" className="px-8 py-4 glass hover:bg-white/5 text-white font-medium rounded-full transition-all flex items-center justify-center gap-2 border border-white/10 hover:border-white/20 animate-bounce-gentle" style={{ animationDelay: '0.1s' }}>
                  <MessageCircle size={18} className="text-[#25D366]" />
                  {content.hero.ctaSecondary}
                </a>
              </div>
            </div>
          </ParallaxSection>

          <ParallaxSection speed={-0.1}>
            <div className="relative flex justify-center lg:justify-end items-center">
              {/* Abstract Futuristic Box */}
              <div className="w-full max-w-[500px] aspect-square relative glass-card rounded-2xl flex items-center justify-center p-8 overflow-hidden group animate-float">

                <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-brand-primary)]/20 to-transparent opacity-50"></div>

                {/* Central Glowing Orb/Shape */}
                <div className="relative w-48 h-48 sm:w-64 sm:h-64 rounded-full border border-white/10 flex items-center justify-center group-hover:rotate-180 transition-transform duration-[3s] ease-in-out animate-spin-slow">
                  <div className="absolute w-full h-full rounded-full border-t border-[var(--color-brand-primary)] flex items-center justify-center box-glow opacity-80"></div>
                  <div className="absolute w-[80%] h-[80%] rounded-full border-b border-[var(--color-brand-highlight)] flex items-center justify-center rotate-45 animate-spin-reverse"></div>

                  <div className="w-16 h-16 bg-[var(--color-brand-primary)] rounded-lg rotate-45 box-glow flex items-center justify-center animate-pulse">
                     <div className="w-8 h-8 bg-[#0B0B0D] rounded-sm box-glow animate-ping"></div>
                  </div>
                </div>

                {/* Floating UI Elements */}
                <div className="absolute top-8 right-8 glass px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 text-white animate-bounce shadow-lg animate-fade-in" style={{ animationDelay: '1s' }}>
                  <Zap size={14} className="text-yellow-400" /> {content.stats.pageViews.toLocaleString()} Views
                </div>
                <div className="absolute bottom-16 left-8 glass px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 text-white shadow-lg animate-pulse animate-fade-in" style={{ animationDelay: '1.5s' }}>
                  <Target size={14} className="text-[var(--color-brand-highlight)]" /> {content.stats.projects} Projects
                </div>

                {/* Digital Marketing Icons Around the Orb */}
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-blue-500/30 animate-orbit">
                  <Smartphone size={16} className="text-blue-400" />
                </div>
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-green-500/30 animate-orbit" style={{ animationDelay: '2s' }}>
                  <BarChart3 size={16} className="text-green-400" />
                </div>
                <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-purple-500/30 animate-orbit" style={{ animationDelay: '4s' }}>
                  <Globe size={16} className="text-purple-400" />
                </div>
                <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-pink-500/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-pink-500/30 animate-orbit" style={{ animationDelay: '6s' }}>
                  <Users size={16} className="text-pink-400" />
                </div>
              </div>
            </div>
          </ParallaxSection>
        </div>
      </section>

      {/* 🔹 3D INTERACTIVE SHOWCASE */}
      <section className="w-full py-24 px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--color-brand-primary)]/5 to-transparent pointer-events-none"></div>
        
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-brand-primary)] to-[var(--color-brand-highlight)]">3D Creative Tech</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Experience cutting-edge 3D animations and interactive visuals that bring your digital presence to life. Built with Three.js for stunning performance.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="glass rounded-xl p-6 border border-white/10 hover:border-white/20 transition-colors group">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[var(--color-brand-primary)]/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--color-brand-primary)]/30 transition-colors">
                    <Zap size={24} className="text-[var(--color-brand-primary)]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">3D Visualization</h3>
                    <p className="text-gray-400">Transform your brand story with interactive 3D animations that engage and convert visitors.</p>
                  </div>
                </div>
              </div>

              <div className="glass rounded-xl p-6 border border-white/10 hover:border-white/20 transition-colors group">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[var(--color-brand-highlight)]/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--color-brand-highlight)]/30 transition-colors">
                    <Monitor size={24} className="text-[var(--color-brand-highlight)]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">WebGL Performance</h3>
                    <p className="text-gray-400">Optimized 3D scenes that run smoothly on all devices without compromising user experience.</p>
                  </div>
                </div>
              </div>

              <div className="glass rounded-xl p-6 border border-white/10 hover:border-white/20 transition-colors group">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-green-500/30 transition-colors">
                    <Target size={24} className="text-green-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Interactive Elements</h3>
                    <p className="text-gray-400">Engage users with responsive 3D models that react to interactions and user behavior.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <ThreeScene />
            </div>
          </div>
        </div>
      </section>

      {/* 🔹 TRUST SECTION */}
      <section className="w-full py-10 border-y border-white/5 bg-white/[0.01]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { tag: "Serving Peyankuzhi & nearby areas", icon: <MapPin size={24} className="text-[var(--color-brand-primary)]" /> },
            { tag: "Fast delivery", icon: <Zap size={24} className="text-yellow-400" /> },
            { tag: "Affordable pricing", icon: <CheckCircle2 size={24} className="text-green-400" /> },
            { tag: "Modern designs", icon: <Monitor size={24} className="text-[var(--color-brand-highlight)]" /> }
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center justify-center text-center gap-3 glass p-6 rounded-2xl hover:bg-white/5 transition-colors">
              <div className="p-3 bg-white/5 rounded-full">{item.icon}</div>
              <p className="text-sm font-medium text-gray-300">{item.tag}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 🔹 SERVICES SECTION */}
      <section id="services" className="w-full py-24 px-6 lg:px-8 relative">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center md:text-left mb-16">
            <h2 className="text-[var(--color-brand-highlight)] font-semibold tracking-wider uppercase mb-2 text-sm">Our Services</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-4">Elevate Your Brand.</h3>
            <p className="text-gray-400 max-w-2xl text-lg">We offer comprehensive digital solutions tailored to make your local business stand out and thrive online.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.services.slice(0, 3).map((service: Service, index: number) => (
              <div key={service.id} className="glass-card p-10 rounded-3xl group hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden">
                <div className="w-14 h-14 bg-[var(--color-brand-primary)]/20 rounded-2xl flex items-center justify-center mb-6 text-[var(--color-brand-primary)] group-hover:bg-[var(--color-brand-primary)] group-hover:text-white transition-colors duration-300">
                  <PenTool size={28} />
                </div>
                <h4 className="text-2xl font-bold text-white mb-4">{service.title}</h4>
                <ul className="space-y-3 text-gray-400 mb-8 border-t border-white/10 pt-6">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2"><ArrowRight size={14} className="text-[var(--color-brand-primary)]"/>{feature}</li>
                  ))}
                </ul>
                <Link href="#contact" className="text-white font-medium flex items-center gap-2 group-hover:text-[var(--color-brand-highlight)] transition-colors">
                  Learn More <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🔹 PORTFOLIO SECTION */}
      <section id="portfolio" className="w-full py-24 px-6 lg:px-8 bg-black/40">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-[var(--color-brand-highlight)] font-semibold tracking-wider uppercase mb-2 text-sm">Selected Work</h2>
              <h3 className="text-4xl md:text-5xl font-bold text-white">Our Portfolio.</h3>
            </div>
            <Link href="#portfolio" className="px-6 py-2 glass hover:bg-white/10 rounded-full text-white text-sm font-medium transition-colors border border-white/20">
              View All Projects
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.portfolio.map((project, i) => (
              <div key={project.id} className="group relative rounded-2xl overflow-hidden aspect-[4/5] bg-neutral-900 cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-transparent to-transparent z-10 opacity-80"></div>
                {/* Placeholder image */}
                <div className="w-full h-full bg-[var(--color-brand-primary)]/10 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                  <div className="w-32 h-32 rounded-full blur-3xl bg-[var(--color-brand-primary)] opacity-50"></div>
                </div>
                <div className="absolute bottom-0 left-0 p-8 z-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs text-white mb-3 inline-block">{project.category}</span>
                  <h4 className="text-2xl font-bold text-white mb-2 text-glow">{project.title}</h4>
                  <p className="text-sm text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🔹 WHY CHOOSE US */}
      <section id="about" className="w-full py-24 px-6 lg:px-8">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-[var(--color-brand-highlight)] font-semibold tracking-wider uppercase mb-2 text-sm">Why Pixelloop</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">Designed to help you <span className="text-[var(--color-brand-primary)] text-glow">Win.</span></h3>
            <p className="text-gray-400 text-lg mb-10">
              We go beyond pretty designs. Every pixel we place is calculated to build trust, engage your audience, and drive real business results in your local market.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { title: "Fast Execution", icon: <Zap size={20} className="text-yellow-400" /> },
                { title: "Clean Modern Design", icon: <Monitor size={20} className="text-[var(--color-brand-highlight)]" /> },
                { title: "Local Market Focus", icon: <MapPin size={20} className="text-red-400" /> },
                { title: "Result-Focused", icon: <Target size={20} className="text-[var(--color-brand-primary)]" /> },
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-4 glass p-4 rounded-xl">
                  <div className="p-3 bg-white/5 rounded-lg">{feature.icon}</div>
                  <h4 className="font-semibold text-white">{feature.title}</h4>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative h-[500px] glass-card rounded-3xl overflow-hidden flex items-center justify-center p-8">
             <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-brand-primary)]/20 to-[var(--color-brand-highlight)]/10"></div>
             
             {/* Abstract Wireframe Visual */}
             <div className="grid grid-cols-2 gap-4 w-full h-full relative z-10 opacity-70">
                <div className="glass rounded-xl h-full col-span-1 animate-pulse" style={{ animationDelay: '0ms' }}></div>
                <div className="flex flex-col gap-4 col-span-1">
                   <div className="glass rounded-xl h-2/5 animate-pulse" style={{ animationDelay: '500ms' }}></div>
                   <div className="glass rounded-xl h-3/5 bg-[var(--color-brand-primary)]/20 animate-pulse border-[var(--color-brand-primary)]/50" style={{ animationDelay: '1000ms' }}></div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* 🔹 TESTIMONIALS SECTION */}
      <section className="w-full py-24 px-6 lg:px-8 bg-black/40 relative">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-[var(--color-brand-highlight)] font-semibold tracking-wider uppercase mb-2 text-sm">Testimonials</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white">Client Success Stories.</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.testimonials.map((t, i) => (
              <div key={t.id} className="glass-card p-8 rounded-2xl border-t border-white/10 hover:-translate-y-2 transition-transform">
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: t.rating }, (_, star) => (
                     <Zap key={star} size={16} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 mb-8 leading-relaxed italic">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center font-bold text-white text-lg">{t.name[0]}</div>
                  <div>
                    <h5 className="font-bold text-white">{t.name}</h5>
                    <p className="text-xs text-gray-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🔹 CTA SECTION */}
      <section className="w-full py-24 px-6 lg:px-8 relative overflow-hidden">
        {/* Glow Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--color-brand-primary)]/20 pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-[var(--color-brand-highlight)]/20 blur-[150px] pointer-events-none"></div>

        <div className="max-w-[800px] mx-auto text-center relative z-10 glass-card p-12 md:p-20 rounded-3xl border border-white/10 shadow-2xl">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Ready to Grow Your Business?</h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Let&apos;s build a digital presence that stands out. Contact us today for a free consultation.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href={`tel:${content.contact.phone}`} className="px-8 py-4 bg-white text-[#0B0B0D] hover:bg-gray-200 font-bold rounded-full transition-all hover:scale-105 flex items-center justify-center gap-2">
              <Phone size={20} />
              Call Now
            </a>
            <a href={content.hero.whatsappUrl} target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-[#25D366] hover:bg-[#20b957] text-white font-bold rounded-full transition-all hover:scale-105 flex items-center justify-center gap-2 box-glow">
              <MessageCircle size={20} />
              WhatsApp Now
            </a>
            <Link href="#contact" className="px-8 py-4 glass hover:bg-white/10 text-white font-medium rounded-full transition-all flex items-center justify-center gap-2 border border-white/20">
              <Mail size={20} />
              Send Inquiry
            </Link>
          </div>
        </div>
      </section>

      {/* 🔹 CONTACT SECTION */}
      <section id="contact" className="w-full py-24 px-6 lg:px-8 border-t border-white/5">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-[var(--color-brand-highlight)] font-semibold tracking-wider uppercase mb-2 text-sm">Get In Touch</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">{content.contact.title}</h3>
            <p className="text-gray-400 mb-10 text-lg">
              {content.contact.description}
            </p>

            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                  <input type="text" className="w-full bg-[#0B0B0D] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Phone</label>
                  <input type="tel" className="w-full bg-[#0B0B0D] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all" placeholder="+91 00000 00000" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                <textarea rows={4} className="w-full bg-[#0B0B0D] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all" placeholder="Tell us about your project..."></textarea>
              </div>
              <button type="button" className="w-full py-4 bg-[var(--color-brand-primary)] hover:bg-[var(--color-brand-glow)] text-white font-bold rounded-xl transition-all box-glow hover:-translate-y-1">
                Send Message
              </button>
            </form>
          </div>

          <div className="flex flex-col gap-8">
            <div className="glass-card p-8 rounded-3xl flex flex-col gap-6">
              <h4 className="text-xl font-bold text-white">Contact Information</h4>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[var(--color-brand-primary)]/20 text-[var(--color-brand-primary)] flex items-center justify-center shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h5 className="font-semibold text-white">Location</h5>
                  <p className="text-gray-400 text-sm mt-1">{content.contact.location}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#25D366]/20 text-[#25D366] flex items-center justify-center shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h5 className="font-semibold text-white">Phone / WhatsApp</h5>
                  <p className="text-gray-400 text-sm mt-1">{content.contact.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[var(--color-brand-highlight)]/20 text-[var(--color-brand-highlight)] flex items-center justify-center shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <h5 className="font-semibold text-white">Email</h5>
                  <p className="text-gray-400 text-sm mt-1">{content.contact.email}</p>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="glass-card p-8 rounded-3xl">
              <h4 className="text-xl font-bold text-white mb-4">Business Hours</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex justify-between border-b border-white/10 pb-2"><span>Monday - Friday</span> <span>{content.contact.businessHours['monday-friday']}</span></li>
                <li className="flex justify-between border-b border-white/10 pb-2"><span>Saturday</span> <span>{content.contact.businessHours.saturday}</span></li>
                <li className="flex justify-between text-[var(--color-brand-primary)]"><span>Sunday</span> <span>{content.contact.businessHours.sunday}</span></li>
              </ul>
            </div>
            
            <div className="w-full h-48 rounded-3xl overflow-hidden glass-card relative flex items-center justify-center cursor-pointer group">
              <MapPin size={40} className="text-[#0B0B0D] z-10 group-hover:scale-110 transition-transform" />
              <div className="absolute inset-0 bg-[var(--color-brand-primary)] opacity-50 z-0"></div>
              <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=Peyankuzhi,Tamil+Nadu&zoom=13&size=600x300&maptype=roadmap&style=feature:all|element:labels.text.fill|color:0xffffff&style=feature:all|element:labels.text.stroke|color:0x000000&style=feature:all|element:labels.icon|visibility:off&style=feature:landscape|element:geometry|color:0x111111&style=feature:poi|element:geometry|color:0x222222&style=feature:road|element:geometry.fill|color:0x333333&style=feature:road|element:geometry.stroke|color:0x444444&style=feature:transit|element:geometry|color:0x222222&style=feature:water|element:geometry|color:0x000000')] bg-cover bg-center mix-blend-screen opacity-50 z-0"></div>
              <span className="absolute bottom-4 right-4 bg-black/80 px-3 py-1 rounded text-xs text-white z-10">View on Google Maps</span>
            </div>
          </div>
        </div>
      </section>

      {/* 🔹 FLOATING ACTIONS (IMPORTANT) */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
        {/* Mobile Call Button (visible only on md and below) */}
        <a href={`tel:${content.contact.phone}`} className="md:hidden w-14 h-14 bg-white text-[#0B0B0D] rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform animate-bounce" style={{ animationDuration: '3s' }}>
          <Phone size={24} className="fill-current" />
        </a>
        
        {/* WhatsApp Float */}
        <a href={content.hero.whatsappUrl} target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform relative group">
          <div className="absolute inset-0 bg-[#25D366] rounded-full animate-ping opacity-70"></div>
          <MessageCircle size={28} className="relative z-10 fill-current" />
          
          {/* Tooltip */}
          <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-[#0B0B0D] px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
            Chat with us!
          </div>
        </a>
      </div>
    </main>
  );
}
