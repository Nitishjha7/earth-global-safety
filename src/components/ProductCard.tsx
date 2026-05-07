import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MessageCircle, Star } from "lucide-react";
import { motion } from "framer-motion";

interface ProductCardProps {
  name: string;
  brand: string;
  image: string;
  features: string[];
  badge?: string;
  modelNo?: string;
}

const brandColors: Record<string, string> = {
  "CP Plus": "text-blue-600",
  "Honeywell": "text-red-600",
  "Hikvision": "text-primary",
  "Dahua": "text-orange-500",
};

const ProductCard = ({ name, brand, image, features, badge, modelNo }: ProductCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group bg-card rounded-2xl border border-border overflow-hidden shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] hover:border-primary/25 transition-all duration-400 flex flex-col card-shine"
    >
      {/* Image area */}
      <div className="relative bg-gradient-to-br from-secondary/80 to-secondary/30 flex items-center justify-center h-52 overflow-hidden">
        {badge && (
          <Badge className="absolute top-3 left-3 z-10 bg-primary text-white text-[10px] px-2 py-0.5 shadow-lg">
            {badge}
          </Badge>
        )}
        {/* corner accent */}
        <div className="absolute top-0 right-0 w-12 h-12 bg-primary/5 rounded-bl-3xl" />
        <img
          src={image}
          alt={name}
          className="h-40 w-auto max-w-[85%] object-contain group-hover:scale-110 transition-transform duration-700 drop-shadow-lg"
        />
        {/* Bottom gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-card to-transparent" />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-2.5 flex-1">
        <div className="flex items-center justify-between">
          <span className={`text-xs font-bold uppercase tracking-widest ${brandColors[brand] ?? "text-primary"}`}>
            {brand}
          </span>
          <div className="flex items-center gap-0.5">
            {[1,2,3,4,5].map(i => (
              <Star key={i} className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
            ))}
          </div>
        </div>

        <h3 className="font-display font-semibold text-foreground leading-snug text-sm">{name}</h3>

        {modelNo && (
          <p className="text-[10px] text-muted-foreground font-mono bg-secondary/50 rounded px-1.5 py-0.5 w-fit">
            {modelNo}
          </p>
        )}

        <div className="flex flex-wrap gap-1">
          {features.map((f) => (
            <span key={f} className="text-[10px] font-medium bg-primary/8 text-primary border border-primary/15 px-2 py-0.5 rounded-full">
              {f}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-2">
          <a href={`mailto:earthglobalsaftey@gmail.com?subject=Enquiry%20-%20${encodeURIComponent(name)}&body=Hello%20Earth%20Global%20Safety,%0A%0AI%20am%20interested%20in%20${encodeURIComponent(name)}.%20Please%20share%20pricing%20and%20details.`}>
            <Button size="sm" className="w-full gap-1.5 text-xs shadow-sm shadow-primary/20 hover:shadow-primary/40 transition-all duration-300">
              <MessageCircle className="w-3.5 h-3.5" /> Get Price
            </Button>
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;

