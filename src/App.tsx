/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Dumbbell, 
  Users, 
  MapPin, 
  Phone, 
  MessageCircle, 
  ChevronRight, 
  Star, 
  CheckCircle2,
  Menu,
  X,
  Target,
  Zap,
  Award,
  Clock,
  Instagram,
  Facebook,
  ExternalLink
} from "lucide-react";
import { Link as ScrollLink } from "react-scroll";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// --- Utility function ---
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Constants ---
const GYM_NAME = "Addiction Gym";
const GYM_PHONE = "07488188379";
const WHATSAPP_NUMBER = "+917488188379";
const ADDRESS = "Radha Krishna Market, Garhpar, Bihar Sharif, Bihar 803101";

// --- Components ---

const SectionHeading = ({ children, subtitle, align = "center" }: { children: React.ReactNode, subtitle?: string, align?: "center" | "left" }) => (
  <div className={cn("mb-16", align === "center" && "text-center", align === "left" && "text-left")}>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-neon font-semibold tracking-widest uppercase text-sm mb-4"
      >
        {subtitle}
      </motion.p>
    )}
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-4xl md:text-5xl font-display font-black"
    >
      {children}
    </motion.h2>
  </div>
);

const Button = ({ 
  children, 
  variant = "primary", 
  className, 
  onClick,
  href 
}: { 
  children: React.ReactNode, 
  variant?: "primary" | "secondary" | "outline" | "ghost", 
  className?: string,
  onClick?: () => void,
  href?: string
}) => {
  const baseStyles = "inline-flex items-center justify-center px-8 py-4 rounded-full font-bold transition-all duration-300 active:scale-95 cursor-pointer";
  const variants = {
    primary: "bg-neon text-black hover:bg-white neon-shadow",
    secondary: "bg-white text-black hover:bg-zinc-200",
    outline: "border-2 border-white/20 hover:border-neon hover:text-neon",
    ghost: "bg-transparent text-white hover:bg-white/10"
  };

  if (href) {
    return (
      <a href={href} className={cn(baseStyles, variants[variant], className)}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={cn(baseStyles, variants[variant], className)}>
      {children}
    </button>
  );
};

// --- Navbar ---
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", to: "about" },
    { name: "Founder", to: "founder" },
    { name: "Services", to: "services" },
    { name: "Plans", to: "plans" },
    { name: "Gallery", to: "gallery" },
    { name: "Contact", to: "contact" }
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-500",
      isScrolled ? "py-4 glass border-b border-white/5" : "py-8 bg-transparent"
    )}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <ScrollLink to="hero" smooth={true} className="flex items-center gap-2 cursor-pointer">
          <div className="w-10 h-10 bg-neon rounded-lg flex items-center justify-center">
            <Dumbbell className="text-black w-6 h-6" />
          </div>
          <span className="font-display text-2xl font-black tracking-tighter uppercase italic">
            Addiction<span className="text-neon">Gym</span>
          </span>
        </ScrollLink>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <ScrollLink
              key={link.to}
              to={link.to}
              smooth={true}
              offset={-80}
              className="text-zinc-400 hover:text-neon font-medium cursor-pointer transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neon transition-all duration-300 group-hover:w-full" />
            </ScrollLink>
          ))}
          <Button variant="primary" className="py-2.5 px-6" onClick={() => window.open(`tel:${GYM_PHONE}`)}>
            Join Now
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button onClick={() => setMobileMenuOpen(true)} className="md:hidden text-white">
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed inset-0 z-55 bg-zinc-950 flex flex-col p-10"
          >
            <div className="flex justify-end mb-12">
              <button onClick={() => setMobileMenuOpen(false)} className="text-zinc-400 p-2 hover:text-white">
                <X size={32} />
              </button>
            </div>
            <div className="flex flex-col gap-8 text-center">
              {navLinks.map((link) => (
                <ScrollLink
                  key={link.to}
                  to={link.to}
                  smooth={true}
                  offset={-80}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-4xl font-display font-black uppercase text-zinc-300 hover:text-neon"
                >
                  {link.name}
                </ScrollLink>
              ))}
              <div className="mt-8">
                <Button variant="primary" className="w-full" onClick={() => window.open(`tel:${GYM_PHONE}`)}>
                  Join Now
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// --- Hero Section ---
const Hero = () => (
  <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
    {/* Background Image / Overlay */}
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
        alt="Gym athlete" 
        className="w-full h-full object-cover opacity-40"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-transparent to-zinc-950/20" />
    </div>

    <div className="container mx-auto px-6 relative z-10 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 mb-8"
      >
        <Zap className="text-neon w-4 h-4" />
        <span className="text-xs uppercase font-bold tracking-[0.2em] text-zinc-300">The Ultimate Fitness Destination</span>
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="text-6xl md:text-8xl lg:text-[10rem] font-display font-black uppercase leading-[0.85] tracking-tighter mb-8 italic"
      >
        Build <span className="text-neon neon-glow">Strength</span> <br />
        Build <span className="text-white">Discipline</span>
      </motion.h1>

      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4 }}
        className="max-w-xl mx-auto text-lg md:text-xl text-zinc-400 mb-12"
      >
        Transform your physique and mindset at Addiction Gym. The premium fitness community in Bihar Sharif.
      </motion.p>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-4"
      >
        <ScrollLink to="plans" smooth={true}>
          <Button variant="primary" className="w-full sm:w-auto">View Plans</Button>
        </ScrollLink>
        <Button variant="outline" className="w-full sm:w-auto" onClick={() => window.open(`tel:${GYM_PHONE}`)}>
          <Phone className="mr-2 w-5 h-5" /> Call Now
        </Button>
      </motion.div>
    </div>

    {/* Scroll Indicator */}
    <motion.div 
      animate={{ y: [0, 10, 0] }}
      transition={{ repeat: Infinity, duration: 2 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block"
    >
      <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-2">
        <div className="w-1 h-3 bg-neon rounded-full" />
      </div>
    </motion.div>
  </section>
);

// --- About Section ---
const About = () => {
  const stats = [
    { label: "Modern Equipment", value: "50+", icon: <Zap /> },
    { label: "Certified Trainers", value: "10+", icon: <Award /> },
    { label: "Community Members", value: "500+", icon: <Users /> },
    { label: "Years Experience", value: "5+", icon: <Clock /> },
  ];

  return (
    <section id="about" className="py-24 bg-zinc-950 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden relative z-10 border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop" 
                alt="Gym Interior" 
                className="w-full h-[500px] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decal */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-neon rounded-3xl -z-0 opacity-20 blur-2xl" />
          </motion.div>

          <div>
            <SectionHeading align="left" subtitle="About Addiction Gym">
              The Finest Fitness <br /> Sanctuary in Bihar
            </SectionHeading>
            <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
              Addiction Gym is the premier fitness destination in Bihar Sharif, designed for those who don't just want a workout, but a transformation. Our facility combines a welcoming, professional atmosphere with hardcore training ethics.
            </p>
            <p className="text-zinc-400 text-lg mb-12 leading-relaxed">
              From our fully air-conditioned reception to our high-energy workout zones, every inch of Addiction Gym is engineered to help you find your "Addiction" to health and strength.
            </p>

            <div className="grid grid-cols-2 gap-8">
              {stats.map((stat, i) => (
                <div key={i} className="flex flex-col">
                  <span className="text-4xl font-display font-black text-white">{stat.value}</span>
                  <span className="text-sm text-zinc-500 uppercase font-bold tracking-wider">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Founder Section ---
const Founder = () => (
  <section id="founder" className="py-24 bg-zinc-900/50 relative overflow-hidden">
    <div className="container mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="order-2 lg:order-1"
        >
          <SectionHeading align="left" subtitle="Expert Leadership">The Visionary Behind Addiction Gym</SectionHeading>
          <p className="text-zinc-400 text-lg mb-8 leading-relaxed italic border-l-4 border-neon pl-6">
            "Our goal wasn't just to open another gym; it was to set a benchmark in Bihar Sharif. We provide a space where discipline meets modern luxury, ensuring every member has the tools and the environment to excel."
          </p>
          <div className="flex flex-col">
            <span className="text-white font-bold text-xl uppercase tracking-tighter">Founder & CEO</span>
            <span className="text-neon font-black italic tracking-widest uppercase text-sm">Addiction Fitness Group</span>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="order-1 lg:order-2 relative"
        >
          <div className="rounded-[3rem] overflow-hidden border border-white/10 aspect-[4/5] relative z-10">
             <img 
               src="https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1974&auto=format&fit=crop" 
               alt="Gym Owner"
               className="w-full h-full object-cover"
               referrerPolicy="no-referrer"
             />
          </div>
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-neon rounded-full blur-[100px] opacity-20" />
        </motion.div>
      </div>
    </div>
  </section>
);

// --- Services Section ---
const Services = () => {
  const services = [
    { title: "Weight Training", desc: "Build massive strength with our extensive range of free weights and machines.", icon: <Dumbbell /> },
    { title: "CrossFit Zone", desc: "Functional training that improves endurance, speed, and agility.", icon: <Target /> },
    { title: "HIIT Classes", desc: "Burn fat rapidly with explosive high-intensity interval workouts.", icon: <Zap /> },
    { title: "Kickboxing", desc: "Learn defensive skills while getting an incredible full-body burn.", icon: <Award /> },
    { title: "Personal Coaching", desc: "One-on-one sessions tailored specifically to your unique goals.", icon: <Users /> },
    { title: "Nutrition Guidance", desc: "Scientifically backed meal plans to fuel your transformation.", icon: <CheckCircle2 /> },
  ];

  return (
    <section id="services" className="py-24 bg-zinc-900/30">
      <div className="container mx-auto px-6">
        <SectionHeading subtitle="What We Offer">Premium Services</SectionHeading>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-10 rounded-3xl glass hover:border-neon transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-neon transition-colors duration-300">
                <div className="text-white group-hover:text-black">
                  {service.icon}
                </div>
              </div>
              <h3 className="text-2xl font-display font-bold mb-4">{service.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Membership Plans ---
const Plans = () => {
  const plans = [
    { 
      name: "Basic", 
      price: "₹999", 
      period: "Month",
      features: ["Full Gym Access", "Locker Room", "Standard Equipment", "Standard Hours"],
      recommended: false
    },
    { 
      name: "Standard", 
      price: "₹1,499", 
      period: "Month",
      features: ["All Basic Features", "CrossFit Access", "2 Personal Training/mo", "Nutrition Tips"],
      recommended: true
    },
    { 
      name: "Premium", 
      price: "₹2,499", 
      period: "Month",
      features: ["All Standard Features", "Priority Equipment", "Unlimited Coach Access", "Supplement Plan"],
      recommended: false
    }
  ];

  return (
    <section id="plans" className="py-24">
      <div className="container mx-auto px-6">
        <SectionHeading subtitle="Pricing">Membership Plans</SectionHeading>
        
        <div className="grid md:grid-cols-3 gap-10">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className={cn(
                "relative p-10 rounded-[2.5rem] flex flex-col",
                plan.recommended ? "bg-neon text-black scale-105 z-10 neon-shadow" : "glass text-white"
              )}
            >
              {plan.recommended && (
                <div className="absolute top-6 right-8 bg-black text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                  Best Value
                </div>
              )}
              <span className="text-sm font-black uppercase tracking-[0.2em] mb-4 opacity-70 italic">{plan.name}</span>
              <div className="flex items-end gap-1 mb-8">
                <span className="text-5xl font-display font-black leading-none">{plan.price}</span>
                <span className="text-sm font-bold opacity-70">/{plan.period}</span>
              </div>
              
              <div className="space-y-4 mb-12 flex-grow">
                {plan.features.map((f, j) => (
                  <div key={j} className="flex items-center gap-3">
                    <CheckCircle2 size={18} className={plan.recommended ? "text-black" : "text-neon"} />
                    <span className="text-sm font-medium">{f}</span>
                  </div>
                ))}
              </div>

              <Button 
                variant={plan.recommended ? "secondary" : "primary"} 
                className="w-full"
                onClick={() => window.open(`tel:${GYM_PHONE}`)}
              >
                Get Started
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Trainer Section ---
const Trainers = () => {
  const trainers = [
    { name: "Rahul Kumar", role: "Elite Bodybuilder", exp: "8 Years", img: "https://images.unsplash.com/photo-1567013127542-490d757e51fe?q=80&w=2000&auto=format&fit=crop" },
    { name: "Vikram Singh", role: "CrossFit Coach", exp: "5 Years", img: "https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?q=80&w=1974&auto=format&fit=crop" },
    { name: "Aryan Raj", role: "Personal Trainer", exp: "6 Years", img: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop" },
  ];

  return (
    <section id="trainers" className="py-24 bg-zinc-950">
      <div className="container mx-auto px-6">
        <SectionHeading subtitle="Expert Team">Meet Our Trainers</SectionHeading>
        
        <div className="grid md:grid-cols-3 gap-8">
          {trainers.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative rounded-3xl overflow-hidden h-[450px]"
            >
              <img src={t.img} alt={t.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 w-full p-8 transition-transform duration-500 transform translate-y-4 group-hover:translate-y-0">
                <span className="text-neon text-xs font-black uppercase tracking-widest block mb-2">{t.exp} Exp</span>
                <h3 className="text-2xl font-display font-black text-white mb-1 tracking-tighter uppercase italic">{t.name}</h3>
                <p className="text-zinc-400 text-sm">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Gallery Section ---
const Gallery = () => {
  const images = [
    "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1581009146145-b5ef03a7403f?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2069&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1558611391-b8f0f3d3dff9?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1594882645126-14020914d58d?q=80&w=2085&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1975&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1574673130244-c4974123930b?q=80&w=2069&auto=format&fit=crop",
  ];

  return (
    <section id="gallery" className="py-24">
      <div className="container mx-auto px-6">
        <SectionHeading subtitle="Atmosphere">Our Facility</SectionHeading>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              className={cn(
                "rounded-2xl overflow-hidden h-48 md:h-64 border border-white/5",
                (i === 0 || i === 4) && "md:col-span-2 md:h-80"
              )}
            >
              <img src={img} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" alt="Gym" referrerPolicy="no-referrer" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Reviews ---
const Reviews = () => {
  const reviews = [
    { name: "John Doe", text: "The best gym in Bihar Sharif. Best equipment and vibes!", rating: 5 },
    { name: "Aman Sharma", text: "Truly addictive atmosphere. The trainers are very helpful.", rating: 5 },
    { name: "Suman Kumari", text: "Perfect environment for women to workout safely and focused.", rating: 5 },
    { name: "Rajesh Ray", text: "Affordable price with high-end premium gym features.", rating: 4.9 },
  ];

  return (
    <section className="py-24 bg-zinc-900/30">
      <div className="container mx-auto px-6">
        <SectionHeading subtitle="Testimonials">What Members Say</SectionHeading>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl glass backdrop-blur-xl"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={16} fill={j < Math.floor(r.rating) ? "#CCFF00" : "none"} className="text-neon" />
                ))}
              </div>
              <p className="text-zinc-300 italic mb-6">"{r.text}"</p>
              <p className="font-bold text-white uppercase tracking-tighter">{r.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Contact Section ---
const Contact = () => {
  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <SectionHeading align="left" subtitle="Get in touch">Contact Us</SectionHeading>
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center shrink-0">
                  <MapPin className="text-neon" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Location</h4>
                  <p className="text-zinc-400">{ADDRESS}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center shrink-0">
                  <Phone className="text-neon" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Phone</h4>
                  <a href={`tel:${GYM_PHONE}`} className="text-zinc-400 hover:text-white transition-colors">{GYM_PHONE}</a>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <Button variant="primary" className="px-6" onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}`)}>
                  <MessageCircle className="mr-2" size={20} /> WhatsApp
                </Button>
                <Button variant="outline" className="px-6" onClick={() => window.open(`tel:${GYM_PHONE}`)}>
                  <Phone size={20} /> Call Now
                </Button>
              </div>
            </div>
          </div>

          <div className="rounded-[2.5rem] overflow-hidden border border-white/10 h-[450px] neon-shadow">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.681156517173!2d85.4947!3d25.1956!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDExJzQ0LjIiTiA4NcKwMjknNDAuOSJF!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Footer ---
const Footer = () => (
  <footer className="py-20 border-t border-white/5 bg-zinc-950">
    <div className="container mx-auto px-6">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 lg:col-span-2">
          <ScrollLink to="hero" smooth={true} className="flex items-center gap-2 cursor-pointer mb-6">
            <div className="w-10 h-10 bg-neon rounded-lg flex items-center justify-center">
              <Dumbbell className="text-black w-6 h-6" />
            </div>
            <span className="font-display text-2xl font-black tracking-tighter uppercase italic uppercase leading-none">
              Addiction<span className="text-neon">Gym</span>
            </span>
          </ScrollLink>
          <p className="text-zinc-500 max-w-sm mb-8 leading-relaxed">
            The premium fitness destination in Bihar Sharif. Dedicated to providing state-of-the-art 
            facilities and expert coaching for all fitness Enthusiasts.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:text-neon hover:border-neon transition-all">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:text-neon hover:border-neon transition-all">
              <Facebook size={18} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6">Quick Links</h4>
          <ul className="space-y-4">
            <li><ScrollLink to="about" smooth={true} className="text-zinc-500 hover:text-white cursor-pointer transition-colors">About Us</ScrollLink></li>
            <li><ScrollLink to="services" smooth={true} className="text-zinc-500 hover:text-white cursor-pointer transition-colors">Our Services</ScrollLink></li>
            <li><ScrollLink to="plans" smooth={true} className="text-zinc-500 hover:text-white cursor-pointer transition-colors">Pricing</ScrollLink></li>
            <li><ScrollLink to="gallery" smooth={true} className="text-zinc-500 hover:text-white cursor-pointer transition-colors">Gallery</ScrollLink></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6">Operating Hours</h4>
          <ul className="space-y-4 text-zinc-500 text-sm">
            <li className="flex justify-between"><span>Mon - Sat</span> <span className="text-white">5:00 AM - 10:00 PM</span></li>
            <li className="flex justify-between"><span>Sunday</span> <span className="text-white font-bold text-neon">CLOSED</span></li>
          </ul>
        </div>
      </div>

      <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-zinc-600 text-sm">
          © {new Date().getFullYear()} {GYM_NAME}. All rights reserved.
        </p>
        <p className="text-zinc-600 text-sm flex items-center gap-1">
          Designed for Excellence <ExternalLink size={14} />
        </p>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <main className="font-sans">
      {/* SEO Schema */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FitnessCenter",
          "name": GYM_NAME,
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Radha Krishna Market, Garhpar",
            "addressLocality": "Bihar Sharif",
            "addressRegion": "Bihar",
            "postalCode": "803101",
            "addressCountry": "IN"
          },
          "telephone": GYM_PHONE,
          "priceRange": "₹₹",
          "openingHoursSpecification": [
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
              "opens": "05:00",
              "closes": "22:00"
            }
          ]
        })}
      </script>

      <Navbar />
      <Hero />
      <About />
      <Founder />
      <Services />
      <Plans />
      <Trainers />
      <Gallery />
      <Reviews />
      <Contact />
      <Footer />
    </main>
  );
}
