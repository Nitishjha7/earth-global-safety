import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const categories = [
  { img: "https://www.cpplusworld.com/prodassets/product/small/19912379-3e7d-4128-b47e-e0dd288b6c4c.jpg", name: "VDP", desc: "Video Door Phones for visitor verification & secure entry", count: "5+ Models" },
  { img: "https://www.cpplusworld.com/prodassets/product/small/33a79934-4de1-4ae5-88f7-1211cfadd9b7.jpg", name: "DVR", desc: "Digital Video Recorders for reliable footage storage", count: "8+ Models" },
  { img: "https://www.cpplusworld.com/prodassets/product/small/db0ada61-f18c-4e7a-bd6d-f842c4523d24.png", name: "CCTV", desc: "Standard CCTV cameras for indoor & outdoor monitoring", count: "12+ Models" },
  { img: "https://www.cpplusworld.com/prodassets/product/small/f4202774-1666-40fb-8398-9599d257f92f.png", name: "CCTV Cameras", desc: "HD & Full HD cameras with night vision capability", count: "15+ Models" },
  { img: "https://www.cpplusworld.com/prodassets/product/small/8c3426b5-8341-4c2b-84e5-2ed62fdfd495.png", name: "CCTV Varifocal", desc: "Adjustable lens cameras for flexible field of view", count: "6+ Models" },
  { img: "https://www.cpplusworld.com/prodassets/product/small/a47806ce-d3be-43e5-8dae-f0fa64df05db.png", name: "NVR", desc: "Network Video Recorders for IP camera systems", count: "10+ Models" },
  { img: "https://www.cpplusworld.com/prodassets/product/small/f4202774-1666-40fb-8398-9599d257f92f.png", name: "WiFi Cameras", desc: "Wireless security cameras with mobile app support", count: "8+ Models" },
  { img: "https://www.cpplusworld.com/prodassets/product/small/a41e74bf-cf8f-4d65-9a83-4b1c6c808a0b.jpg", name: "CCTV PTZ", desc: "Pan-Tilt-Zoom cameras for wide area surveillance", count: "4+ Models" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.85, y: 30 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const CategoriesSection = () => {
  return (
    <section id="categories" className="py-24 bg-background relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(160_84%_39%/0.04)_0%,transparent_60%)]" />
      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 space-y-4"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Explore Our Range</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground section-title">
            Browse by Category
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Find the perfect security solution for your needs across our specialized product categories.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5"
        >
          {categories.map(({ img, name, desc, count }) => (
            <motion.div key={name} variants={itemVariants}>
              <Link
                to="/products"
                className="group block bg-card rounded-2xl border border-border p-6 text-center shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] transition-all duration-500 hover:-translate-y-2 hover:border-primary/30 card-shine"
              >
                <div className="w-full h-40 rounded-xl overflow-hidden mb-4 bg-white border border-border/60 group-hover:scale-105 transition-transform duration-300 shadow flex items-center justify-center">
                  <img src={img} alt={name} className="w-full h-full object-contain p-2" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-1.5 text-base">{name}</h3>
                <p className="text-xs text-muted-foreground mb-3 line-clamp-2 leading-relaxed">{desc}</p>
                <span className="inline-block text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  {count}
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CategoriesSection;

