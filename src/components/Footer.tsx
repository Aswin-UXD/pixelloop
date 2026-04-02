import Link from "next/link";
import { Instagram, Twitter, Linkedin, Facebook, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0B0B0D] border-t border-white/10 pt-20 pb-10 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[200px] bg-[var(--color-brand-primary)]/10 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12 text-gray-400 relative z-10">
        <div className="flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-2 group cursor-pointer mb-2">
            <div className="w-8 h-8 rounded-lg bg-[var(--color-brand-primary)] flex items-center justify-center box-glow transition-transform group-hover:scale-110">
              <div className="w-4 h-4 bg-white rounded-sm rotate-45" />
            </div>
            <span
              className="text-2xl font-bold tracking-wider text-white"
              style={{ fontFamily: "var(--font-space)" }}
            >
              Pixelloop
            </span>
          </Link>
          <p className="text-sm font-medium text-[var(--color-brand-highlight)]">
            Looping the Future.
          </p>
          <p className="text-sm leading-relaxed text-gray-500 mt-2">
            We help local businesses build digital presences that convert. Modern designs, fast delivery, scalable future.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm" style={{ fontFamily: "var(--font-space)" }}>Quick Links</h4>
          <ul className="flex flex-col gap-3 text-sm">
            <li><Link href="#home" className="hover:text-glow hover:text-white transition-all">Home</Link></li>
            <li><Link href="#services" className="hover:text-glow hover:text-white transition-all">Services</Link></li>
            <li><Link href="#portfolio" className="hover:text-glow hover:text-white transition-all">Portfolio</Link></li>
            <li><Link href="#about" className="hover:text-glow hover:text-white transition-all">About Us</Link></li>
            <li><Link href="#contact" className="hover:text-glow hover:text-white transition-all">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm" style={{ fontFamily: "var(--font-space)" }}>Contact Info</h4>
          <ul className="flex flex-col gap-4 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="text-[var(--color-brand-primary)] shrink-0" size={18} />
              <span>Serving Peyankuzhi, Vettuvilai & surrounding areas</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="text-[var(--color-brand-primary)] shrink-0" size={18} />
              <a href="tel:+910000000000" className="hover:text-white transition-colors">+91 00000 00000</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="text-[var(--color-brand-primary)] shrink-0" size={18} />
              <a href="mailto:hello@pixelloop.agency" className="hover:text-white transition-colors">hello@pixelloop.agency</a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm" style={{ fontFamily: "var(--font-space)" }}>Follow Us</h4>
          <div className="flex items-center gap-4">
            <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-[var(--color-brand-primary)] hover:text-white transition-all hover:-translate-y-1 box-glow group">
              <Instagram size={18} className="group-hover:scale-110 transition-transform" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-[var(--color-brand-primary)] hover:text-white transition-all hover:-translate-y-1 box-glow group">
              <Facebook size={18} className="group-hover:scale-110 transition-transform" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-[var(--color-brand-primary)] hover:text-white transition-all hover:-translate-y-1 box-glow group">
              <Twitter size={18} className="group-hover:scale-110 transition-transform" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-[var(--color-brand-primary)] hover:text-white transition-all hover:-translate-y-1 box-glow group">
              <Linkedin size={18} className="group-hover:scale-110 transition-transform" />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-16 pt-8 border-t border-white/5 text-center text-xs text-gray-500 flex flex-col md:flex-row justify-between max-w-[1200px] mx-auto px-6 lg:px-8 relative z-10">
        <p>&copy; {new Date().getFullYear()} Pixelloop Digital Agency. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0 justify-center">
          <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
