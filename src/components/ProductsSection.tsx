import { useState } from "react";
import ProductCard from "./ProductCard";
import { motion, AnimatePresence } from "framer-motion";
import honeywellDome from "@/assets/camera-honeywell-dome.jpg";
import honeywellBullet from "@/assets/camera-honeywell-bullet.jpg";

// Official CP Plus product images — cpplusworld.com CDN
const CP_DOME    = "https://www.cpplusworld.com/prodassets/product/small/db0ada61-f18c-4e7a-bd6d-f842c4523d24.png";
const CP_BULLET  = "https://www.cpplusworld.com/prodassets/product/small/f4202774-1666-40fb-8398-9599d257f92f.png";
const CP_VANDAL  = "https://www.cpplusworld.com/prodassets/product/small/8c3426b5-8341-4c2b-84e5-2ed62fdfd495.png";
const CP_4K_DOME = "https://www.cpplusworld.com/prodassets/product/small/c6d39b04-1aca-43c6-b978-45581ee3611c.png";
const CP_PTZ     = "https://www.cpplusworld.com/prodassets/product/small/a41e74bf-cf8f-4d65-9a83-4b1c6c808a0b.jpg";
const CP_NVR     = "https://www.cpplusworld.com/prodassets/product/small/a47806ce-d3be-43e5-8dae-f0fa64df05db.png";
const CP_NVR2    = "https://www.cpplusworld.com/prodassets/product/small/541247b3-ddd8-4ab1-a405-7791f4a588cb.png";
const CP_DVR     = "https://www.cpplusworld.com/prodassets/product/small/33a79934-4de1-4ae5-88f7-1211cfadd9b7.jpg";
const CP_VDP     = "https://www.cpplusworld.com/prodassets/product/small/0776c0d5-c304-4844-8160-ceb2aa175d4f.jpg";
const CP_VDP_IP  = "https://www.cpplusworld.com/prodassets/product/small/19912379-3e7d-4128-b47e-e0dd288b6c4c.jpg";

type Category = "All" | "CCTV" | "WiFi" | "DVR" | "NVR" | "PTZ" | "VDP" | "Dome" | "Bullet" | "4K";

const products = [
  // ── 4K / 8MP Series ──
  { name: "CP Plus 8MP 4K Vandal Dome Camera",      brand: "CP Plus",   image: CP_4K_DOME, features: ["8MP/4K", "H.265", "50m IR", "IK10 IP67"],  badge: "4K",          modelNo: "CP-UNC-VC81ZL5C-VMD-Q",  category: "4K" as Category },
  { name: "CP Plus 8MP 4K Network Bullet Camera",   brand: "CP Plus",   image: CP_BULLET,  features: ["8MP/4K", "H.265", "60m IR", "PoE"],         badge: "4K",          modelNo: "CP-UNC-TE81ZL6C-VMDS-Q", category: "4K" as Category },
  { name: "CP Plus 4MP Varifocal Vandal Dome",      brand: "CP Plus",   image: CP_VANDAL,  features: ["4MP", "Motorized", "IP67", "WDR 120dB"],    badge: "New",         modelNo: "CP-UNC-VE21ZL4C-VMDS-Q", category: "4K" as Category },
  { name: "CP Plus 4MP Varifocal Bullet Camera",    brand: "CP Plus",   image: CP_BULLET,  features: ["4MP", "Motorized", "50m IR", "PoE SD"],                           modelNo: "CP-UNC-TE21ZL6C-VMDS-Q", category: "4K" as Category },

  // ── Bullet Cameras ──
  { name: "CP Plus 2MP Full Color IR Bullet",       brand: "CP Plus",   image: CP_BULLET,  features: ["2MP", "Full Color", "IP67", "H.265"],       badge: "Best Seller", modelNo: "CP-UNC-TA21L3C-Q",       category: "Bullet" as Category },
  { name: "CP Plus 4MP IR Network Bullet Camera",   brand: "CP Plus",   image: CP_BULLET,  features: ["4MP", "H.265", "IR 40m", "PoE SD"],                               modelNo: "CP-UNC-TB40ZL6-MD",       category: "Bullet" as Category },
  { name: "CP Plus 3MP Full HD IR Bullet Camera",   brand: "CP Plus",   image: CP_BULLET,  features: ["3MP", "H.264", "DWDR", "IP67"],                                   modelNo: "CP-UNC-TA30L3S-V2",       category: "Bullet" as Category },
  { name: "CP Plus 2MP IR Bullet Camera — 60m",     brand: "CP Plus",   image: CP_BULLET,  features: ["2MP", "H.265", "60m IR", "Built-in Mic"],                         modelNo: "CP-UNC-TA21L6C-Q",        category: "Bullet" as Category },
  { name: "Honeywell 2MP Weatherproof Bullet",      brand: "Honeywell", image: honeywellBullet, features: ["2MP", "WDR", "IP67", "H.265"],                               category: "Bullet" as Category },

  // ── Dome Cameras ──
  { name: "CP Plus 2MP Network IR Dome Camera",     brand: "CP Plus",   image: CP_DOME,    features: ["2MP", "H.265", "30m IR", "PoE IP67"],      badge: "Popular",     modelNo: "CP-UNC-DA21L3C-Q",       category: "Dome" as Category },
  { name: "CP Plus 4MP Full HD Vandal Dome",        brand: "CP Plus",   image: CP_4K_DOME, features: ["4MP", "H.265", "IK10", "40m IR"],                                 modelNo: "CP-UNC-VC81ZL5C-VMD-Q",  category: "Dome" as Category },
  { name: "CP Plus 2MP Varifocal Vandal Dome",      brand: "CP Plus",   image: CP_VANDAL,  features: ["2MP", "Motorized", "IK10", "Starlight"],                          modelNo: "CP-UNC-VE21ZL4C-VMDS-Q", category: "Dome" as Category },
  { name: "Honeywell Indoor HD Dome Camera",        brand: "Honeywell", image: honeywellDome, features: ["HD", "IR LEDs", "Indoor", "PoE"],       badge: "Premium",                                         category: "Dome" as Category },

  // ── WiFi Cameras ──
  { name: "CP Plus 2MP WiFi IP Bullet Camera",      brand: "CP Plus",   image: CP_BULLET,  features: ["2MP", "WiFi", "IP66", "H.265"],                                   category: "WiFi" as Category },
  { name: "CP Plus 3MP WiFi Pan-Tilt Camera",       brand: "CP Plus",   image: CP_DOME,    features: ["3MP", "WiFi", "Two-Way Audio", "App"],    badge: "Popular",                                          category: "WiFi" as Category },
  { name: "Honeywell 1080P WiFi Indoor Camera",     brand: "Honeywell", image: honeywellDome, features: ["1080P", "AI Detection", "Night Vision"],                                                           category: "WiFi" as Category },

  // ── NVR ──
  { name: "CP Plus 8-Channel 4K NVR",               brand: "CP Plus",   image: CP_NVR,     features: ["8CH", "H.265", "4K Out", "1 SATA HDD"],   badge: "New",         modelNo: "CP-UNR-4K2081-V4",       category: "NVR" as Category },
  { name: "CP Plus 8-Channel 4K NVR (Dual HDD)",    brand: "CP Plus",   image: CP_NVR2,    features: ["8CH", "H.265", "4K", "2 SATA HDD"],                              modelNo: "CP-UNR-4K2082-V3",       category: "NVR" as Category },
  { name: "CP Plus 16-Channel 4K Network NVR",      brand: "CP Plus",   image: CP_NVR,     features: ["16CH", "H.265", "4K", "2 SATA HDD"],                             modelNo: "CP-UNR-4K162-P16V2",     category: "NVR" as Category },
  { name: "CP Plus 32-Channel 4K NVR System",       brand: "CP Plus",   image: CP_NVR2,    features: ["32CH", "H.265", "4K", "8 SATA HDD"],                             modelNo: "CP-UNR-4K532R4-V2",      category: "NVR" as Category },
  { name: "Honeywell 40-Channel NVR System",        brand: "Honeywell", image: honeywellBullet, features: ["40CH", "12MP", "10TB", "SAS"],                               category: "NVR" as Category },

  // ── DVR ──
  { name: "CP Plus 8-Channel 4K DVR",               brand: "CP Plus",   image: CP_DVR,     features: ["8CH", "4K", "HDCVI/AHD/TVI", "4K HDMI"], badge: "New",         modelNo: "CP-UVR-0801L1-4KV2",     category: "DVR" as Category },
  { name: "CP Plus 8-Channel 5MP DVR",              brand: "CP Plus",   image: CP_DVR,     features: ["8CH", "5MP", "H.265", "HDMI/VGA"],                               modelNo: "CP-UVR-0804K4-I3-V3",    category: "DVR" as Category },
  { name: "Honeywell 8-Channel DVR Recorder",       brand: "Honeywell", image: honeywellDome, features: ["8CH", "H.265", "Motion Alert", "Mobile App"],                                                     category: "DVR" as Category },

  // ── PTZ ──
  { name: "CP Plus 2MP 25x IR Network PTZ",         brand: "CP Plus",   image: CP_PTZ,     features: ["2MP", "25x Zoom", "100m IR", "IP66"],     badge: "Pro",         modelNo: "CP-UNP-D2521L10-DAQ",    category: "PTZ" as Category },
  { name: "CP Plus 2MP 32x IR Network PTZ",         brand: "CP Plus",   image: CP_PTZ,     features: ["2MP", "32x Zoom", "180m IR", "WDR 120dB"],                       modelNo: "CP-UNP-E3221L18-DAQ",    category: "PTZ" as Category },
  { name: "CP Plus 5MP 45x WDR IR PTZ Camera",      brand: "CP Plus",   image: CP_PTZ,     features: ["5MP", "45x Zoom", "300m IR", "IP66"],     badge: "Pro",         modelNo: "CP-UNP-F4551L30-DPQ",    category: "PTZ" as Category },
  { name: "Honeywell 2MP Starlight PTZ Camera",     brand: "Honeywell", image: honeywellBullet, features: ["25x Zoom", "Smart IR", "IP66", "H.265"],                     category: "PTZ" as Category },

  // ── VDP ──
  { name: "CP Plus 7\" Color Video Door Phone Kit", brand: "CP Plus",   image: CP_VDP,     features: ["7\" Screen", "Night Vision", "Remote Unlock"], badge: "Popular", modelNo: "CP-PVK-70TH",           category: "VDP" as Category },
  { name: "CP Plus IP Villa Door Station Kit",      brand: "CP Plus",   image: CP_VDP_IP,  features: ["IP65", "PoE", "10,000 Cards", "App Control"],                    modelNo: "CP-UVK-711M",            category: "VDP" as Category },
  { name: "Honeywell Smart Video Door Phone",       brand: "Honeywell", image: honeywellDome, features: ["HD Camera", "App Control", "Multi-Unit"],                                                          category: "VDP" as Category },
];

const filterTabs: { label: string; value: Category }[] = [
  { label: "All", value: "All" },
  { label: "4K Cameras", value: "4K" },
  { label: "CCTV", value: "CCTV" },
  { label: "Bullet", value: "Bullet" },
  { label: "Dome", value: "Dome" },
  { label: "WiFi", value: "WiFi" },
  { label: "DVR", value: "DVR" },
  { label: "NVR", value: "NVR" },
  { label: "PTZ", value: "PTZ" },
  { label: "VDP", value: "VDP" },
];

const ProductsSection = () => {
  const [active, setActive] = useState<Category>("All");

  const filtered = active === "All"
    ? products
    : active === "CCTV"
      ? products.filter((p) => ["Bullet", "Dome", "4K"].includes(p.category))
      : products.filter((p) => p.category === active);

  return (
    <section id="products" className="py-24 bg-background relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(160_84%_39%/0.04)_0%,transparent_60%)]" />
      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 space-y-4"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Our Products</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground section-title">
            Security Cameras & Surveillance
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Premium CP Plus, Honeywell & Hikvision cameras — 4K, IP, WiFi, PTZ, DVR, NVR, VDP. Contact us for best pricing.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {filterTabs.map(({ label, value }) => (
            <button
              key={value}
              onClick={() => setActive(value)}
              className={`text-xs font-semibold px-4 py-2 rounded-full border transition-all duration-300 ${
                active === value
                  ? "bg-primary text-white border-primary shadow-lg shadow-primary/25"
                  : "border-border text-muted-foreground hover:border-primary/40 hover:text-primary bg-card"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {filtered.map((p, i) => (
              <motion.div
                key={`${p.name}-${i}`}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
              >
                <ProductCard {...p} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-10"
        >
          <p className="text-sm text-muted-foreground">
            Showing {filtered.length} products · 
            <a href="#contact" className="text-primary hover:underline ml-1 font-medium">Request custom quote →</a>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsSection;
