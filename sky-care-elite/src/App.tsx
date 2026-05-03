import { 
  Menu, 
  MapPin, 
  Star, 
  ArrowRight, 
  ShieldCheck, 
  Home, 
  Zap, 
  Microscope, 
  FileText, 
  CheckCircle2, 
  PhoneCall,
  Medal,
  Clock,
  X,
  Quote,
  Activity,
  HeartPulse,
  AtSign,
  User,
  Calendar,
  Phone
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';

// --- Shared Components ---

function Button({ children, variant = 'primary', className = '', ...props }: any) {
  const baseStyle = "inline-flex items-center justify-center font-semibold rounded-full transition-all duration-300 px-6 py-3 text-[15px]";
  const variants = {
    primary: "bg-primary text-white hover:bg-primary-container shadow-md hover:shadow-lg hover:-translate-y-0.5",
    secondary: "bg-secondary text-white hover:bg-[#0369a1] shadow-md hover:shadow-lg hover:-translate-y-0.5",
    accent: "bg-tertiary text-white hover:bg-[#0284c7] shadow-md hover:shadow-lg hover:-translate-y-0.5",
    outline: "border-2 border-primary text-primary hover:bg-primary hover:text-white",
    ghost: "text-primary hover:bg-primary/5"
  };
  
  return (
    <button className={`${baseStyle} ${variants[variant as keyof typeof variants]} ${className}`} {...props}>
      {children}
    </button>
  );
}

function Section({ children, className = '', dark = false, bg = 'surface', ...props }: any) {
  const bgClasses = {
    surface: 'bg-surface',
    white: 'bg-white',
    dark: 'bg-primary text-white'
  }
  return (
    <section className={`py-16 md:py-24 px-4 md:px-8 ${dark ? bgClasses.dark : bgClasses[bg as keyof typeof bgClasses]} ${className}`} {...props}>
      <div className="max-w-[1200px] mx-auto">
        {children}
      </div>
    </section>
  );
}

// --- Page Sections ---

function Sidebar({ isOpen, onClose, onBookClick }: { isOpen: boolean, onClose: () => void, onBookClick: () => void }) {
  const menuVariants = {
    closed: { x: "-100%", transition: { type: "tween", duration: 0.3 } },
    open: { x: 0, transition: { type: "tween", duration: 0.3, staggerChildren: 0.1, delayChildren: 0.1 } }
  };

  const itemVariants = {
    closed: { x: -20, opacity: 0 },
    open: { x: 0, opacity: 1 }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-primary/40 backdrop-blur-sm z-[100]"
            onClick={onClose}
          />
          <motion.div 
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed top-0 left-0 bottom-0 w-[280px] md:w-[320px] bg-primary text-white z-[101] shadow-2xl p-8 flex flex-col"
          >
            <div className="flex justify-between items-center mb-12">
              <h2 className="font-display font-bold text-xl">Menu</h2>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <nav className="flex flex-col gap-2 flex-grow">
              {[
                { label: 'Home', id: 'home' },
                { label: 'About Us', id: 'about' },
                { label: 'Services', id: 'services' },
                { label: 'Packages', id: 'services' },
                { label: 'Testimonials', id: 'testimonials' },
                { label: 'Contact', id: 'contact' }
              ].map((item) => (
                <motion.button 
                  key={item.label}
                  variants={itemVariants}
                  onClick={() => {
                    document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                    onClose();
                  }}
                  className="font-display text-lg py-3 px-4 rounded-xl hover:bg-white/10 transition-colors text-left"
                >
                  {item.label}
                </motion.button>
              ))}
            </nav>
            
            <motion.div variants={itemVariants} className="pt-8 flex flex-col gap-4">
              <Button variant="secondary" className="w-full" onClick={() => { onBookClick(); onClose(); }}>Book Appointment</Button>
              <div className="flex items-center gap-3 text-sm text-white/70 px-4">
                <PhoneCall className="w-4 h-4" />
                <span>+91 98765 43210</span>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function Navbar({ onBookClick }: { onBookClick: () => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-[1200px] mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-4 border border-border/50 bg-white/50 backdrop-blur-sm px-2 py-1.5 rounded-full">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 bg-primary text-white hover:bg-primary-container rounded-full transition-colors flex items-center gap-2"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
          
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <h1 onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })} className={`font-display font-bold text-xl md:text-2xl transition-colors cursor-pointer ${isScrolled ? 'text-primary' : 'text-primary'}`}>
              Sky Care Micro
            </h1>
          </div>

          <Button onClick={onBookClick} className="hidden sm:flex text-sm py-2.5 px-6" variant="primary">
            Book Now
          </Button>
        </div>
      </header>
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} onBookClick={onBookClick} />
    </>
  );
}

function Hero({ onBookClick }: { onBookClick: () => void }) {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1631549916768-4119b2e5f926?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
          alt="Modern Laboratory" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-transparent"></div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 md:px-8 relative z-10 w-full text-white">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl space-y-8"
        >
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full py-2 px-5 border border-white/20">
            <div className="flex text-tertiary">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current drop-shadow" />
              ))}
            </div>
            <span className="text-sm font-semibold tracking-wide">4.9/5 <span className="font-normal opacity-80">from 103+ Reviews</span></span>
          </div>

          <h2 className="font-display text-5xl md:text-7xl font-bold leading-tight drop-shadow-lg">
            Clinical Precision,<br/>
            <span className="text-secondary tracking-tight">Premium Care</span>
          </h2>

          <p className="text-lg md:text-xl text-white/90 leading-relaxed font-sans max-w-xl">
            Professional Diagnostic & Laboratory Services with Free Home Sample Collection. Experience precision testing trusted by thousands.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button onClick={onBookClick} variant="secondary" className="w-full sm:w-auto gap-2 py-4 px-8 text-base shadow-[0_0_20px_rgba(2,132,199,0.4)]">
              Book Appointment <ArrowRight className="w-5 h-5" />
            </Button>
            <Button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} className="w-full sm:w-auto bg-white/10 backdrop-blur border border-white/30 text-white hover:bg-white/20 py-4 px-8 text-base">
              Explore Services
            </Button>
          </div>

          <div className="flex flex-wrap gap-4 pt-6">
            {[
              { icon: ShieldCheck, label: "MSME Certified" },
              { icon: Home, label: "Home Collection" },
              { icon: Zap, label: "Fast Reports" }
            ].map((badge, idx) => (
              <div key={idx} className="inline-flex items-center gap-2 text-sm font-medium">
                <div className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center">
                  <badge.icon className="w-3.5 h-3.5 text-secondary" />
                </div>
                {badge.label}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Counter component for stats
function AnimatedCounter({ value, label }: { value: string, label: string }) {
  return (
    <div className="flex flex-col items-center justify-center text-center p-6 lg:p-8">
      <div className="font-display text-4xl md:text-5xl font-bold text-primary mb-2">
        {value}
      </div>
      <div className="text-sm font-bold tracking-widest text-text-muted uppercase">
        {label}
      </div>
    </div>
  );
}

function StatsStrip() {
  return (
    <div className="bg-white border-b border-border shadow-sm relative z-20 -mt-8 mx-4 md:mx-auto max-w-[1000px] rounded-2xl overflow-hidden">
      <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-border">
        <AnimatedCounter value="103+" label="Satisfied Clients" />
        <AnimatedCounter value="15+" label="Expert Doctors" />
        <AnimatedCounter value="10k+" label="Tests Done" />
        <AnimatedCounter value="24/7" label="Report Access" />
      </div>
    </div>
  );
}

function Benefits() {
  const benefits = [
    {
      icon: Home,
      title: "Free Home Collection",
      desc: "Get your samples collected from the comfort of your home by our certified phlebotomists at zero additional cost."
    },
    {
      icon: Microscope,
      title: "100% Accurate Results",
      desc: "Utilizing state-of-the-art automated equipment to ensure the highest standards of diagnostic precision for every test."
    },
    {
      icon: Clock,
      title: "Quick Report Delivery",
      desc: "Digital reports delivered straight to your WhatsApp and Email within hours of sample processing."
    }
  ];

  return (
    <Section bg="surface">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 text-primary">Key Benefits</h2>
        <p className="text-text-muted text-lg">We combine advanced technology with human-centric care to deliver the most reliable diagnostic experience.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {benefits.map((benefit, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-8 rounded-2xl shadow-premium group hover:-translate-y-2 transition-transform duration-300 border border-border/50"
          >
            <div className="w-16 h-16 rounded-2xl bg-surface flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
              <benefit.icon className="w-8 h-8" />
            </div>
            <h3 className="font-display text-xl font-bold mb-3 text-primary">{benefit.title}</h3>
            <p className="text-text-muted leading-relaxed">{benefit.desc}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function Services({ onBookClick }: { onBookClick: () => void }) {
  const services = [
    { title: "Complete Blood Count", desc: "Essential health screening for overall wellness and detecting various disorders.", icon: Activity, popular: true },
    { title: "Lipid Profile", desc: "Comprehensive cholesterol testing to assess cardiovascular health.", icon: HeartPulse },
    { title: "Thyroid Profile", desc: "Detailed analysis of T3, T4, and TSH levels for thyroid function.", icon: Microscope },
    { title: "Liver Function Test", desc: "Panel of tests to determine health and function of the liver.", icon: FileText },
    { title: "Diabetes Care", desc: "HbA1c & Fasting blood sugar tests for effective diabetes management.", icon: Zap },
    { title: "Master Health Checkup", desc: "Full body evaluation including 60+ parameters for preventive care.", icon: ShieldCheck, popular: true },
  ];

  return (
    <Section bg="white" id="services">
       <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div className="max-w-xl">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-primary">Premium Services</h2>
          <p className="text-text-muted text-lg">Comprehensive diagnostic solutions tailored for accurate insights into your health.</p>
        </div>
        <Button variant="outline" className="shrink-0">View All Packages</Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.05 }}
            className="group p-6 md:p-8 rounded-2xl border border-border bg-surface hover:bg-white hover:shadow-premium hover:-translate-y-2 transition-all duration-300 relative overflow-hidden flex flex-col"
          >
            {service.popular && (
              <div className="absolute top-5 right-5 bg-tertiary text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-sm z-10">
                Most Popular
              </div>
            )}
            <div className="w-14 h-14 rounded-xl bg-primary/5 flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
              <service.icon className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-xl mb-3 text-primary">{service.title}</h3>
            <p className="text-text-muted text-sm leading-relaxed mb-8 flex-grow">{service.desc}</p>
            <div className="mt-auto pt-5 border-t border-border/60 group-hover:border-border transition-colors duration-300 flex items-center justify-between">
               <button onClick={onBookClick} className="font-semibold text-primary flex items-center gap-2 text-sm uppercase tracking-wide group-hover:text-secondary transition-colors duration-300">
                 Book Test <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
               </button>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function Facility({ onBookClick }: { onBookClick: () => void }) {
  return (
    <Section bg="surface" id="about" className="overflow-hidden">
      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
        <div className="flex-1 w-full relative">
          <div className="absolute inset-0 bg-secondary/10 -translate-x-4 translate-y-4 rounded-3xl -z-10"></div>
          <div className="rounded-3xl overflow-hidden shadow-xl relative aspect-[4/3] group">
            <img 
              src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
              alt="Advanced Laboratory Equipment" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 lg:-right-12 bg-white p-6 rounded-2xl shadow-premium border border-border flex items-center gap-4">
             <div className="w-12 h-12 rounded-full bg-tertiary/20 flex items-center justify-center text-tertiary">
               <ShieldCheck className="w-6 h-6" />
             </div>
             <div>
               <div className="font-display font-bold text-xl leading-none mb-1">ISO 9001</div>
               <div className="text-sm font-medium text-text-muted">Certified Lab</div>
             </div>
          </div>
        </div>

        <div className="flex-1 space-y-6">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary">State-of-the-Art Infrastructure</h2>
          <p className="text-text-muted text-lg leading-relaxed">
            Our facilities are equipped with the latest automated analyzers from leading global manufacturers. 
            We maintain stringent quality control protocols to ensure every result is precise and reliable.
          </p>
          <ul className="space-y-4 pt-2">
            {[
              "Fully automated biochemistry & hematology",
              "Advanced immunoassay platforms",
              "Barcode driven sample tracking system",
              "Bi-directional LIS integration for zero errors"
            ].map((item, idx) => (
               <li key={idx} className="flex items-start gap-3">
                 <CheckCircle2 className="w-6 h-6 text-secondary shrink-0" />
                 <span className="font-medium text-text-main">{item}</span>
               </li>
            ))}
          </ul>
          <div className="pt-4">
             <Button variant="primary" onClick={onBookClick}>Book Home Collection</Button>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Testimonials() {
  const reviews = [
    {
      name: "Rajesh Kumar",
      test: "Blood Test & ECG",
      quote: "Extremely professional service. The home collection was on time, and the phlebotomist was very skilled. Got my reports on WhatsApp the very next morning. Highly recommended!"
    },
    {
      name: "Priya Sharma",
      test: "Full Body Checkup",
      quote: "The Master Health Checkup is very comprehensive and affordable. The staff at the Kannampalayam branch were helpful and explained everything clearly. Truly premium experience."
    }
  ];

  return (
    <Section bg="white" id="testimonials" className="relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-surface rounded-l-3xl -z-10 hidden lg:block"></div>
      
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-primary">Patient Stories</h2>
        <p className="text-text-muted text-lg">Real experiences from our community of health-conscious individuals.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {reviews.map((review, idx) => (
          <motion.div 
            key={idx} 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 md:p-10 rounded-2xl shadow-premium border border-border/60 relative"
          >
            <div className="absolute -top-5 right-8 w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-white shadow-lg">
              <Quote className="w-5 h-5 fill-current" />
            </div>
            
            <p className="text-text-main text-lg italic leading-relaxed mb-8">
              "{review.quote}"
            </p>
            
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-primary-container flex items-center justify-center text-white font-display font-bold text-lg">
                {review.name.charAt(0)}
              </div>
              <div>
                <h4 className="font-bold text-primary font-display">{review.name}</h4>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-text-muted">{review.test}</span>
                  <div className="w-1 h-1 rounded-full bg-border"></div>
                  <div className="flex text-tertiary">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <Section bg="surface" id="contact">
      <div className="bg-white rounded-3xl shadow-premium overflow-hidden border border-border flex flex-col lg:flex-row">
        
        {/* Contact Info (Left) */}
        <div className="bg-primary text-white p-10 md:p-16 lg:w-1/3 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          
          <div className="relative z-10 space-y-12">
            <div>
              <h3 className="font-display text-3xl font-bold mb-4">Get in Touch</h3>
              <p className="text-white/80">We're here to help you value your health. Reach out to us for home collections or inquiries.</p>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-secondary shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold mb-1">Ondipudur Branch</h4>
                  <p className="text-white/70 text-sm leading-relaxed">123 Health Ave, Coimbatore, Tamil Nadu 641016</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <PhoneCall className="w-6 h-6 text-secondary shrink-0" />
                <div>
                  <h4 className="font-bold mb-1">Phone</h4>
                  <p className="text-white/70 text-sm">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Clock className="w-6 h-6 text-secondary shrink-0" />
                <div>
                  <h4 className="font-bold mb-1">Working Hours</h4>
                  <p className="text-white/70 text-sm">Mon - Sun: 7:00 AM - 9:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form (Right) */}
        <div className="p-10 md:p-16 lg:w-2/3">
          <h3 className="font-display text-2xl font-bold text-primary mb-8">Book Home Collection</h3>
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-text-main">Full Name</label>
                <input type="text" className="w-full p-4 rounded-xl border border-border bg-surface focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-text-main">Phone Number</label>
                <input type="tel" className="w-full p-4 rounded-xl border border-border bg-surface focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" placeholder="+91 98765 43210" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-semibold text-text-main">Select Service</label>
              <select className="w-full p-4 rounded-xl border border-border bg-surface focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none">
                <option>Complete Blood Count</option>
                <option>Master Health Checkup</option>
                <option>Lipid Profile</option>
                <option>Other / Not Sure</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-text-main">Address / Notes</label>
              <textarea rows={4} className="w-full p-4 rounded-xl border border-border bg-surface focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none" placeholder="Provide your address for home collection..."></textarea>
            </div>

            <Button variant="primary" className="w-full py-4 text-base">Submit Request</Button>
          </form>
        </div>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#050c17] text-white pt-20 pb-10 px-4 md:px-8 border-t-[8px] border-secondary">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="lg:col-span-2 space-y-6 pr-8">
            <h3 className="font-display font-bold text-3xl">Sky Care Micro Labs</h3>
            <p className="text-white/60 leading-relaxed max-w-md">
              Leading diagnostic lab in the region providing accurate medical reports with premium care and cutting-edge technology. Certified and trusted by thousands.
            </p>
            <div className="flex gap-4 pt-4">
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-secondary hover:border-secondary transition-all cursor-pointer">
                <Medal className="w-5 h-5" />
              </div>
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-secondary hover:border-secondary transition-all cursor-pointer">
                <AtSign className="w-5 h-5" />
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6 border-b border-white/10 pb-4 inline-block">Quick Links</h4>
            <ul className="space-y-4">
              {[
                { label: 'Home', id: 'home' },
                { label: 'About Us', id: 'about' },
                { label: 'Services', id: 'services' },
                { label: 'Packages', id: 'services' },
                { label: 'Contact Us', id: 'contact' }
              ].map((link) => (
                <li key={link.label}>
                  <button onClick={() => document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' })} className="flex items-center text-white/60 hover:text-white transition-colors relative group w-fit">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6 border-b border-white/10 pb-4 inline-block">Our Services</h4>
            <ul className="space-y-4">
              {['Master Health Checkup', 'Blood Tests', 'ECG Services', 'Urine Routine', 'Thyroid Profile'].map((link) => (
                <li key={link}>
                  <button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} className="flex items-center text-white/60 hover:text-white transition-colors relative group w-fit text-left">
                     <span className="w-1.5 h-1.5 rounded-full bg-secondary mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/40">
          <p>&copy; {new Date().getFullYear()} Sky Care Micro Labs. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Floating Action Button
function FAB() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
       <button onClick={() => window.open('https://wa.me/919876543210', '_blank')} className="w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg shadow-black/10 flex items-center justify-center hover:scale-110 active:scale-95 transition-all">
         {/* Simple WhatsApp-like icon using Lucide Phone */}
        <PhoneCall className="w-6 h-6" />
      </button>
    </div>
  );
}

function BookingModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 md:p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-primary/60 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
          >
            {/* Left side: Information/Branding */}
            <div className="hidden md:flex flex-col justify-between w-1/3 bg-primary text-white p-10 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
               <div className="relative z-10">
                 <h3 className="font-display text-2xl font-bold mb-4">Book Your Home Collection</h3>
                 <p className="text-white/80 leading-relaxed text-sm">Experience premium healthcare at your doorstep. Our certified phlebotomists ensure a safe and hygienic sample collection process.</p>
               </div>
               
               <div className="relative z-10 space-y-4">
                 <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"><CheckCircle2 className="w-4 h-4 text-secondary"/></div>
                   <span className="text-sm">Verified Professionals</span>
                 </div>
                 <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"><CheckCircle2 className="w-4 h-4 text-secondary"/></div>
                   <span className="text-sm">100% Accurate Reports</span>
                 </div>
                 <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"><CheckCircle2 className="w-4 h-4 text-secondary"/></div>
                   <span className="text-sm">Safe & Hygienic</span>
                 </div>
               </div>
            </div>

            {/* Right side: Form */}
            <div className="w-full md:w-2/3 p-6 md:p-10 overflow-y-auto">
              <div className="flex justify-between items-center mb-8">
                <h2 className="font-display text-2xl font-bold text-primary md:hidden">Book Appointment</h2>
                <h2 className="font-display text-2xl font-bold text-primary hidden md:block">Patient Details</h2>
                <button onClick={onClose} className="p-2 bg-surface hover:bg-surface-variant rounded-full transition-colors text-text-muted">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Booking successful! We will contact you shortly.'); onClose(); }}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-text-main flex items-center gap-2">
                       <User className="w-4 h-4 text-secondary" /> Full Name
                    </label>
                    <input required type="text" className="w-full p-3.5 rounded-xl border border-border bg-surface focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" placeholder="Enter patient name" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-text-main flex items-center gap-2">
                       <Phone className="w-4 h-4 text-secondary" /> Phone Number
                    </label>
                    <input required type="tel" className="w-full p-3.5 rounded-xl border border-border bg-surface focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" placeholder="+91 98765 43210" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-text-main flex items-center gap-2">
                       <Activity className="w-4 h-4 text-secondary" /> Test / Package
                    </label>
                    <select required className="w-full p-3.5 rounded-xl border border-border bg-surface focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none cursor-pointer">
                      <option value="">Select a test</option>
                      <option value="cbc">Complete Blood Count</option>
                      <option value="mhc">Master Health Checkup</option>
                      <option value="lipid">Lipid Profile</option>
                      <option value="thyroid">Thyroid Profile</option>
                      <option value="other">Other / Not Sure</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-text-main flex items-center gap-2">
                       <Calendar className="w-4 h-4 text-secondary" /> Preferred Date
                    </label>
                    <input required type="date" className="w-full p-3.5 rounded-xl border border-border bg-surface focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-text-muted cursor-pointer" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-text-main flex items-center gap-2">
                     <MapPin className="w-4 h-4 text-secondary" /> Collection Address
                  </label>
                  <textarea required rows={3} className="w-full p-3.5 rounded-xl border border-border bg-surface focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none" placeholder="Enter complete address with landmark..."></textarea>
                </div>

                <div className="pt-4 border-t border-border flex flex-col sm:flex-row justify-end gap-3">
                  <Button type="button" variant="ghost" onClick={onClose} className="px-6 py-3.5 w-full sm:w-auto">Cancel</Button>
                  <Button type="submit" variant="primary" className="px-8 py-3.5 w-full sm:w-auto shadow-premium">Confirm Booking</Button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const handleBookClick = () => setIsBookingOpen(true);

  return (
    <div className="font-sans text-text-main bg-surface min-h-screen selection:bg-secondary/20 selection:text-primary">
      <Navbar onBookClick={handleBookClick} />
      <main>
        <Hero onBookClick={handleBookClick} />
        <StatsStrip />
        <Benefits />
        <Services onBookClick={handleBookClick} />
        <Facility onBookClick={handleBookClick} />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FAB />
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </div>
  );
}

