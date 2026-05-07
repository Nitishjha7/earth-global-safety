import { useState } from "react";
import { motion } from "framer-motion";

const brands = [
  {
    name: "CP Plus",
    short: "CP+",
    desc: "India's No.1 Security Brand",
    tagline: "Made in Bharat 🇮🇳",
    // Official CP Plus footer logo — from cpplusworld.com CDN
    logo: "https://www.cpplusworld.com/assets/img/logo-footer.png",
    fallbackLogo: "https://www.cpplusworld.com/assets/img/header-logo.png",
    textColor: "text-blue-700",
    bg: "bg-blue-50 border-blue-100",
    accent: "bg-blue-600",
  },
  {
    name: "Honeywell",
    short: "HON",
    desc: "Global Security Leader",
    tagline: "World's most trusted",
    // Wikimedia Commons — permanent CDN, no hotlink issues
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Honeywell_logo.svg/250px-Honeywell_logo.svg.png",
    fallbackLogo: "",
    textColor: "text-red-700",
    bg: "bg-red-50 border-red-100",
    accent: "bg-red-600",
  },
  {
    name: "Hikvision",
    short: "HIK",
    desc: "Advanced AI Cameras",
    tagline: "#1 in AI surveillance",
    // Wikimedia Commons — permanent CDN
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Hikvision_logo.svg/250px-Hikvision_logo.svg.png",
    fallbackLogo: "",
    textColor: "text-red-800",
    bg: "bg-red-50 border-red-100",
    accent: "bg-red-700",
  },
  {
    name: "Dahua",
    short: "DAH",
    desc: "Smart Surveillance",
    tagline: "Innovative technology",
    // Dahua official material CDN
    logo: "https://materialfile.dahuasecurity.com/assets/img/logo.png",
    fallbackLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/Dahua_Technology_logo.svg/250px-Dahua_Technology_logo.svg.png",
    textColor: "text-orange-700",
    bg: "bg-orange-50 border-orange-100",
    accent: "bg-orange-500",
  },
];

function BrandLogo({ logo, fallbackLogo, name, short, textColor, bg }: {
  logo: string; fallbackLogo: string; name: string; short: string; textColor: string; bg: string;
}) {
  const [src, setSrc] = useState(logo);
  const [failed, setFailed] = useState(false);

  const handleError = () => {
    if (!failed && fallbackLogo) {
      setSrc(fallbackLogo);
      setFailed(true);
    } else {
      setFailed(true);
      setSrc("");
    }
  };

  if (failed && !src) {
    return (
      <div className={`w-full h-full flex items-center justify-center rounded-xl ${bg} border`}>
        <span className={`font-display font-black text-2xl tracking-tight ${textColor}`}>{short}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={`${name} logo`}
      className="max-h-14 max-w-full w-auto object-contain"
      onError={handleError}
    />
  );
}

const BrandsSection = () => {
  return (
    <section id="brands" className="py-24 bg-secondary/30 relative overflow-hidden">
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
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Trusted Brands</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground section-title">
            We Deal in Top Brands
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Authorized dealer of the world's most trusted security brands.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {brands.map(({ name, short, desc, tagline, logo, fallbackLogo, bg, textColor, accent }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              whileHover={{ y: -6 }}
              className="group bg-card rounded-2xl border border-border overflow-hidden text-center shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] transition-all duration-300 card-shine cursor-default"
            >
              {/* Brand color top bar */}
              <div className={`h-1.5 w-full ${accent}`} />
              <div className="p-8">
              {/* Brand logo */}
              <div className={`mx-auto w-36 h-20 rounded-xl ${bg} border flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-300 overflow-hidden px-4 py-2`}>
                <BrandLogo logo={logo} fallbackLogo={fallbackLogo} name={name} short={short} textColor={textColor} bg={bg} />
              </div>
              <h3 className="font-display font-bold text-xl text-foreground mb-1">{name}</h3>
              <p className="text-sm font-medium text-primary mb-1">{desc}</p>
              <p className="text-xs text-muted-foreground">{tagline}</p>
              {/* Authorized badge */}
              <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                Authorized Dealer
              </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandsSection;

