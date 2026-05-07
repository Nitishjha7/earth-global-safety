import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const solutions = [
  {
    img: "https://www.cpplusworld.com/prodassets/product/small/0776c0d5-c304-4844-8160-ceb2aa175d4f.jpg",
    title: "Residential",
    desc: "Smart home security with video door phones, indoor domes & WiFi cameras for families.",
    link: "#contact",
    cta: "View Solutions",
    color: "from-blue-500/20 to-blue-600/5",
  },
  {
    img: "https://www.cpplusworld.com/prodassets/product/small/a41e74bf-cf8f-4d65-9a83-4b1c6c808a0b.jpg",
    title: "Commercial",
    desc: "Advanced PTZ & wide-area surveillance for shops, offices, malls & retail outlets.",
    link: "#contact",
    cta: "View Solutions",
    color: "from-primary/20 to-primary/5",
  },
  {
    img: "https://www.cpplusworld.com/prodassets/product/small/c6d39b04-1aca-43c6-b978-45581ee3611c.png",
    title: "Industrial",
    desc: "Heavy-duty 4K vandal-proof cameras for warehouses, factories & industrial complexes.",
    link: "#contact",
    cta: "View Solutions",
    color: "from-orange-500/20 to-orange-600/5",
  },
  {
    img: "https://www.cpplusworld.com/prodassets/product/small/a47806ce-d3be-43e5-8dae-f0fa64df05db.png",
    title: "Custom",
    desc: "Tailored NVR/DVR-based surveillance systems built around your specific requirements.",
    link: "#contact",
    cta: "Get Started",
    color: "from-purple-500/20 to-purple-600/5",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const SolutionsSection = () => {
  return (
    <section className="py-24 bg-secondary/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 space-y-4"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Our Solutions</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground section-title">
            Security For Every Need
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Specialized security solutions designed to protect homes, businesses, and industrial facilities.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {solutions.map(({ img, title, desc, link, cta, color }) => (
            <motion.div
              key={title}
              variants={cardVariants}
              className={`group card-shine bg-card rounded-2xl border border-border p-8 shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] transition-all duration-500 hover:-translate-y-3 flex flex-col relative overflow-hidden`}
            >
              {/* Gradient top */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              <div className="w-full h-44 rounded-xl overflow-hidden mb-5 bg-secondary/60 flex items-center justify-center border border-border/50">
                <img src={img} alt={title} className="h-full w-full object-contain p-3 group-hover:scale-105 transition-transform duration-500 drop-shadow-md" />
              </div>
              <h3 className="font-display font-bold text-xl text-foreground mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground mb-6 flex-1 leading-relaxed">{desc}</p>
              <a href={link}>
                <Button variant="outline" size="sm" className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300">
                  {cta}
                </Button>
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SolutionsSection;

