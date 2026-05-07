import { Wifi, Cloud, Smartphone, Clock, Shield, Zap } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  { icon: Wifi, title: "WiFi Cameras", desc: "Wire-free setup with remote access from anywhere in the world", gradient: "from-sky-500 to-blue-600" },
  { icon: Cloud, title: "Cloud Storage", desc: "Secure cloud recording with easy playback & retrieval", gradient: "from-violet-500 to-purple-600" },
  { icon: Smartphone, title: "Mobile App", desc: "Monitor your property live from your phone, 24/7", gradient: "from-primary to-emerald-600" },
  { icon: Clock, title: "24/7 Recording", desc: "Continuous recording with intelligent motion detection alerts", gradient: "from-amber-500 to-orange-600" },
  { icon: Shield, title: "Weatherproof", desc: "IP67 rated cameras built for all outdoor conditions", gradient: "from-rose-500 to-pink-600" },
  { icon: Zap, title: "Easy Install", desc: "Professional installation and on-site support available", gradient: "from-indigo-500 to-blue-600" },
];

const FeaturesSection = () => {
  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,hsl(160_84%_39%/0.06),transparent)]" />
      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 space-y-4"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Why Choose Us</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground section-title">
            Everything You Need
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            State-of-the-art security features packed into every product we offer.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, desc, gradient }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group flex gap-5 items-start p-6 rounded-2xl border border-border bg-card hover:border-primary/30 hover:shadow-[var(--card-shadow-hover)] transition-all duration-400 cursor-default card-shine"
            >
              <div className={`shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground mb-1.5 text-base">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

