import { Shield, Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const Footer = () => (
  <footer className="hero-gradient py-16 border-t border-white/10 relative overflow-hidden">
    <div className="absolute inset-0 grid-bg opacity-50" />
    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

    <div className="container relative">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
        {/* Brand */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl text-white">
              Earth Global <span className="text-primary">Safety</span>
            </span>
          </div>
          <p className="text-sm text-white/50 max-w-xs leading-relaxed">
            Trusted security solutions for homes, businesses and industries. Authorized dealer for CP Plus, Honeywell, Hikvision & more.
          </p>
          <div className="flex gap-3">
            {["CP Plus", "Honeywell", "Hikvision"].map((b) => (
              <span key={b} className="text-xs text-white/40 bg-white/5 border border-white/10 rounded-full px-2.5 py-1">{b}</span>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h4 className="text-sm font-semibold uppercase tracking-[0.15em] text-white/60">Quick Links</h4>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: "Home", href: "#home" },
              { label: "Products", href: "#products" },
              { label: "Brands", href: "#brands" },
              { label: "Solutions", href: "#solutions" },
              { label: "About", href: "#about" },
              { label: "Contact", href: "#contact" },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="flex items-center gap-1.5 text-sm text-white/50 hover:text-primary transition-colors duration-300 group"
              >
                <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                {label}
              </a>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="space-y-4">
          <h4 className="text-sm font-semibold uppercase tracking-[0.15em] text-white/60">Contact</h4>
          <div className="space-y-3">
            {[
              { icon: Phone, text: "+91 98765 43210" },
              { icon: Mail, text: "earthglobalsaftey@gmail.com" },
              { icon: MapPin, text: "Your City, India" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2.5 text-sm text-white/50 group cursor-pointer hover:text-white/80 transition-colors duration-300">
                <Icon className="w-4 h-4 text-primary shrink-0" />
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-white/30">
          © 2026 Earth Global Safety. All rights reserved.
        </p>
        <p className="text-xs text-white/20">
          Authorized dealer · CP Plus · Honeywell · Hikvision · Dahua
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;

