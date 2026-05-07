import { motion } from "framer-motion";
import {
  ClipboardList,
  Cable,
  Camera,
  Server,
  CheckCircle2,
  GraduationCap,
  Wrench,
  Users,
  Clock,
  ThumbsUp,
  Award,
  ShieldCheck,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Site Survey",
    desc: "Our engineers visit your property to assess coverage requirements, identify blind spots, and plan camera placement for maximum security.",
    color: "from-sky-500 to-blue-600",
  },
  {
    number: "02",
    icon: Cable,
    title: "Cable Planning & Routing",
    desc: "Professional cable routing through walls, ceilings, and conduits. We use high-quality RG6/CAT6 cables for reliable, long-lasting connections.",
    color: "from-primary to-emerald-600",
  },
  {
    number: "03",
    icon: Camera,
    title: "Camera Installation",
    desc: "Precise mounting of cameras at optimal angles. All weatherproof cameras properly sealed. Indoor cameras positioned for 100% area coverage.",
    color: "from-violet-500 to-purple-600",
  },
  {
    number: "04",
    icon: Server,
    title: "DVR / NVR Setup",
    desc: "Complete recorder configuration — HDD installation, recording schedules, motion detection zones, remote access setup via mobile app.",
    color: "from-orange-500 to-amber-600",
  },
  {
    number: "05",
    icon: CheckCircle2,
    title: "Testing & Verification",
    desc: "Full system test: live feed check, night vision testing, motion alert verification, remote access from mobile, recording quality check.",
    color: "from-rose-500 to-pink-600",
  },
  {
    number: "06",
    icon: GraduationCap,
    title: "Handover & Training",
    desc: "We train your staff/family on how to use the system — live view, playback, mobile app, alerts — and provide a full user manual.",
    color: "from-indigo-500 to-blue-600",
  },
];

const whyUs = [
  { icon: Users, stat: "500+", label: "Installations Done" },
  { icon: Clock, stat: "Same Day", label: "Installation Available" },
  { icon: Award, stat: "5 Years", label: "Experience" },
  { icon: ThumbsUp, stat: "100%", label: "Satisfaction Rate" },
];

const engineerSkills = [
  "Certified CP Plus Installation Partner",
  "Honeywell Authorized Service Center",
  "All technicians CCTV trained & certified",
  "Experience in homes, shops, malls & factories",
  "AMC (Annual Maintenance Contract) available",
  "24/7 emergency support helpline",
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const InstallationSection = () => {
  return (
    <section id="installation" className="py-24 bg-secondary/30 relative overflow-hidden">
      {/* Top line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,hsl(160_84%_36%/0.05),transparent)]" />

      <div className="container relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/20 px-4 py-1.5 text-sm font-semibold text-primary">
            <Wrench className="w-4 h-4" /> Professional Installation Team
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground section-title">
            How Our Engineers Install
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            From site survey to final handover — our certified engineers handle everything. You just sit back and enjoy total security.
          </p>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          {whyUs.map(({ icon: Icon, stat, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="bg-card rounded-2xl border border-border p-5 text-center shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] transition-all duration-300 hover:-translate-y-1"
            >
              <div className="mx-auto w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div className="text-2xl font-display font-bold text-gradient">{stat}</div>
              <div className="text-xs text-muted-foreground mt-0.5 font-medium">{label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* 6-Step Process */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
        >
          {steps.map(({ number, icon: Icon, title, desc, color }) => (
            <motion.div
              key={title}
              variants={cardVariants}
              className="group bg-card rounded-2xl border border-border p-7 shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] hover:border-primary/25 transition-all duration-400 relative overflow-hidden card-shine"
            >
              {/* Step number watermark */}
              <div className="absolute -top-2 -right-2 text-8xl font-display font-black text-primary/5 leading-none select-none pointer-events-none">
                {number}
              </div>

              <div className={`w-13 h-13 w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <Icon className="w-6 h-6 text-white" />
              </div>

              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold text-primary/60 font-mono">STEP {number}</span>
              </div>
              <h3 className="font-display font-bold text-lg text-foreground mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom: Why our engineers */}
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left: certifications */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="bg-card rounded-2xl border border-border p-8 shadow-[var(--card-shadow)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-display font-bold text-xl text-foreground">Certified & Trusted</h3>
            </div>
            <div className="space-y-3">
              {engineerSkills.map((skill, i) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <span className="text-sm text-foreground">{skill}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: CTA card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="hero-gradient rounded-2xl p-8 relative overflow-hidden border border-white/10"
          >
            <div className="absolute inset-0 grid-bg opacity-50" />
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center mb-5">
                <Wrench className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display font-bold text-2xl text-white mb-3">
                Book a Free Site Survey
              </h3>
              <p className="text-white/60 text-sm mb-6 leading-relaxed">
                Our engineer will visit your site, assess your security needs, and give you a detailed quote — completely free, no obligations.
              </p>
              <div className="space-y-3">
                <a
                  href="#contact"
                  className="flex items-center justify-center gap-2 w-full bg-primary text-white font-semibold py-3 rounded-xl hover:bg-primary/90 transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-primary/30"
                >
                  Book Free Survey →
                </a>
                <a
                  href="tel:+919876543210"
                  className="flex items-center justify-center gap-2 w-full bg-white/10 border border-white/20 text-white font-semibold py-3 rounded-xl hover:bg-white/15 transition-all duration-300"
                >
                  Call Now: +91 98765 43210
                </a>
              </div>
              <p className="text-white/40 text-xs text-center mt-4">
                Available Mon–Sat · 9 AM – 7 PM
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default InstallationSection;
