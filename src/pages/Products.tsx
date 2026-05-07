import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, Smartphone, Wrench, Download, ArrowRight, Truck, RotateCcw, ShieldCheck, Phone, CheckCircle } from "lucide-react";
import cameraBullet1 from "@/assets/camera-bullet-1.jpg";
import cameraBullet2 from "@/assets/camera-bullet-2.jpg";
import cameraBullet3 from "@/assets/camera-bullet-3.jpg";
import cameraBullet4 from "@/assets/camera-bullet-4.jpg";
import cameraDome1 from "@/assets/camera-dome-1.jpg";
import cameraDome2 from "@/assets/camera-dome-2.jpg";
import honeywellDome from "@/assets/camera-honeywell-dome.jpg";
import honeywellBullet from "@/assets/camera-honeywell-bullet.jpg";

type Category = "All" | "CCTV" | "WiFi" | "DVR" | "NVR" | "PTZ" | "VDP" | "Dome" | "Bullet";

const products = [
  // CP Plus WiFi Cameras
  { name: "CP Plus 3MP Wi-Fi PT Camera", model: "CP-E31A", brand: "CP Plus", image: cameraBullet1, features: ["3MP", "Wi-Fi", "15M IR", "Smart Assistant"], badge: "Popular", category: "WiFi" as Category, description: "3MP Wi-Fi Pan-Tilt camera with 15M IR range and smart assistant support for seamless home monitoring." },
  { name: "CP Plus 4MP 4G Outdoor Camera", model: "CP-V44G", brand: "CP Plus", image: cameraBullet4, features: ["4MP", "4G", "Two-Way Talk", "IP66"], badge: "New", category: "WiFi" as Category, description: "4MP 4G-enabled outdoor camera with two-way audio, 20M IR range, and IP66 weatherproof rating." },

  // CP Plus Dome Cameras
  { name: "CP Plus 2MP IR Dome Camera", model: "CP-UNC-DA21PL3C-Y", brand: "CP Plus", image: cameraDome1, features: ["2MP", "30M IR", "Built-in Mic", "H.265", "PoE"], badge: "Best Seller", category: "Dome" as Category, description: "2MP dome camera with 30M IR, built-in microphone, H.265 compression, and Power over Ethernet support." },
  { name: "CP Plus Vandal Proof Dome Camera", model: "CP-UNC-VE21", brand: "CP Plus", image: cameraDome2, features: ["2MP", "Vandal Proof", "WDR", "IK10"], category: "Dome" as Category, description: "Vandal-resistant dome camera with IK10 rating, WDR technology, and superior image clarity." },

  // CP Plus Bullet Cameras
  { name: "CP Plus 2MP IR Bullet Camera", model: "CP-UNC-TA21PL3-Y", brand: "CP Plus", image: cameraBullet2, features: ["2MP", "30M IR", "H.265", "PoE", "IP67"], category: "Bullet" as Category, description: "2MP bullet camera with 30M IR range, H.265 encoding, PoE, and IP67 weatherproof protection." },
  { name: "CP Plus 2MP Full Color Bullet Camera", model: "CP-UNC-TA21L3C", brand: "CP Plus", image: cameraBullet1, features: ["2MP", "Full Color", "IP67", "WDR"], badge: "Best Seller", category: "Bullet" as Category, description: "Full-color imaging bullet camera with 2MP resolution, IP67 weather resistance, and WDR support." },
  { name: "CP Plus IR Wedge Camera", model: "CP-UNC-WE21L3C", brand: "CP Plus", image: cameraBullet3, features: ["2MP", "30M IR", "Built-in Mic", "PoE", "IP67"], category: "Bullet" as Category, description: "Unique wedge-design camera with 30M IR, built-in microphone, PoE, and IP67 rating." },

  // CP Plus PTZ
  { name: "CP Plus 2MP 45x IR PTZ Camera", model: "CP-UNP-F4521L30", brand: "CP Plus", image: cameraDome1, features: ["45x Zoom", "300m IR", "Starlight", "IP67"], badge: "Pro", category: "PTZ" as Category, description: "Professional PTZ camera with 45x optical zoom, 300m IR range, starlight technology, and IP67 rating." },

  // Honeywell Cameras
  { name: "Honeywell 2MP Fixed IR Dome Camera", model: "I-HIE2PI-EL", brand: "Honeywell", image: honeywellDome, features: ["2MP", "Smart IR", "PoE", "IP66"], badge: "Premium", category: "Dome" as Category, description: "Honeywell 2MP fixed dome with smart IR, PoE connectivity, and IP66/IP67 weatherproof protection." },
  { name: "Honeywell 2MP Motorized Dome Camera", model: "I-HID2PI-V", brand: "Honeywell", image: honeywellDome, features: ["2MP", "Motorized", "IK10", "IP67", "PoE"], category: "Dome" as Category, description: "Motorized IR dome with smart IR, PoE support, IK10 vandal resistance, and IP67 protection." },
  { name: "Honeywell 2MP Motorized Bullet Camera", model: "I-HIB2PI-V", brand: "Honeywell", image: honeywellBullet, features: ["2MP", "80M IR", "PoE", "IP67"], category: "Bullet" as Category, description: "2MP motorized bullet camera with 80M IR range, PoE connectivity, and IP67 weather rating." },
  { name: "Honeywell 2MP Color Bullet Camera", model: "I-HIB2PI-EL", brand: "Honeywell", image: honeywellBullet, features: ["2MP", "Color Vision", "H.265", "IP67", "Mic"], category: "Bullet" as Category, description: "Full-color bullet camera with H.265 compression, built-in mic, IP67, and SD card slot." },
  { name: "Honeywell 1080P WiFi Indoor Camera", model: "I-HICPT-1", brand: "Honeywell", image: honeywellDome, features: ["1080P", "WiFi", "2-Way Audio", "AI", "10M IR"], category: "WiFi" as Category, description: "1080P WiFi indoor pan-tilt camera with 2-way audio, AI detection, and 10M night vision." },
  { name: "Honeywell 2MP 25x PTZ Camera", model: "I-HIP2PI-S25X", brand: "Honeywell", image: honeywellBullet, features: ["25x Zoom", "150M IR", "Starlight", "IP66"], category: "PTZ" as Category, description: "2MP 25x starlight PTZ camera with 150M IR range, smart IR, and IP66 protection." },
  { name: "Honeywell 2MP 33x PTZ Camera", model: "I-HIP2PI-S33X", brand: "Honeywell", image: honeywellBullet, features: ["33x Zoom", "Smart IR", "IP67"], badge: "Pro", category: "PTZ" as Category, description: "2MP 33x starlight PTZ camera with smart IR, IP67 protection, and intelligent monitoring." },

  // NVRs
  { name: "Honeywell 5-Channel NVR", model: "I-HNVR-1105", brand: "Honeywell", image: honeywellDome, features: ["5CH", "6MP", "4K HDMI", "H.265"], category: "NVR" as Category, description: "Compact 5-channel NVR supporting up to 6MP resolution, 4K HDMI output, and smart video analysis." },
  { name: "Honeywell 20-Channel NVR", model: "I-HNVR-1220", brand: "Honeywell", image: honeywellBullet, features: ["20CH", "6MP", "4K HDMI", "H.265"], category: "NVR" as Category, description: "H.265 NVR supporting 20 channels with 6MP resolution, 4K HDMI output, and smart analytics." },
  { name: "Honeywell 40-Channel NVR", model: "I-HNVR-1240", brand: "Honeywell", image: honeywellDome, features: ["40CH", "12MP", "10TB", "4K"], badge: "Enterprise", category: "NVR" as Category, description: "High-performance 40-channel NVR with 12MP support, 10TB storage per HDD, and 4K output." },
  { name: "Honeywell 80-Channel NVR", model: "I-HNVR-1880", brand: "Honeywell", image: honeywellBullet, features: ["80CH", "12MP", "16TB", "4K"], badge: "Enterprise", category: "NVR" as Category, description: "Enterprise-grade 80-channel NVR with 12MP resolution, 16TB storage capacity, and 4K HDMI." },
  { name: "CP Plus 8-Channel NVR", model: "CP-UNR-4K2081", brand: "CP Plus", image: cameraBullet3, features: ["8CH", "H.265", "4K Output", "PoE"], category: "NVR" as Category, description: "8-channel network video recorder with H.265 compression, 4K output, and built-in PoE ports." },

  // DVRs
  { name: "CP Plus 16-Channel AHD DVR", model: "CP-UVR-1601L1-4KD", brand: "CP Plus", image: cameraBullet2, features: ["16CH", "H.265", "Remote Access", "4K"], category: "DVR" as Category, description: "16-channel AHD DVR with H.265 compression, remote access capability, and 4K output support." },
  { name: "Honeywell 16-Channel AHD DVR", model: "HA-DVR-2116-L", brand: "Honeywell", image: honeywellDome, features: ["16CH", "H.265", "Motion Alert", "Coax"], category: "DVR" as Category, description: "2MP AHD DVR with H.265 encoding, remote access, motion alerts, and coaxial cable support." },

  // VDP
  { name: "Video Door Phone with IR Camera", model: "DS-KIS200", brand: "CP Plus", image: cameraDome2, features: ["Hands-Free", "Night Vision", "Remote Unlock"], category: "VDP" as Category, description: "Hands-free video door phone with IR camera, night vision capability, and remote unlock feature." },
  { name: "Smart Video Door Phone System", model: "DS-KIS400", brand: "Honeywell", image: honeywellDome, features: ["7\" Screen", "Remote", "Easy Setup"], category: "VDP" as Category, description: "Smart video door phone with 7-inch screen, remote monitoring, and simple installation." },

  // AI Camera
  { name: "AI-Powered Security Camera", model: "TEV-2", brand: "CP Plus", image: cameraBullet1, features: ["AI Detection", "Real-Time Alerts", "Smart Analytics"], badge: "AI Powered", category: "CCTV" as Category, description: "AI-powered security camera with real-time event detection and intelligent analytics." },

  // AHD Cameras
  { name: "Honeywell 2MP AHD Dome Camera", model: "I-HADC-2005PI-L", brand: "Honeywell", image: honeywellDome, features: ["2MP", "20M IR", "Built-in Mic", "IP67"], category: "Dome" as Category, description: "2MP AHD dome camera with H.265 compression, 20M IR, built-in mic, IP67, and SD card slot." },
  { name: "Honeywell 2MP AHD Bullet Camera", model: "I-HABC-2005PI-L", brand: "Honeywell", image: honeywellBullet, features: ["2MP", "AHD", "H.265", "IP67"], category: "Bullet" as Category, description: "Advanced AHD bullet camera with 2MP resolution, H.265 encoding, and IP67 weather protection." },
];

const filterTabs: Category[] = ["All", "CCTV", "Bullet", "Dome", "WiFi", "DVR", "NVR", "PTZ", "VDP"];

const benefits = [
  { icon: Shield, title: "Advanced Security", desc: "Military-grade encryption ensures your data and privacy are always protected." },
  { icon: Smartphone, title: "Mobile Control", desc: "Monitor and control your security system from anywhere using our mobile app." },
  { icon: Wrench, title: "Easy Installation", desc: "Simple setup process that doesn't require professional assistance." },
  { icon: Download, title: "Free Updates", desc: "Regular software updates to ensure your system is always up-to-date." },
];

const guarantees = [
  { icon: Truck, title: "Free Shipping", desc: "Free shipping across India under terms and conditions." },
  { icon: RotateCcw, title: "30-Day Returns", desc: "Try our products risk-free with our hassle-free return policy." },
  { icon: ShieldCheck, title: "2-Year Warranty", desc: "All products come with a comprehensive warranty for peace of mind." },
];

const Products = () => {
  const [active, setActive] = useState<Category>("All");

  const filtered = active === "All"
    ? products
    : active === "CCTV"
      ? products.filter((p) => ["Bullet", "Dome", "CCTV"].includes(p.category))
      : products.filter((p) => p.category === active);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Banner */}
      <section className="hero-gradient relative overflow-hidden pt-16">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: "radial-gradient(circle at 20% 50%, hsl(160 84% 39% / 0.25) 0%, transparent 50%), radial-gradient(circle at 80% 30%, hsl(38 92% 50% / 0.15) 0%, transparent 50%)"
        }} />
        <div className="container relative z-10 py-20 md:py-28 text-center space-y-4 animate-fade-in-up">
          <Badge className="bg-primary/20 text-primary-foreground border-primary/30">
            Earth Global Safety
          </Badge>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground">
            Our <span className="text-gradient">Products</span>
          </h1>
          <p className="text-lg text-primary-foreground/70 max-w-2xl mx-auto">
            Advanced surveillance solutions for every need. Explore our complete range of CCTV cameras, NVRs, DVRs, WiFi cameras, and more from trusted brands.
          </p>
        </div>
      </section>

      {/* Filter + Products */}
      <section className="py-16 bg-background">
        <div className="container">
          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-10 animate-fade-in-up">
            {filterTabs.map((tab) => (
              <Button
                key={tab}
                size="sm"
                variant={active === tab ? "default" : "outline"}
                onClick={() => setActive(tab)}
                className="transition-all duration-300"
              >
                {tab}
              </Button>
            ))}
          </div>

          {/* Product Count */}
          <p className="text-center text-muted-foreground mb-8">
            Showing <span className="font-semibold text-foreground">{filtered.length}</span> products
          </p>

          {/* Product Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((p, i) => (
              <div key={`${p.model}-${i}`} className="animate-fade-in-up" style={{ animationDelay: `${i * 0.04}s` }}>
                <div className="group bg-card rounded-xl border border-border overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2 h-full flex flex-col">
                  <div className="relative bg-secondary/50 p-6 flex items-center justify-center h-52 overflow-hidden">
                    {p.badge && (
                      <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground z-10">{p.badge}</Badge>
                    )}
                    <img src={p.image} alt={p.name} className="h-full w-auto object-contain group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div className="p-5 space-y-3 flex-1 flex flex-col">
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">{p.brand}</p>
                    <h3 className="font-display font-semibold text-foreground leading-snug">{p.name}</h3>
                    <p className="text-xs text-muted-foreground font-mono">{p.model}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1">{p.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {p.features.map((f) => (
                        <span key={f} className="text-xs bg-secondary text-secondary-foreground px-2 py-0.5 rounded-full">{f}</span>
                      ))}
                    </div>
                    <div className="pt-2 mt-auto">
                      <a href={`mailto:earthglobalsaftey@gmail.com?subject=Enquiry%20-%20${encodeURIComponent(p.model)}%20${encodeURIComponent(p.name)}&body=Hello%20Earth%20Global%20Safety,%0A%0AI%20am%20interested%20in%20${encodeURIComponent(p.name)}%20(${encodeURIComponent(p.model)}).%20Please%20share%20pricing%20and%20details.`}>
                        <Button size="sm" className="w-full gap-1.5 transition-transform duration-300 hover:scale-105">
                          Enquire Now
                        </Button>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Benefits */}
      <section className="py-16 bg-secondary/30">
        <div className="container">
          <div className="text-center mb-12 space-y-3">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Why Choose Us</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">Product Benefits</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our products are designed with cutting-edge technology to provide reliable security for your home or business.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, i) => (
              <div key={b.title} className="bg-card rounded-xl border border-border p-6 text-center space-y-3 hover:shadow-card-hover transition-all duration-500 hover:-translate-y-1 animate-fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="w-12 h-12 mx-auto rounded-lg bg-primary/10 flex items-center justify-center">
                  <b.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground">{b.title}</h3>
                <p className="text-sm text-muted-foreground">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guarantees */}
      <section className="py-12 bg-background">
        <div className="container">
          <div className="grid sm:grid-cols-3 gap-6">
            {guarantees.map((g) => (
              <div key={g.title} className="flex items-start gap-4 p-5 rounded-xl border border-border bg-card">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <g.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{g.title}</h4>
                  <p className="text-sm text-muted-foreground">{g.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: "radial-gradient(circle at 30% 50%, hsl(160 84% 39% / 0.3) 0%, transparent 50%)"
        }} />
        <div className="container relative z-10 text-center space-y-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Ready to Get Started?</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground">
            Find the Perfect Security Solution
          </h2>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto">
            Not sure which product is right for you? Contact our team for expert guidance and a personalized recommendation.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <a href="mailto:earthglobalsaftey@gmail.com?subject=Expert%20Advice%20Request&body=Hello%20Earth%20Global%20Safety,%0A%0AI%20need%20help%20choosing%20the%20right%20security%20solution.%20Please%20advise.">
              <Button size="lg" className="gap-2 transition-transform duration-300 hover:scale-105">
                Get Expert Advice <ArrowRight className="w-4 h-4" />
              </Button>
            </a>
            <a href="tel:+918076536318">
              <Button size="lg" variant="outline" className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 gap-2 transition-transform duration-300 hover:scale-105">
                <Phone className="w-4 h-4" /> Call Us Now
              </Button>
            </a>
          </div>
          <div className="flex flex-wrap justify-center gap-6 pt-4">
            {["24/7 Expert Support", "Professional Installation", "2-Year Warranty"].map((item) => (
              <div key={item} className="flex items-center gap-2 text-primary-foreground/60 text-sm">
                <CheckCircle className="w-4 h-4 text-primary" /> {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Products;
