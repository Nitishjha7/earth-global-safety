import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, MessageSquare, Clock, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-secondary/30 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_100%,hsl(160_84%_39%/0.06),transparent)]" />

      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 space-y-4"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Get In Touch</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground section-title">
            Need a Security Solution?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Contact us for free consultation, installation quotes, and bulk pricing.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Info side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {[
              { icon: Phone, label: "Call Us", text: "+91 98765 43210", sub: "Mon–Sat, 9AM–7PM IST" },
              { icon: MessageSquare, label: "WhatsApp", text: "+91 98765 43210", sub: "Chat with us anytime" },
              { icon: Mail, label: "Email Us", text: "earthglobalsaftey@gmail.com", sub: "We reply within 24 hours" },
              { icon: MapPin, label: "Service Area", text: "Delhi NCR · Noida · Gurgaon · Mumbai", sub: "Pan-India installation available" },
            ].map(({ icon: Icon, label, text, sub }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex items-center gap-4 group cursor-pointer p-4 rounded-xl hover:bg-card border border-transparent hover:border-border transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300 shrink-0">
                  <Icon className="w-5 h-5 text-primary group-hover:text-white transition-colors duration-300" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{label}</p>
                  <p className="font-semibold text-foreground group-hover:text-primary transition-colors duration-300">{text}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>
                </div>
              </motion.div>
            ))}

            {/* Why choose us points */}
            <div className="pt-4 space-y-3">
              {[
                "Free on-site security assessment",
                "Professional installation team",
                "After-sales service & AMC plans",
              ].map((point, i) => (
                <motion.div
                  key={point}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.4 }}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                  {point}
                </motion.div>
              ))}
            </div>

            {/* Response time badge */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              className="flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-xl px-4 py-3 w-fit"
            >
              <Clock className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Avg response: under 2 hours</span>
            </motion.div>
          </motion.div>

          {/* Form side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="bg-card rounded-2xl border border-border p-8 shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] transition-shadow duration-500"
          >
            <div className="flex items-center gap-2 mb-6">
              <MessageSquare className="w-5 h-5 text-primary" />
              <h3 className="font-display font-bold text-xl text-foreground">Send Us a Message</h3>
            </div>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Your Name</label>
                  <Input placeholder="Rahul Sharma" className="border-border focus:border-primary transition-colors duration-300" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Phone</label>
                  <Input placeholder="+91 ..." className="border-border focus:border-primary transition-colors duration-300" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Email</label>
                <Input placeholder="rahul@gmail.com" className="border-border focus:border-primary transition-colors duration-300" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Your Requirements</label>
                <Textarea
                  placeholder="Tell us about your security needs — property type, number of cameras, area coverage..."
                  rows={4}
                  className="border-border focus:border-primary transition-colors duration-300 resize-none"
                />
              </div>
              <Button
                className="w-full shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300 hover:scale-[1.02] text-base py-5"
                size="lg"
              >
                Send Enquiry →
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                We'll get back to you within 2 hours
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

