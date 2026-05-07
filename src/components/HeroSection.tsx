import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Wifi, Eye, Play, ChevronDown } from "lucide-react";
import cameraBullet from "@/assets/camera-bullet-1.jpg";
import { motion } from "framer-motion";

const stats = [
  { value: "500+", label: "Products" },
  { value: "10K+", label: "Installations" },
  { value: "4.9★", label: "Rating" },
  { value: "24/7", label: "Support" },
];

const HeroSection = () => {
  return (
    <section id="home" className="hero-gradient relative overflow-hidden min-h-screen flex flex-col justify-center hero-scan">
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-100" />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-accent/8 blur-[100px] animate-pulse" style={{ animationDelay: "1s" }} />

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-primary/60 particle"
          style={{
            left: `${15 + i * 14}%`,
            top: `${20 + (i % 3) * 25}%`,
            animationDelay: `${i * 0.8}s`,
            animationDuration: `${4 + i}s`,
          }}
        />
      ))}

      <div className="container relative z-10 py-28 md:py-36 grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="space-y-7">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            Authorized Dealer · India's No.1 CCTV Brand · CP Plus · Honeywell
          </motion.div>

          <div className="space-y-3">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] text-white"
            >
              Advanced
            </motion.h1>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] text-gradient"
            >
              CCTV & Security
            </motion.h1>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] text-white"
            >
              Solutions
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg text-white/60 max-w-lg leading-relaxed"
          >
            Protect what matters most with our premium surveillance systems. Professional installation, lifetime support, and competitive pricing.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-4"
          >
            <a href="#products">
              <Button size="lg" className="gap-2 shadow-xl shadow-primary/30 hover:shadow-primary/50 transition-all duration-300 hover:scale-105 text-base px-7">
                Browse Products <ArrowRight className="w-5 h-5" />
              </Button>
            </a>
            <a href="#contact">
              <Button
                size="lg"
                variant="outline"
                className="gap-2 bg-transparent border-white/30 text-white hover:bg-white/15 hover:border-white/50 transition-all duration-300 hover:scale-105 text-base px-7"
              >
                <Play className="w-4 h-4 fill-white" /> Free Consultation
              </Button>
            </a>
          </motion.div>

          {/* Feature badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap gap-3 pt-2"
          >
            {[
              { icon: Eye, label: "HD Quality" },
              { icon: Wifi, label: "WiFi Enabled" },
              { icon: Shield, label: "24/7 Security" },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-3 py-1.5 text-sm text-white/70 backdrop-blur-sm"
              >
                <Icon className="w-3.5 h-3.5 text-primary" /> {label}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative flex justify-center"
        >
          {/* Outer pulse rings */}
          <div className="absolute inset-0 flex items-center justify-center">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="absolute rounded-full border border-primary/20 animate-ping"
                style={{
                  width: `${160 + i * 80}px`,
                  height: `${160 + i * 80}px`,
                  animationDuration: `${2 + i}s`,
                  animationDelay: `${i * 0.4}s`,
                }}
              />
            ))}
          </div>

          {/* Camera image container */}
          <div className="relative animate-float">
            <div className="absolute -inset-6 rounded-3xl bg-primary/15 blur-3xl" />
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/50">
              <img
                src={cameraBullet}
                alt="Security Camera by Earth Global Safety"
                className="w-full max-w-sm object-cover hover:scale-105 transition-transform duration-700"
              />
              {/* Scan overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-primary/20" />
              {/* Corner brackets */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-primary rounded-tl-md" />
              <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-primary rounded-tr-md" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-primary rounded-bl-md" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-primary rounded-br-md" />
              {/* Live indicator */}
              <div className="absolute top-5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm border border-white/10 rounded-full px-3 py-1 text-xs text-white font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" /> LIVE
              </div>
            </div>
          </div>

          {/* Floating info card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="absolute -bottom-4 -left-4 md:-left-8 glass-card rounded-xl px-4 py-3 text-white shadow-xl"
          >
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <Shield className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="text-xs text-white/50">System Status</p>
                <p className="text-sm font-semibold text-emerald-400">All Systems Active</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Stats bar */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.8 }}
        className="relative z-10 container pb-12"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border border-white/10 rounded-2xl bg-white/5 backdrop-blur-sm p-5">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 + i * 0.1 }}
              className="text-center"
            >
              <div className="text-2xl font-bold text-gradient font-display">{stat.value}</div>
              <div className="text-xs text-white/50 mt-0.5">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#solutions"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/30 hover:text-white/60 transition-colors duration-300"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </motion.a>
    </section>
  );
};

export default HeroSection;

