import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useInView, useSpring } from 'framer-motion';
import { 
  Coffee, 
  Tv, 
  BookOpen, 
  Gamepad2, 
  MapPin, 
  Phone, 
  Instagram, 
  Mail, 
  Clock, 
  Menu, 
  X, 
  ChevronDown, 
  ArrowRight,
  MonitorPlay,
  Volume2,
  VolumeX,
  Zap,
  FileText // Added icon for the PDF menu
} from 'lucide-react';

/**
 * BRAND PALETTE (Inferred from "Error in Monalisa" vibe)
 * Dark Base: #0f0f0f (Deep, almost black)
 * Primary Gold: #c5a059 (Monalisa frames/Coffee crema)
 * Glitch Cyan: #00f3ff (The "Error")
 * Glitch Magenta: #ff0055 (The "Error")
 * Muted Earth: #4a3b2a (Coffee grounds)
 */

// --- CONFIGURATION ---
const MAP_URL = "https://www.google.com/maps/place/33%C2%B030'37.3%22N+36%C2%B018'55.6%22E/@33.5103611,36.3176331,17z/data=!4m4!3m3!8m2!3d33.5103611!4d36.3154444?entry=ttu";
const MENU_PDF_LINK = "#"; // ⚠️ REPLACE THIS with your actual PDF URL (e.g., "https://example.com/menu.pdf" or "/menu.pdf")

/* --- UTILITY COMPONENTS --- */

// Glitch Text Component for the "Error" vibe
const GlitchText = ({ text, className = "", intensity = "medium" }) => {
  return (
    <div className={`relative inline-block group ${className}`}>
      <span className="relative z-10">{text}</span>
      <span className="absolute top-0 left-0 -z-10 w-full h-full text-[#ff0055] opacity-0 group-hover:opacity-70 animate-pulse translate-x-[2px]">
        {text}
      </span>
      <span className="absolute top-0 left-0 -z-10 w-full h-full text-[#00f3ff] opacity-0 group-hover:opacity-70 animate-pulse -translate-x-[2px] delay-75">
        {text}
      </span>
    </div>
  );
};

// Custom Button
const Button = ({ children, primary = true, icon: Icon, onClick }) => (
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    className={`
      relative overflow-hidden px-8 py-4 rounded-none font-bold tracking-wider uppercase flex items-center gap-3 group
      ${primary 
        ? 'bg-[#c5a059] text-black border border-[#c5a059]' 
        : 'bg-transparent text-[#c5a059] border border-[#c5a059] hover:bg-[#c5a059]/10'
      }
    `}
  >
    <span className="relative z-10 flex items-center gap-2">
      {children}
      {Icon && <Icon size={18} />}
    </span>
    {/* Glitch sweep effect */}
    <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-12" />
  </motion.button>
);

/* --- SECTIONS --- */

// 1. HERO SECTION
const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-[#0f0f0f] flex items-center justify-center">
      {/* Background Video Simulation / Parallax */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute inset-0 z-0 opacity-40"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0f0f0f]/50 to-[#0f0f0f] z-10" />
        {/* Abstract animated background - simulating coffee swirl + static noise */}
        <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2071&auto=format&fit=crop')] bg-cover bg-center filter sepia-[0.5] contrast-125 saturate-50" />
      </motion.div>

      {/* Glitch Overlay */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none mix-blend-overlay bg-[url('https://media.giphy.com/media/26tP3M3i03hoIQL6M/giphy.gif')] bg-cover" />

      <motion.div 
        style={{ opacity }}
        className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-4"
        >
          <span className="text-[#c5a059] font-mono tracking-[0.3em] text-sm md:text-base uppercase">
            Est. Damascus // 2025
          </span>
        </motion.div>

        <motion.h1 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl lg:text-9xl font-black text-white leading-tight tracking-tighter mb-6 font-sans uppercase"
        >
          Error in <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c5a059] via-[#e5c079] to-[#c5a059] relative inline-block">
            Mona<span className="italic">lisa</span>
            {/* The "Error" Artifact */}
            <span className="absolute -top-4 -right-8 text-2xl md:text-4xl text-[#00f3ff] font-mono animate-pulse opacity-80 rotate-12 bg-black px-2 border border-[#00f3ff]">
              !ERROR
            </span>
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-gray-300 text-lg md:text-2xl font-light tracking-wide max-w-2xl mb-10"
        >
          Where Coffee Meets Passion, Art, and the Game.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col md:flex-row gap-6"
        >
          {/* Updated Buttons */}
          <Button icon={FileText} onClick={() => window.open(MENU_PDF_LINK, '_blank')}>
            View Menu (PDF)
          </Button>
          <Button primary={false} icon={MapPin} onClick={() => window.open(MAP_URL, '_blank')}>
            Visit Location
          </Button>
        </motion.div>
      </motion.div>

      {/* Floating Elements */}
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="absolute bottom-20 right-10 hidden md:block opacity-20"
      >
        <Coffee size={120} color="#c5a059" />
      </motion.div>
    </section>
  );
};

// 2. ABOUT SECTION - SPLIT VIBE
const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 bg-[#141414] relative overflow-hidden">
      {/* Background Grid Line */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Image Grid */}
          <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4">
            <motion.div 
              style={{ transform: isInView ? "none" : "translateY(50px)", opacity: isInView ? 1 : 0 }}
              transition={{ duration: 0.6 }}
              className="h-64 bg-[#222] rounded-2xl overflow-hidden relative group"
            >
               <img src="/Billardp.jpg" alt="Gaming" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" />
               <div className="absolute inset-0 bg-[#00f3ff]/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity" />
               <div className="absolute bottom-4 left-4 font-bold text-white bg-black/50 px-2">MATCH DAY</div>
            </motion.div>

            <motion.div 
              style={{ transform: isInView ? "none" : "translateY(70px)", opacity: isInView ? 1 : 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="h-64 bg-[#222] rounded-2xl overflow-hidden relative group translate-y-8"
            >
               <img src="/home.jpg" alt="Study" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
               <div className="absolute inset-0 bg-[#c5a059]/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity" />
               <div className="absolute bottom-4 left-4 font-bold text-white bg-black/50 px-2">FOCUS ZONE</div>
            </motion.div>
          </div>

          {/* Text Content */}
          <motion.div 
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-[#c5a059] font-mono mb-4 flex items-center gap-2">
              <span className="w-8 h-[1px] bg-[#c5a059]"></span>
              THE DUALITY
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              A Glitch in the <br/>
              <span className="text-gray-500 line-through decoration-[#ff0055] decoration-4">Standard Café.</span>
            </h3>
            
            <p className="text-gray-400 text-lg leading-relaxed mb-6 border-l-2 border-[#00f3ff] pl-6">
              We aren't just a coffee shop. We are a carefully curated error in the matrix. 
              One side screams with the passion of <span className="text-white font-bold">Live Football</span> and billiards battles.
              The other whispers with the quiet focus of students and creators.
            </p>

            <ul className="space-y-4 mb-8">
              {[
                "Immersive Match Viewing Experience",
                "Silent Zones for Deep Work",
                "Specialty Coffee & Late Night Bites",
                "Community of Rebels & Dreamers"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-300">
                  <Zap size={16} className="text-[#c5a059]" />
                  {item}
                </li>
              ))}
            </ul>

            <Button primary={false}>Read Our Story</Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// 3. EXPERIENCE ZONES
const ExperienceCard = ({ icon: Icon, title, desc, color, img }) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="group relative h-[400px] w-full overflow-hidden rounded-xl border border-white/10 bg-[#1a1a1a]"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src={img} alt={title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-40 group-hover:opacity-60" />
        <div className={`absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent`} />
      </div>

      {/* Content */}
      <div className="absolute inset-0 z-10 flex flex-col justify-end p-8">
        <div className={`mb-4 w-12 h-12 rounded-full flex items-center justify-center bg-black/50 border border-${color} backdrop-blur-md text-${color}`}>
          <Icon size={24} color={color} />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2 uppercase tracking-wide group-hover:text-[#c5a059] transition-colors">{title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          {desc}
        </p>
        
        {/* Decorative Line */}
        <div className={`mt-4 h-1 w-0 bg-[${color}] group-hover:w-full transition-all duration-500`} style={{ backgroundColor: color }} />
      </div>
    </motion.div>
  );
};

const ExperienceZones = () => {
  const zones = [
    {
      icon: MonitorPlay,
      title: "The Arena",
      desc: "Live matches on massive 4K screens. Surround sound. The roar of the stadium, right here in Damascus.",
      color: "#00f3ff", // Cyan
      img: "home2.jpg"
    },
    {
      icon: BookOpen,
      title: "Focus Lab",
      desc: "High-speed Wi-Fi, ergonomic seating, and sound-dampened corners for when the deadline is approaching.",
      color: "#c5a059", // Gold
      img: "/into.jpg"
    },
    {
      icon: Gamepad2,
      title: "The Break",
      desc: "Billiards tables and lounge areas. Challenge a friend or make a new one over a game of pool.",
      color: "#ff0055", // Magenta
      img: "/Billardp.jpg"
    },
    {
      icon: Coffee,
      title: "The Brew",
      desc: "Artisanal brewing methods. From V60 to Syrian cardamon coffee, poured with precision.",
      color: "#ffffff",
      img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  return (
    <section className="py-24 bg-[#0f0f0f] px-6">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl font-bold text-white mb-2">CHOOSE YOUR <span className="text-[#c5a059]">MODE</span></h2>
            <p className="text-gray-400">Four distinct zones. One cohesive error.</p>
          </div>
          <div className="hidden md:block">
            <ArrowRight className="text-[#c5a059] animate-bounce-x" size={32} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {zones.map((zone, idx) => (
            <ExperienceCard key={idx} {...zone} />
          ))}
        </div>
      </div>
    </section>
  );
};

// 4. MENU PREVIEW (Marquee)
const MenuTicker = () => {
  return (
    <div className="bg-[#c5a059] py-4 overflow-hidden flex items-center">
      <motion.div 
        className="flex whitespace-nowrap text-black font-black text-2xl uppercase tracking-widest"
        animate={{ x: [0, -1000] }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
      >
        {[...Array(10)].map((_, i) => (
          <span key={i} className="mx-8 flex items-center gap-4">
            Espresso <span className="text-white">•</span> 
            Spanish Latte <span className="text-white">•</span> 
            Mojito <span className="text-white">•</span> 
            Billiards <span className="text-white">•</span> 
            Champions League <span className="text-white">•</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
};

// 5. CONTACT & FOOTER
const Footer = () => {
  return (
    <footer className="bg-[#0a0a0a] text-white pt-20 pb-10 border-t border-white/10 relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          
          {/* Brand */}
<div>
  <h2 className="text-3xl font-bold mb-6 font-mono">
    ERROR IN <br/>
    <span className="text-[#c5a059]">MONALISA</span>
  </h2>
  <p className="text-gray-400 mb-6 max-w-sm">
    An artistic rebellion in the heart of Damascus. 
    Come for the coffee, stay for the energy.
  </p>
  <div className="flex gap-4">
    {/* Instagram Button */}
    <a 
      href="https://www.instagram.com/error_cafe/" 
      target="_blank" 
      rel="noreferrer"
      className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#c5a059] hover:text-black transition-colors"
    >
      <Instagram size={20} />
    </a>

    {/* Email Button */}
    <a 
      href="mailto:kattanhany123@gmail.com" 
      className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#c5a059] hover:text-black transition-colors"
    >
      <Mail size={20} />
    </a>

    {/* Facebook Button */}
    <a 
      href="https://www.facebook.com/ERRORcafe" 
      target="_blank" 
      rel="noreferrer"
      className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#c5a059] hover:text-black transition-colors"
    >
      {/* استخدم أي أيقونة مناسبة للفيسبوك */}
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M22 12c0-5.522-4.478-10-10-10S2 6.478 2 12c0 5.012 3.656 9.163 8.438 9.879v-6.987h-2.54v-2.892h2.54V9.797c0-2.507 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.464h-1.26c-1.243 0-1.63.771-1.63 1.562v1.875h2.773l-.443 2.892h-2.33v6.987C18.344 21.163 22 17.012 22 12z"/>
      </svg>
    </a>
  </div>
</div>

{/* Contact Info */}
<div>
  <h3 className="text-lg font-bold text-[#c5a059] mb-6 tracking-widest uppercase">Contact</h3>
  <ul className="space-y-4">
    <li className="flex items-start gap-4 text-gray-300">
      <MapPin className="text-[#00f3ff] mt-1 shrink-0" size={18} />
      <span>G868+45W, Damascus, Syria</span>
    </li>
    <li className="flex items-center gap-4 text-gray-300">
      <Phone className="text-[#00f3ff] shrink-0" size={18} />
      <span>0940 011 179</span>
    </li>
    <li className="flex items-center gap-4 text-gray-300">
      <Mail className="text-[#00f3ff] shrink-0" size={18} />
      <span>kattanhany123@gmail.com</span>
    </li>
  </ul>
</div>


          {/* Map Embed (Placeholder visual) */}
          <div className="bg-[#222] rounded-xl overflow-hidden h-48 relative group">
             {/* Simulating Map */}
             <img 
               src="https://media.wired.com/photos/59269cd37034dc5f91bec0f1/master/pass/GoogleMapTA.jpg" 
               alt="Map" 
               className="w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 transition-all duration-500" 
             />
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="bg-[#c5a059] p-2 rounded-full shadow-lg shadow-[#c5a059]/50 animate-bounce">
                  <MapPin size={24} color="black" />
                </div>
             </div>
             {/* Updated Map Link */}
             <a 
               href={MAP_URL}
               target="_blank"
               rel="noreferrer"
               className="absolute inset-0 z-20"
             />
          </div>

        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
          <p>© 2025 Error in Monalisa Coffee. All rights reserved.</p>
          <p className="mt-2 md:mt-0 font-mono">Designed for the bold.</p>
        </div>
      </div>
    </footer>
  );
};

/* --- MAIN APP --- */

const App = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Preloader Effect
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="h-screen bg-black flex items-center justify-center flex-col">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="w-16 h-16 border-t-4 border-[#c5a059] border-r-4 border-[#00f3ff] rounded-full mb-8"
        />
        <h1 className="text-white font-mono tracking-[0.5em] animate-pulse">LOADING ERROR...</h1>
      </div>
    );
  }

  return (
    <div className="bg-[#0f0f0f] min-h-screen text-white font-sans selection:bg-[#c5a059] selection:text-black">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center mix-blend-difference text-white">
        <div className="text-xl font-bold font-mono tracking-tighter">
          ERROR<span className="text-[#c5a059]">.</span>MONALISA
        </div>
        <button onClick={() => setIsNavOpen(true)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <Menu size={24} />
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isNavOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 20 }}
            className="fixed inset-0 z-[60] bg-[#c5a059] flex flex-col justify-center items-center"
          >
            <button onClick={() => setIsNavOpen(false)} className="absolute top-6 right-6 p-2 bg-black/10 rounded-full hover:rotate-90 transition-transform">
              <X size={32} className="text-black" />
            </button>
            <ul className="text-center space-y-8">
              {/* Updated Nav Items to include functional Menu link */}
              <motion.li 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <a href="#" className="text-4xl md:text-6xl font-black text-black hover:text-white transition-colors uppercase italic" onClick={() => setIsNavOpen(false)}>
                    Home
                  </a>
              </motion.li>
              
              <motion.li 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <button className="text-4xl md:text-6xl font-black text-black hover:text-white transition-colors uppercase italic" onClick={() => { window.open(MENU_PDF_LINK, '_blank'); setIsNavOpen(false); }}>
                    Menu (PDF)
                  </button>
              </motion.li>

              <motion.li 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <a href={MAP_URL} target="_blank" rel="noreferrer" className="text-4xl md:text-6xl font-black text-black hover:text-white transition-colors uppercase italic" onClick={() => setIsNavOpen(false)}>
                    Location
                  </a>
              </motion.li>

               <motion.li 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <a href="tel:0940011179" className="text-4xl md:text-6xl font-black text-black hover:text-white transition-colors uppercase italic" onClick={() => setIsNavOpen(false)}>
                    Contact
                  </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <Hero />
        <MenuTicker />
        <About />
        <ExperienceZones />
        <Footer />
      </main>

      {/* Floating Action Button (WhatsApp/Phone) */}
      <a 
        href="tel:0940011179"
        className="fixed bottom-6 right-6 z-40 bg-[#00f3ff] w-14 h-14 rounded-full flex items-center justify-center text-black shadow-lg shadow-[#00f3ff]/40 hover:scale-110 transition-transform animate-pulse"
      >
        <Phone size={24} fill="currentColor" />
      </a>

    </div>
  );
};

export default App;