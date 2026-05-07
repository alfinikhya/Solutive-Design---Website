/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { 
  Search, 
  Bell, 
  Menu, 
  Home, 
  Briefcase, 
  ShoppingBag, 
  MessageCircle,
  PenTool,
  Image as LucideImage,
  Flag,
  BookOpen,
  Package,
  Shirt,
  Users,
  CreditCard,
  RefreshCw,
  Clock,
  Check,
  Upload,
  Send,
  Trash2,
  Edit,
  ExternalLink,
  Instagram as InstagramIcon,
  Plus,
  Settings,
  User,
  X,
  CheckCircle,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Layout,
  Moon,
  Sun,
  Music
} from 'lucide-react';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

const MySwal = withReactContent(Swal);

// --- Types ---
interface MenuItem {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
}

interface BannerItem {
  id: number;
  image: string;
  title: string;
  url?: string;
}

interface Order {
  id: string;
  itemName: string;
  timestamp: string;
  status: 'pending' | 'accepted' | 'completed';
  formData: {
    namaUsaha: string;
    jenisUsaha: string;
    jenisDesain?: string;
    konsep: string;
    slogan: string;
    warna: string;
    ukuran: string;
  };
  refImage?: string;
}

interface PortfolioItem {
  id: string;
  name: string;
  detail: string;
  image: string;
  category: string;
}

interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  orderId?: string;
}

// --- Mock Data ---
const MENU_ITEMS: MenuItem[] = [
  { id: 'logo', name: 'Logo', icon: <PenTool size={28} />, color: '#3b82f6' }, // Neon Blue
  { id: 'poster', name: 'Poster', icon: <LucideImage size={28} />, color: '#a855f7' }, // Neon Purple
  { id: 'banner', name: 'Banner', icon: <Flag size={28} />, color: '#10b981' }, // Neon Green
  { id: 'price', name: 'Pricelist', icon: <BookOpen size={28} />, color: '#f59e0b' }, // Neon Amber
  { id: 'pack', name: 'Packaging', icon: <Package size={28} />, color: '#ec4899' }, // Neon Pink
  { id: 'tshirt', name: 'T Shirt', icon: <Shirt size={28} />, color: '#06b6d4' }, // Neon Cyan
];

const BANNERS: BannerItem[] = [
  { id: 1, image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800&h=400', title: 'Summer Sale 50% Off', url: 'https://www.instagram.com/solutive.design/' },
  { id: 2, image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=800&h=400', title: 'Explore New Horizons', url: 'https://www.behance.net/alfinikhyaul' },
  { id: 3, image: 'https://images.unsplash.com/photo-1493246507139-91e8bef99c1a?auto=format&fit=crop&q=80&w=800&h=400', title: 'Luxury Travel Deals', url: 'https://id.pinterest.com/solutivedesignofficial/' },
];

// --- Components ---

const LoadingOverlay = ({ isDark }: { isDark: boolean }) => {
  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center ${isDark ? 'bg-slate-950' : 'bg-white'}`}
    >
      <div className="relative">
        {/* Outer Glow */}
        <div className="absolute inset-0 bg-blue-500/20 blur-[40px] rounded-full animate-pulse" />
        
        {/* Animated Loader */}
        <div className="relative w-24 h-24 flex items-center justify-center">
          <motion.div 
            animate={{ 
              rotate: 360,
              borderRadius: ["30%", "50%", "30%"]
            }}
            transition={{ 
              rotate: { duration: 3, repeat: Infinity, ease: "linear" },
              borderRadius: { duration: 2, repeat: Infinity, ease: "easeInOut" }
            }}
            className="absolute inset-0 border-2 border-slate-900/10 dark:border-blue-400/30"
          />
          <motion.div 
            animate={{ 
              rotate: -360,
              borderRadius: ["50%", "30%", "50%"]
            }}
            transition={{ 
              rotate: { duration: 4, repeat: Infinity, ease: "linear" },
              borderRadius: { duration: 2, repeat: Infinity, ease: "easeInOut" }
            }}
            className="absolute inset-2 border-2 border-slate-900/20 dark:border-blue-400/50"
          />
          <motion.div
            initial={{ scale: 0.8, opacity: 0.5 }}
            animate={{ scale: [0.8, 1.1, 0.8], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 w-12 h-12 bg-slate-900 dark:bg-white rounded-2xl flex items-center justify-center text-white dark:text-slate-950 shadow-lg shadow-black/10 transition-colors"
          >
            <div className="text-xl font-black">S</div>
          </motion.div>
        </div>
      </div>
      
      <div className="mt-8 flex flex-col items-center gap-2">
        <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.4em] animate-pulse">Initializing</span>
        <div className="h-1 w-32 bg-slate-50 dark:bg-white/5 rounded-full overflow-hidden">
          <motion.div 
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-full bg-slate-900 dark:bg-blue-500"
          />
        </div>
      </div>
    </motion.div>
  );
};

const Header = ({ isDark, setIsDark, appLogo }: { isDark: boolean, setIsDark: (val: boolean) => void, appLogo: string }) => {
  const container = useRef<HTMLDivElement>(null);
  const [currentHour, setCurrentHour] = useState(new Date().getHours());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHour(new Date().getHours());
    }, 60000); // Update every minute
    return () => clearInterval(timer);
  }, []);

  // Determine time of day theme
  const getTimeTheme = () => {
    if (currentHour >= 5 && currentHour < 7) return 'dawn';
    if (currentHour >= 7 && currentHour < 17) return 'day';
    if (currentHour >= 17 && currentHour < 19) return 'dusk';
    return 'night';
  };

  const theme = getTimeTheme();

  const getThemeStyles = () => {
    switch(theme) {
      case 'dawn':
        return isDark 
          ? "from-slate-950 via-orange-900/20 to-slate-950 border-orange-500/10" 
          : "from-orange-50 via-rose-50 to-white border-orange-100";
      case 'day':
        return isDark 
          ? "from-slate-950 via-blue-900/20 to-slate-950 border-blue-500/10" 
          : "from-blue-50 via-cyan-50 to-white border-blue-100";
      case 'dusk':
        return isDark 
          ? "from-slate-950 via-purple-900/20 to-slate-950 border-purple-500/10" 
          : "from-purple-50 via-orange-50 to-white border-purple-100";
      case 'night':
      default:
        return isDark 
          ? "from-slate-950 via-blue-950 to-slate-950 border-white/5" 
          : "from-white via-blue-50 to-white border-slate-100";
    }
  };

  useGSAP(() => {
    const sparkles = gsap.utils.toArray('.sparkle');
    sparkles.forEach((sparkle) => {
      gsap.to(sparkle as Element, {
        y: -20,
        opacity: 0.6,
        scale: 1.2,
        duration: 2 + Math.random() * 2,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
        delay: Math.random() * 2
      });
    });
  }, { scope: container });

  return (
    <div 
      ref={container} 
      className={`relative pt-12 pb-10 px-6 rounded-b-[40px] overflow-hidden transition-all duration-1000 border-b bg-gradient-to-br ${getThemeStyles()} ${
        isDark ? "text-white" : "text-blue-600"
      }`}
    >
      {/* Dynamic Weather Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Morning Sun / Moon Effect */}
        {theme === 'day' && (
          <motion.div 
            animate={{ 
              y: [0, -10, 0],
              filter: ["blur(40px)", "blur(60px)", "blur(40px)"]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className={`absolute top-[-10%] right-[10%] w-64 h-64 rounded-full ${isDark ? 'bg-blue-400/10' : 'bg-yellow-200/40'} blur-[40px]`} 
          />
        )}

        {(theme === 'dawn' || theme === 'dusk') && (
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className={`absolute top-[-20%] left-[20%] w-96 h-96 rounded-full ${isDark ? 'bg-orange-500/10' : 'bg-rose-200/30'} blur-[80px]`} 
          />
        )}

        {theme === 'night' && (
          <div className="absolute inset-0">
             {[...Array(20)].map((_, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: Math.random(), scale: Math.random() }}
                  animate={{ 
                    opacity: [0.2, 0.8, 0.2],
                    scale: [1, 1.2, 1]
                  }}
                  transition={{ 
                    duration: 2 + Math.random() * 3, 
                    repeat: Infinity, 
                    delay: Math.random() * 5 
                  }}
                  style={{
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                  }}
                  className={`absolute w-0.5 h-0.5 rounded-full ${isDark ? 'bg-blue-200' : 'bg-blue-400/40'}`}
                />
             ))}
          </div>
        )}

        {/* Clouds Animation for Day/Dawn/Dusk */}
        {theme !== 'night' && (
          <div className="absolute inset-0">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ x: -200 }}
                animate={{ x: 1000 }}
                transition={{ 
                  duration: 60 + i * 20, 
                  repeat: Infinity, 
                  ease: "linear",
                  delay: i * 15
                }}
                className={`absolute h-32 w-64 rounded-full blur-[60px] ${isDark ? 'bg-white/5' : 'bg-white/40'}`}
                style={{ top: `${15 + i * 15}%`, opacity: 0.3 }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Decentered Subtle Glow */}
      <div className={`absolute top-[-20%] right-[-10%] w-[60%] h-[120%] blur-[120px] rounded-full pointer-events-none transition-all duration-700 ${isDark ? 'bg-blue-500/10' : 'bg-blue-200/20'}`}></div>
      
      <div className="flex justify-between items-center mb-8 relative z-10 gap-4">
        <div className="flex items-center gap-3">
          <div className="relative cursor-pointer">
            <div className="relative w-9 h-9 flex items-center justify-center">
               <img 
                src={appLogo} 
                alt="Logo"
                className={`w-full h-full object-contain relative z-10 transition-all duration-700 ${isDark ? '' : 'brightness-0 invert-[0.3] sepia-[1] saturate-[5] hue-rotate-[190deg]'}`}
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
        <div className={`flex-1 backdrop-blur-xl rounded-2xl px-4 py-2.5 flex items-center gap-2 border shadow-sm transition-all duration-500 focus-within:shadow-md ${
          isDark 
            ? 'bg-white/5 border-white/10 focus-within:bg-white/10' 
            : 'bg-white/70 border-blue-100 focus-within:bg-white focus-within:border-blue-200'
        }`}>
          <Search size={18} className={isDark ? 'text-white/50' : 'text-blue-400'} />
          <input 
            type="text" 
            placeholder="Search designs..." 
            className={`bg-transparent border-none outline-none text-sm w-full font-medium placeholder:opacity-50 ${
              isDark ? 'text-white placeholder:text-white/50' : 'text-blue-600 placeholder:text-blue-300'
            }`}
          />
        </div>
        <div className="flex gap-2.5 ml-2">
          <motion.button 
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.1 }}
            onClick={() => setIsDark(!isDark)}
            className={`relative p-2.5 rounded-2xl border hover:shadow-lg transition-all duration-500 overflow-hidden ${
              isDark 
                ? 'text-white bg-white/10 border-white/10 shadow-blue-900/20' 
                : 'text-blue-600 bg-white border-blue-100 shadow-blue-200/20'
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={isDark ? 'sun' : 'moon'}
                initial={{ y: 20, opacity: 0, rotate: -45 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                exit={{ y: -20, opacity: 0, rotate: 45 }}
                transition={{ duration: 0.3, ease: "circOut" }}
              >
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
              </motion.div>
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      <div className="relative z-10">
        <h1 className={`text-[11px] font-black tracking-widest uppercase mb-2 transition-colors duration-700 ${isDark ? 'text-blue-400/80' : 'text-blue-400'}`}>Welcome to solutive design</h1>
        <p className={`text-3xl font-black leading-tight tracking-tight mb-2 transition-colors duration-700 ${isDark ? 'text-white' : 'text-blue-900'}`}>Let's work together.</p>
        <p className={`text-[12px] font-medium transition-colors duration-700 ${isDark ? 'text-slate-400' : 'text-blue-600/70'} tracking-wide`}>Kamu mau order desain apa?</p>
      </div>
    </div>
  );
};

interface InteractiveMenuItemProps {
  item: MenuItem;
  index: number;
  isDark: boolean;
  onSelect: (item: MenuItem) => void;
  key?: React.Key;
}

const InteractiveMenuItem = ({ item, index, isDark, onSelect }: InteractiveMenuItemProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !iconRef.current || !glowRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Center coordinates
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Movement intensity
    const moveX = (x - centerX) / 8;
    const moveY = (y - centerY) / 8;

    // Parallax effect for icon
    gsap.to(iconRef.current, {
      x: moveX,
      y: moveY,
      duration: 0.3,
      ease: "power2.out"
    });

    // Glow position
    gsap.to(glowRef.current, {
      left: x,
      top: y,
      opacity: 0.6,
      scale: 1,
      duration: 0.4,
      ease: "power2.out"
    });
  };

  const handleMouseLeave = () => {
    if (!iconRef.current || !glowRef.current) return;

    gsap.to(iconRef.current, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: "elastic.out(1, 0.5)"
    });

    gsap.to(glowRef.current, {
      opacity: 0,
      scale: 0.5,
      duration: 0.4,
      ease: "power2.in"
    });
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(item)}
      className="grid-item flex flex-col items-center gap-3 group perspective-1000 cursor-pointer"
    >
      <div 
        className="w-16 h-16 rounded-[24px] flex items-center justify-center relative active:scale-95 transition-all duration-500"
      >
        {/* Crystal Liquid Glass Base */}
        <div className="absolute inset-0 bg-white/15 dark:bg-white/[0.06] backdrop-blur-xl rounded-[24px] border border-white/60 dark:border-white/15 shadow-[0_15px_30px_rgba(0,0,0,0.08),inset_0_1px_0.5px_rgba(255,255,255,0.8)] dark:shadow-[0_20px_40px_rgba(0,0,0,0.4),inset_0_1px_0.5px_rgba(255,255,255,0.1)] transition-all duration-500 group-hover:bg-white/25 dark:group-hover:bg-white/[0.12] group-hover:scale-110" />
        
        {/* Sharp Liquid Edge Highlight */}
        <div className="absolute inset-[1.5px] rounded-[22.5px] border border-white/30 dark:border-white/10 pointer-events-none group-hover:border-white/50" />

        {/* Animated Gloss Overlay */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br from-white/40 via-transparent to-transparent rounded-[24px] pointer-events-none"></div>
        
        {/* Dynamic Glow Element */}
        <div 
          ref={glowRef}
          className="absolute w-20 h-20 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-0 blur-xl rounded-full scale-50 transition-all duration-500 group-hover:scale-100 group-hover:opacity-40"
          style={{ background: `radial-gradient(circle, ${item.color} 0%, transparent 70%)` }}
        ></div>
        
        <div 
          ref={iconRef}
          className="relative z-10 p-3.5 rounded-2xl transition-all duration-300 transform-gpu group-hover:scale-110" 
          style={{ 
            color: isDark ? item.color : '#FFFFFF',
            filter: isDark 
              ? `drop-shadow(0 0 12px ${item.color}aa)` 
              : `drop-shadow(0 0 15px ${item.color})`
          }}
        >
          {item.icon}
        </div>
      </div>
      <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400 text-center tracking-[0.1em] group-hover:text-slate-900 dark:group-hover:text-blue-300 transition-all duration-300 opacity-60 group-hover:opacity-100 group-hover:translate-y-[-2px]">
        {item.name}
      </span>
    </div>
  );
};

const ServiceGrid = ({ isDark, onSelect }: { isDark: boolean; onSelect: (item: MenuItem) => void }) => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".grid-item", {
      opacity: 0,
      scale: 0.8,
      y: 20,
      duration: 0.6,
      stagger: 0.05,
      ease: "back.out(1.7)"
    });
  }, { scope: container });

  return (
    <div ref={container} className="px-6 -mt-6 relative z-20">
      <div className="bg-white/80 dark:bg-white/[0.04] backdrop-blur-3xl rounded-[40px] p-8 shadow-[0_20px_40px_rgba(0,0,0,0.03),inset_0_1px_1px_rgba(255,255,255,1)] dark:shadow-[0_40px_80px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.08)] border border-slate-100 dark:border-white/10 grid grid-cols-3 gap-y-10 gap-x-4 ring-1 ring-black/[0.01] dark:ring-white/[0.05] transition-all duration-500">
        {MENU_ITEMS.map((item, index) => (
          <InteractiveMenuItem key={item.id} item={item} index={index} isDark={isDark} onSelect={onSelect} />
        ))}
      </div>
    </div>
  );
};

const PromoCarousel = ({ isDark, banners }: { isDark: boolean, banners: BannerItem[] }) => {
  const [current, setCurrent] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragX = useMotionValue(0);

  useEffect(() => {
    if (isDragging || banners.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 3000); 
    return () => clearInterval(timer);
  }, [current, isDragging, banners.length]);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % banners.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + banners.length) % banners.length);

  const onDragEnd = () => {
    setIsDragging(false);
    const x = dragX.get();
    if (x <= -50) {
      nextSlide();
    } else if (x >= 50) {
      prevSlide();
    }
  };

  if (banners.length === 0) return null;

  return (
    <div className="flex flex-col gap-5">
      <div className="relative aspect-[16/9] w-full rounded-[40px] overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.03)] dark:shadow-[0_40px_80px_rgba(0,0,0,0.6)] transition-all duration-500 border border-slate-100 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] backdrop-blur-3xl group/carousel">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            style={{ x: dragX }}
            onDragStart={() => setIsDragging(true)}
            onDragEnd={onDragEnd}
            onClick={() => {
              if (!isDragging && banners[current].url) {
                window.open(banners[current].url, '_blank');
              }
            }}
            className="absolute inset-0 cursor-pointer active:cursor-grabbing touch-pan-y"
          >
            <img 
              src={banners[current].image} 
              alt={banners[current].title}
              className="w-full h-full object-cover select-none scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8 pb-10">
              <motion.h3 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-white font-bold text-2xl leading-tight max-w-[240px] drop-shadow-lg"
              >
                {banners[current].title}
              </motion.h3>
              {banners[current].url && (
                <div className="flex items-center gap-2 mt-2 opacity-60 group-hover/carousel:opacity-100 transition-opacity">
                   <div className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center">
                      <ExternalLink size={10} className="text-white" />
                   </div>
                   <span className="text-[8px] font-black text-white uppercase tracking-widest">Visit Project</span>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Floating Accent Overlay */}
        <div className="absolute inset-0 pointer-events-none border border-white/20 rounded-[40px] z-20"></div>
      </div>

      {/* External Navigation Controls Below Banner */}
      <div className="flex items-center justify-between px-2">
        <div className="flex gap-2.5">
          <button 
            onClick={prevSlide}
            className="w-11 h-11 rounded-2xl bg-white/40 dark:bg-white/[0.06] backdrop-blur-xl border border-white/60 dark:border-white/10 flex items-center justify-center text-slate-900 dark:text-blue-400 transition-all duration-300 hover:bg-white/60 dark:hover:bg-white/[0.1] active:scale-90 shadow-md ring-1 ring-black/[0.03] dark:ring-white/[0.02]"
          >
            <ChevronLeft size={20} />
          </button>
          <button 
            onClick={nextSlide}
            className="w-11 h-11 rounded-2xl bg-white/40 dark:bg-white/[0.06] backdrop-blur-xl border border-white/60 dark:border-white/10 flex items-center justify-center text-slate-900 dark:text-blue-400 transition-all duration-300 hover:bg-white/60 dark:hover:bg-white/[0.1] active:scale-90 shadow-md ring-1 ring-black/[0.03] dark:ring-white/[0.02]"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Sleek Pagination Dots */}
        <div className="flex items-center gap-2 bg-white/20 dark:bg-white/5 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/40 dark:border-white/10">
          {banners.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all duration-500 transform-gpu ${
                current === i 
                  ? 'w-8 bg-slate-900 dark:bg-blue-500 shadow-[0_0_12px_rgba(15,23,42,0.2)]' 
                  : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400 dark:hover:bg-slate-600'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};



const BottomNav = ({ 
  activeTab, 
  onTabChange, 
  unreadCount,
  selectedItem,
  onClearSelectedItem,
  isDark 
}: { 
  activeTab: string; 
  onTabChange: (tab: any) => void; 
  unreadCount: number;
  selectedItem: any;
  onClearSelectedItem: () => void;
  isDark: boolean;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  
  const navs = [
    { id: 'home', label: 'Home', icon: <Home size={20} /> },
    { id: 'store', label: 'Portfolio', icon: <Layout size={20} /> },
    { id: 'notifications', label: 'Alerts', icon: <Bell size={20} />, badge: unreadCount > 0 },
    { id: 'profile', label: 'Profile', icon: <User size={20} /> },
  ];

  const active = selectedItem ? 'none' : activeTab;

  useGSAP(() => {
    if (!pillRef.current || !containerRef.current) return;
    
    const activeBtn = containerRef.current.querySelector(`[data-id="${active}"]`);
    const iconContainer = activeBtn?.querySelector('.nav-icon-wrapper');
    
    if (activeBtn && iconContainer) {
      const iconRect = iconContainer.getBoundingClientRect();
      const parentRect = containerRef.current.getBoundingClientRect();
      const pillSize = 48;
      
      const targetX = (iconRect.left - parentRect.left) + (iconRect.width / 2) - (pillSize / 2);
      const targetY = (iconRect.top - parentRect.top) + (iconRect.height / 2) - (pillSize / 2);
      
      gsap.to(pillRef.current, {
        x: targetX,
        y: targetY,
        opacity: 1,
        duration: 0.7,
        ease: "elastic.out(1, 0.75)",
      });
    } else {
      gsap.to(pillRef.current, { opacity: 0, duration: 0.3 });
    }

    const allWrappers = containerRef.current.querySelectorAll('.nav-icon-wrapper');
    allWrappers.forEach(wrapper => {
      const btnId = wrapper.closest('button')?.getAttribute('data-id');
      const icon = wrapper.querySelector('svg');
      
      if (btnId === active) {
        gsap.to(icon, { scale: 1.2, y: -2, duration: 0.5, ease: "back.out(2)" });
      } else {
        gsap.to(icon, { scale: 1, y: 0, duration: 0.3, ease: "power2.out" });
      }
    });
  }, [active]);

  return (
    <div 
      ref={containerRef}
      className={`absolute bottom-6 sm:bottom-8 left-4 right-4 sm:left-6 sm:right-6 backdrop-blur-[40px] border-[0.8px] px-2 py-3 flex justify-around items-center z-[70] rounded-[30px] sm:rounded-[35px] shadow-[0_20px_50px_rgba(0,0,0,0.06)] transition-all duration-500 ${
        isDark 
          ? 'bg-black/60 border-white/10' 
          : 'bg-white/95 border-blue-50'
      }`}
    >
      <div 
        ref={pillRef}
        className={`absolute w-[50px] h-[50px] backdrop-blur-[20px] rounded-[22px] -z-10 pointer-events-none shadow-[0_4px_12px_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,1)] border-[0.5px] top-0 left-0 opacity-0 ${
          isDark 
            ? 'bg-white/15 border-white/20' 
            : 'bg-blue-50/80 border-blue-100'
        }`}
      >
        <div className="absolute inset-0 rounded-[22px] bg-slate-500/5 blur-2xl"></div>
        {/* Specular highlight for the pill */}
        <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] blur-[0.5px] ${isDark ? 'bg-white/50' : 'bg-blue-300/30'}`}></div>
      </div>

      {navs.map((nav) => (
        <button
          key={nav.id}
          data-id={nav.id}
          onClick={() => {
            onClearSelectedItem();
            onTabChange(nav.id);
          }}
          className={`flex flex-col items-center justify-center min-w-[64px] transition-colors duration-300 relative h-12`}
        >
          <AnimatePresence>
            {active === nav.id && (
              <motion.div
                initial={{ opacity: 0, y: 15, scale: 0.8 }}
                animate={{ opacity: 1, y: -60, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.8 }}
                transition={{ 
                  type: "spring",
                  stiffness: 400,
                  damping: 15
                }}
                className="absolute pointer-events-none z-50"
              >
                <div className={`backdrop-blur-md border px-3.5 py-1.5 rounded-full shadow-[0_10px_20px_rgba(0,0,0,0.04)] ${
                  isDark 
                    ? 'bg-slate-800/90 border-slate-700' 
                    : 'bg-white/95 border-blue-100'
                }`}>
                  <span className={`text-[9px] font-black uppercase tracking-[0.25em] whitespace-nowrap ${
                    isDark ? 'text-white' : 'text-blue-600'
                  }`}>
                    {nav.label}
                  </span>
                </div>
                {/* Tooltip Arrow */}
                <div className={`w-2.5 h-2.5 rotate-45 border-r border-b mx-auto -mt-1 shadow-sm ${
                  isDark ? 'bg-slate-800/90 border-slate-700' : 'bg-white/95 border-blue-100'
                }`} />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="nav-icon-wrapper w-10 h-10 flex items-center justify-center transform-gpu relative z-10 transition-colors duration-300">
            <div className={active === nav.id 
              ? (isDark ? 'text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]' : 'text-blue-600 drop-shadow-[0_0_8px_rgba(30,107,255,0.3)]') 
              : (isDark ? 'text-white/30' : 'text-blue-200')}>
              {nav.icon}
            </div>
            {nav.badge && (
              <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-800 animate-pulse"></div>
            )}
          </div>
        </button>
      ))}
    </div>
  );
};

const DetailPage = ({ item, onBack, onPlaceOrder }: { item: MenuItem; onBack: () => void; onPlaceOrder: (order: Order) => void; key?: React.Key }) => {
  const [currentPhoto, setCurrentPhoto] = useState(0);
  const [isDescOpen, setIsDescOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    namaUsaha: '',
    jenisUsaha: '',
    jenisDesain: '',
    konsep: '',
    slogan: '',
    warna: '',
    ukuran: ''
  });
  const [refFile, setRefFile] = useState<File | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleOrderNow = async () => {
    const adminNumber = "6281779526643"; // Ganti dengan nomor WhatsApp admin
    const isPoster = item.id === 'poster';
    const isBanner = item.id === 'banner';
    
    let text = `*FORMAT ORDER DESAIN ${item.name.toUpperCase()}*\n\n`;
    
    if (isPoster || isBanner) {
      text += `*Jenis Desain:* ${formData.jenisDesain || '-'}\n`;
      text += `*Ukuran Desain:* ${formData.ukuran || '-'}\n`;
      text += `*Konsep/Tema:* ${formData.konsep || '-'}\n`;
      text += `*Kombinasi Warna:* ${formData.warna || '-'}\n`;
    } else {
      text += `*Nama Usaha:* ${formData.namaUsaha || '-'}\n`;
      text += `*Jenis Usaha:* ${formData.jenisUsaha || '-'}\n`;
      text += `*Slogan/Tagline:* ${formData.slogan || '-'}\n`;
      text += `*Konsep/Tema:* ${formData.konsep || '-'}\n`;
      text += `*Kombinasi Warna:* ${formData.warna || '-'}\n`;
    }
    
    text += `\n_Catatan: Saya telah menyiapkan referensi foto untuk dikirimkan._`;

    // Process Image
    let base64Image = '';
    if (refFile) {
      const reader = new FileReader();
      base64Image = await new Promise((resolve) => {
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(refFile);
      });
    }

    // Save to local data
    const newOrder: Order = {
      id: Math.random().toString(36).substring(7),
      itemName: item.name,
      timestamp: new Date().toLocaleString(),
      status: 'pending',
      formData: { ...formData },
      refImage: base64Image
    };
    onPlaceOrder(newOrder);

    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/${adminNumber}?text=${encodedText}`, '_blank');
    
    MySwal.fire({
      title: <p className="text-lg font-black tracking-tighter">Order Berhasil!</p>,
      html: <p className="text-xs text-slate-500">Form order Anda telah dikirim ke WhatsApp admin.</p>,
      icon: 'success',
      confirmButtonColor: '#1E6BFF',
      confirmButtonText: 'OK',
      customClass: {
        popup: 'rounded-[32px] dark:bg-slate-900 border border-white/10 dark:text-white'
      }
    });
  };
  
  const photos = [
    item.icon ? `https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800` : '',
    `https://images.unsplash.com/photo-1572044162444-ad60f128bde2?auto=format&fit=crop&q=80&w=800`,
    `https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=800`
  ];

  const workflowSteps = [
    {
      title: "1. Pembuatan Konsep (Sketsa Awal)",
      details: [
        { label: "Durasi", value: "2-3 hari kerja" },
        { label: "Proses", value: "Membuat draf sketsa awal berdasarkan brief." }
      ]
    },
    {
      title: "2. Review & Persetujuan Sketsa",
      details: [
        { label: "Proses", value: "Menerima preview sketsa untuk ditinjau." },
        { label: "Tujuan", value: "Memilih sketsa final atau arah desain." }
      ]
    },
    {
      title: "3. Pewarnaan & Finishing Digital",
      details: [
        { label: "Proses", value: "Pewarnaan (colouring) dan penyempurnaan digital." }
      ]
    },
    {
      title: "4. Review & Persetujuan Logo Final",
      details: [
        { label: "Proses", value: "Menerima preview logo digital yang sudah selesai." },
        { label: "Tujuan", value: "Memastikan desain sesuai dan siap digunakan." }
      ]
    },
    {
      title: "5. Penerapan Mockup/Branding",
      details: [
        { label: "Proses", value: "Logo diterapkan pada berbagai material sebagai visualisasi." }
      ]
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ 
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1]
      }}
      className="p-6 pb-32"
    >
      <div className="flex items-center gap-4 mb-6">
        <button 
          onClick={onBack}
          className="w-10 h-10 rounded-2xl flex items-center justify-center bg-white/10 dark:bg-white/5 backdrop-blur-xl border border-white/40 dark:border-white/10 text-slate-800 dark:text-white transition-all active:scale-90"
        >
          <ChevronLeft size={20} />
        </button>
        <span className="text-xs font-bold text-slate-400 uppercase tracking-[0.3em]">Portofolio</span>
      </div>

      {/* Catalog Slider 4:5 */}
      <div className="relative group mb-6">
        <div className="aspect-[4/5] rounded-[40px] overflow-hidden bg-white/5 border border-white/20 shadow-2xl relative">
          <AnimatePresence mode="wait">
            <motion.img 
              key={currentPhoto}
              src={photos[currentPhoto]}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6 }}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
          
          {/* Navigation Arrows for Slider */}
          <button 
            onClick={() => setCurrentPhoto((prev) => (prev - 1 + photos.length) % photos.length)}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30 active:scale-75 transition-transform"
          >
            <ChevronLeft size={18} />
          </button>
          <button 
            onClick={() => setCurrentPhoto((prev) => (prev + 1) % photos.length)}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30 active:scale-75 transition-transform"
          >
            <ChevronRight size={18} />
          </button>

          {/* Dots */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5 bg-black/20 backdrop-blur-md px-3 py-1.5 rounded-full">
            {photos.map((_, i) => (
              <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i === currentPhoto ? "w-4 bg-white" : "w-1 bg-white/40"}`} />
            ))}
          </div>
        </div>
      </div>

      {/* Item Label & Basic Info */}
      <div className="mb-6 px-2">
        <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-none mb-2">
          Desain {item.name}
        </h2>
        <div className="flex items-center gap-2 mb-4">
           <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: item.color }}></span>
           <span className="text-[10px] text-slate-500 uppercase font-black tracking-widest">{item.name} Premium Service</span>
        </div>

        <div className="space-y-4 mt-4 bg-white/5 dark:bg-white/[0.02] p-5 rounded-[24px] border border-white/10">
          <div className="flex items-center gap-3.5 text-[11px] font-medium text-slate-600 dark:text-slate-400">
            <div className="w-5 flex justify-center">
              <Users size={16} className="text-slate-900 dark:text-blue-400 shrink-0" />
            </div>
            <span>Briefing / Konsultasi Konsep</span>
          </div>
          <div className="flex items-center gap-3.5 text-[11px] font-medium text-slate-600 dark:text-slate-400">
            <div className="w-5 flex justify-center">
              <CreditCard size={16} className="text-slate-900 dark:text-blue-400 shrink-0" />
            </div>
            <span>Payment / DP</span>
          </div>
          <div className="flex items-center gap-3.5 text-[11px] font-medium text-slate-600 dark:text-slate-400">
            <div className="w-5 flex justify-center">
              <RefreshCw size={16} className="text-slate-900 dark:text-blue-400 shrink-0" />
            </div>
            <span>Desain di proses</span>
          </div>
          <div className="flex items-start gap-3.5 text-[11px] font-medium text-slate-600 dark:text-slate-400 leading-relaxed">
            <div className="w-5 flex justify-center mt-0.5">
              <Clock size={16} className="text-slate-900 dark:text-blue-400 shrink-0" />
            </div>
            <span>Proses pengerjaan (Non Express) minimal 1x24 jam sesuai antrian.</span>
          </div>
          <div className="flex items-center gap-3.5 text-[11px] font-bold text-slate-700 dark:text-slate-200">
            <div className="w-5 flex justify-center">
              <Check size={18} className="text-green-500 animate-pulse drop-shadow-[0_0_5px_rgba(34,197,94,0.5)]" />
            </div>
            <span>Free Revisi 3 Kali</span>
          </div>
        </div>
      </div>

      {/* Collapsible Description Container */}
      <div className="bg-white/10 dark:bg-white/[0.03] backdrop-blur-3xl rounded-[32px] border border-white/40 dark:border-white/10 overflow-hidden transition-all duration-500">
        <button 
          onClick={() => setIsDescOpen(!isDescOpen)}
          className="w-full px-6 py-5 flex items-center justify-between text-slate-900 dark:text-white hover:bg-white/5 transition-colors"
        >
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-blue-400">
                <Layout size={18} />
             </div>
             <span className="font-bold text-sm">Alur Pengerjaan (Workflow)</span>
          </div>
          <motion.div animate={{ rotate: isDescOpen ? 180 : 0 }}>
            <ChevronDown size={18} className="opacity-50" />
          </motion.div>
        </button>

        <AnimatePresence>
          {isDescOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="px-6 pb-6"
            >
              <div className="space-y-6 pt-4 border-t border-white/10">
                {workflowSteps.map((step, idx) => (
                  <div key={idx} className="relative pl-6 border-l border-white/20">
                    <div className="absolute left-[-5px] top-1 w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
                    <h4 className="text-xs font-black text-slate-900 dark:text-white tracking-wider mb-2">{step.title}</h4>
                    {step.details.map((detail, dIdx) => (
                      <p key={dIdx} className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed mb-1">
                        <span className="font-bold dark:text-slate-300">{detail.label}:</span> {detail.value}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Order Form Section */}
      <div className="mt-8 bg-slate-50/50 dark:bg-white/[0.03] backdrop-blur-3xl rounded-[32px] border border-slate-200 dark:border-white/10 p-6 shadow-xl">
        <h3 className="text-sm font-black text-slate-900 dark:text-white tracking-widest mb-6 flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-white/5 text-slate-900 dark:text-blue-400 flex items-center justify-center">
            <Send size={16} />
          </div>
          Format Order
        </h3>

        <div className="space-y-4">
          {item.id === 'poster' || item.id === 'banner' ? (
            <>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 tracking-widest ml-1">
                  {item.id === 'poster' ? 'Jenis Desain (Feed/Poster/Flyer)' : 'Jenis Desain (Banner/Stand Banner)'}
                </label>
                <select 
                  name="jenisDesain"
                  value={formData.jenisDesain}
                  onChange={(e: any) => handleInputChange(e)}
                  className="w-full bg-white dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl px-4 py-3.5 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-slate-900/30 transition-all shadow-sm appearance-none"
                >
                  <option value="" className="dark:bg-slate-900">Pilih Jenis Desain</option>
                  {item.id === 'poster' ? (
                    <>
                      <option value="Feed" className="dark:bg-slate-900">Feed</option>
                      <option value="Poster" className="dark:bg-slate-900">Poster</option>
                      <option value="Flyer" className="dark:bg-slate-900">Flyer</option>
                    </>
                  ) : (
                    <>
                      <option value="Banner" className="dark:bg-slate-900">Banner</option>
                      <option value="Stand Banner" className="dark:bg-slate-900">Stand Banner</option>
                    </>
                  )}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 tracking-widest ml-1">Ukuran Desain</label>
                <input 
                  type="text" 
                  name="ukuran"
                  value={formData.ukuran}
                  onChange={handleInputChange}
                  placeholder={item.id === 'banner' ? "Contoh: 2x1 meter, 60x160cm..." : "Contoh: A3, 1080x1920px..."}
                  className="w-full bg-white dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl px-4 py-3.5 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-slate-900/30 transition-all shadow-sm"
                />
              </div>
            </>
          ) : (
            <>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 tracking-widest ml-1">Nama usaha</label>
                <input 
                  type="text" 
                  name="namaUsaha"
                  value={formData.namaUsaha}
                  onChange={handleInputChange}
                  placeholder="Contoh: Solutive Design"
                  className="w-full bg-white dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl px-4 py-3.5 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-slate-900/30 transition-all shadow-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 tracking-widest ml-1">Jenis usaha</label>
                <input 
                  type="text" 
                  name="jenisUsaha"
                  value={formData.jenisUsaha}
                  onChange={handleInputChange}
                  placeholder="Contoh: Food & Beverage"
                  className="w-full bg-white dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl px-4 py-3.5 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-slate-900/30 transition-all shadow-sm"
                />
              </div>
            </>
          )}

          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 tracking-widest ml-1">
              Konsep / tema {item.id === 'banner' && "(Teks atau gambar apa yang ingin di cantumkan)"}
            </label>
            <textarea 
              name="konsep"
              value={formData.konsep}
              onChange={handleInputChange}
              placeholder={
                item.id === 'poster' ? "Jelaskan keinginan konsep desain Anda..." : 
                item.id === 'banner' ? "Cantumkan teks, gambar, atau elemen yang ingin dimasukkan..." :
                "Jelaskan keinginan konsep logo Anda..."
              }
              className="w-full bg-white dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl px-4 py-3.5 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-slate-900/30 transition-all min-h-[100px] shadow-sm"
            />
          </div>

          {item.id !== 'poster' && item.id !== 'banner' && (
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 tracking-widest ml-1">Slogan / tagline</label>
              <input 
                type="text" 
                name="slogan"
                value={formData.slogan}
                onChange={handleInputChange}
                placeholder="Text tambahan di bawah logo..."
                className="w-full bg-white dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl px-4 py-3.5 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-slate-900/30 transition-all shadow-sm"
              />
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 tracking-widest ml-1">Kombinasi warna</label>
            <input 
              type="text" 
              name="warna"
              value={formData.warna}
              onChange={handleInputChange}
              placeholder="Warna dominan yang diinginkan..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3.5 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-slate-900/30 transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 tracking-widest ml-1">Referensi desain</label>
            <div 
              className={`w-full border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center transition-all cursor-pointer ${refFile ? 'border-green-500/50 bg-green-500/5' : 'border-white/10 bg-white/5'}`}
              onClick={() => document.getElementById('fileUpload')?.click()}
            >
              <input 
                id="fileUpload" 
                type="file" 
                className="hidden" 
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file && file.size > 10 * 1024 * 1024) {
                    alert("Ukuran file maksimal 10MB");
                    return;
                  }
                  setRefFile(file || null);
                }}
              />
              <Upload className={`mb-2 ${refFile ? 'text-green-500' : 'text-slate-400'}`} size={24} />
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-bold tracking-widest text-center">
                {refFile ? refFile.name : 'Upload foto referensi (max 10mb)'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Final Action Button */}
      <div className="mt-8">
        <button 
          onClick={handleOrderNow}
          className="w-full py-5 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-[24px] font-black text-sm uppercase tracking-widest shadow-xl shadow-green-500/20 active:scale-95 transition-all flex items-center justify-center gap-3 relative overflow-hidden group/btn"
        >
          {/* Light Sweep Effect */}
          <div className="absolute inset-0 translate-x-[-100%] group-hover/btn:animate-sweep bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />
          
          <Send size={18} />
          Order sekarang
          <ChevronRight size={18} />
        </button>
      </div>
    </motion.div>
  );
};

const OrderCard = ({ order, isExpanded, onToggle, onAction }: { 
  order: Order; 
  isExpanded: boolean; 
  onToggle: () => void; 
  onAction: (id: string, action: 'accept' | 'delete') => void;
  key?: string;
}) => {
  const isPoster = order.itemName.toLowerCase() === 'poster';
  const isBanner = order.itemName.toLowerCase() === 'banner';

  return (
    <div className="bg-white dark:bg-white/5 border border-slate-100 dark:border-white/10 p-5 rounded-[28px] shadow-sm relative overflow-hidden transition-all duration-300">
      <div className="flex justify-between items-start mb-3" onClick={onToggle}>
        <div className="cursor-pointer">
          <h4 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
            {(isPoster || isBanner) ? `Order ${order.formData.jenisDesain || order.itemName}` : order.formData.namaUsaha}
            {order.status === 'accepted' && <CheckCircle size={14} className="text-green-500" />}
          </h4>
          <p className="text-[10px] text-slate-900 dark:text-blue-400 font-bold uppercase tracking-widest">{order.itemName}</p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="text-[9px] text-slate-400 dark:text-slate-500 font-medium">{order.timestamp}</span>
          <ChevronDown size={14} className={`text-slate-300 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pt-4 border-t border-slate-50 dark:border-white/5 mt-2 space-y-5">
              <h5 className="text-[10px] font-black text-slate-900 dark:text-blue-400 uppercase tracking-[0.2em] mb-2">Detail Data Pesanan</h5>
              
              <div className="grid grid-cols-2 gap-y-4 gap-x-4">
                {(isPoster || isBanner) ? (
                  <div className="space-y-0.5">
                    <p className="text-[8px] text-slate-400 uppercase font-black tracking-widest">Jenis Desain</p>
                    <p className="text-xs text-slate-800 dark:text-slate-200 font-bold">{order.formData.jenisDesain}</p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-0.5">
                      <p className="text-[8px] text-slate-400 uppercase font-black tracking-widest">Nama Usaha</p>
                      <p className="text-xs text-slate-800 dark:text-slate-200 font-bold">{order.formData.namaUsaha}</p>
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-[8px] text-slate-400 uppercase font-black tracking-widest">Jenis Usaha</p>
                      <p className="text-xs text-slate-800 dark:text-slate-200 font-bold">{order.formData.jenisUsaha}</p>
                    </div>
                  </>
                )}
                
                <div className="space-y-0.5">
                  <p className="text-[8px] text-slate-400 uppercase font-black tracking-widest">Warna</p>
                  <p className="text-xs text-slate-800 dark:text-slate-200 font-bold">{order.formData.warna}</p>
                </div>
                
                <div className="space-y-0.5">
                  <p className="text-[8px] text-slate-400 uppercase font-black tracking-widest">
                    {(isPoster || isBanner) ? 'Ukuran' : 'Slogan'}
                  </p>
                  <p className="text-xs text-slate-800 dark:text-slate-200 font-bold">
                    {(isPoster || isBanner) ? order.formData.ukuran : order.formData.slogan}
                  </p>
                </div>
                
                <div className="space-y-1 col-span-2">
                  <p className="text-[8px] text-slate-400 uppercase font-black tracking-widest">Konsep / Tema</p>
                  <div className="bg-slate-50 dark:bg-white/[0.03] p-3 rounded-2xl border border-slate-100 dark:border-white/5">
                    <p className="text-xs text-slate-600 dark:text-slate-300 font-medium leading-relaxed">{order.formData.konsep}</p>
                  </div>
                </div>
                {order.refImage && (
                  <div className="col-span-2 space-y-2">
                    <p className="text-[8px] text-slate-400 uppercase font-black tracking-widest">Referensi Gambar</p>
                    <div className="aspect-[3/2] w-full rounded-[24px] overflow-hidden bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 shadow-inner group/img">
                      <img 
                        src={order.refImage} 
                        alt="Reference" 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-110" 
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2 mt-6 pt-4 border-t border-slate-50 dark:border-white/5">
              <button 
                onClick={() => onAction(order.id, 'accept')}
                disabled={order.status === 'accepted'}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                  order.status === 'accepted' 
                    ? 'bg-green-100 text-green-500 opacity-50 cursor-not-allowed' 
                    : 'bg-green-500 text-white shadow-lg shadow-green-500/20 active:scale-95'
                }`}
              >
                <Check size={14} />
                Terima
              </button>
              <button 
                onClick={() => onAction(order.id, 'delete')}
                className="flex-1 flex items-center justify-center gap-2 py-3 bg-red-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-red-500/20 active:scale-95 transition-all"
              >
                <Trash2 size={14} />
                Hapus
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const AdminPage = ({ orders, portfolioItems, socialLinks, banners, appLogo, profileData, setProfileData, setAppLogo, setBanners, setSocialLinks, setPortfolioItems, onBack, setOrders }: { 
  orders: Order[]; 
  portfolioItems: PortfolioItem[]; 
  socialLinks: any[];
  banners: BannerItem[];
  appLogo: string;
  profileData: any;
  setProfileData: React.Dispatch<React.SetStateAction<any>>;
  setAppLogo: React.Dispatch<React.SetStateAction<string>>;
  setBanners: React.Dispatch<React.SetStateAction<BannerItem[]>>;
  setSocialLinks: React.Dispatch<React.SetStateAction<any[]>>;
  setPortfolioItems: React.Dispatch<React.SetStateAction<PortfolioItem[]>>;
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  onBack: () => void 
}) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'manage' | 'banners'>('dashboard');
  const [isAddingPorto, setIsAddingPorto] = useState(false);
  const [newPorto, setNewPorto] = useState({ name: '', detail: '', category: 'Logo', image: '' });
  const [expandedOrders, setExpandedOrders] = useState<Record<string, boolean>>({});

  const toggleOrder = (id: string) => {
    setExpandedOrders(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAddPorto = () => {
    if (!newPorto.name) return;
    const item: PortfolioItem = {
      id: Math.random().toString(36).substring(7),
      ...newPorto,
      image: newPorto.image || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400'
    };
    setPortfolioItems(prev => [item, ...prev]);
    setNewPorto({ name: '', detail: '', category: 'Logo', image: '' });
    setIsAddingPorto(false);
  };

  const deletePorto = (id: string) => {
    MySwal.fire({
      title: 'Hapus Portfolio?',
      text: "Portfolio akan dihapus secara permanen.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ff4d4d',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Ya, Hapus'
    }).then((result) => {
      if (result.isConfirmed) {
        setPortfolioItems(prev => prev.filter(p => p.id !== id));
      }
    });
  };

  const [activeAdminTab, setActiveAdminTab] = useState<'orders' | 'inventory' | 'banners'>('orders');

  const handleOrderAction = (orderId: string, action: 'accept' | 'delete') => {
    if (action === 'delete') {
      MySwal.fire({
        title: 'Hapus Pesanan?',
        text: "Data pesanan akan dihapus dari dashboard.",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#ff4d4d',
        cancelButtonColor: '#6b7280',
        confirmButtonText: 'Hapus'
      }).then((result) => {
        if (result.isConfirmed) {
          setOrders(prev => prev.filter(o => o.id !== orderId));
          MySwal.fire('Terhapus!', 'Pesanan telah dihapus.', 'success');
        }
      });
    } else {
      MySwal.fire({
        title: 'Terima Pesanan?',
        text: "Pesanan akan ditandai sebagai diterima.",
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#22c55e',
        confirmButtonText: 'Terima'
      }).then((result) => {
        if (result.isConfirmed) {
          setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: 'accepted' } : o));
          MySwal.fire('Berhasil!', 'Pesanan telah diterima.', 'success');
        }
      });
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ 
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1]
      }}
      className="p-6 pb-32 min-h-full"
    >
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="w-10 h-10 rounded-2xl flex items-center justify-center bg-slate-50 dark:bg-white/5 text-slate-900 dark:text-white transition-all active:scale-90"
          >
            <ChevronLeft size={20} />
          </button>
          <h2 className="text-xl font-black text-slate-950 dark:text-white tracking-tighter">Admin panel</h2>
        </div>
        <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-900 dark:text-blue-400">
          <Settings size={18} />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-8 bg-slate-50 dark:bg-white/5 p-1.5 rounded-2xl">
        {(['dashboard', 'manage', 'banners', 'profile'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2.5 rounded-xl text-[10px] font-black tracking-widest transition-all ${
              activeTab === tab 
                ? 'bg-white dark:bg-white/10 text-slate-950 dark:text-blue-400 shadow-sm' 
                : 'text-slate-400 dark:text-slate-500'
            }`}
          >
            {tab === 'dashboard' ? 'Orders' : tab === 'manage' ? 'Inventory' : tab === 'banners' ? 'Banners' : 'Profile'}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'profile' && (
          <motion.div 
            key="profile-mgmt"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="p-6 bg-white dark:bg-white/5 rounded-[28px] border border-slate-100 dark:border-white/10 space-y-6 shadow-sm">
              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-400 tracking-widest ml-1">Profile photo</label>
                <div className="flex flex-col items-center gap-4 p-4 bg-white dark:bg-slate-800/50 rounded-2xl border border-dashed border-slate-200 dark:border-white/10">
                  <div className="relative group/prof-admin w-24 h-24 rounded-[32px] overflow-hidden border-2 border-white dark:border-slate-700 shadow-lg">
                    <img src={profileData.photo} className="w-full h-full object-cover" alt="Profile Preview" />
                    <div 
                      onClick={() => document.getElementById('upload-profile-photo')?.click()}
                      className="absolute inset-0 bg-black/40 opacity-0 group-hover/prof-admin:opacity-100 transition-opacity flex items-center justify-center cursor-pointer"
                    >
                      <Upload className="text-white" size={20} />
                    </div>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <button 
                      onClick={() => document.getElementById('upload-profile-photo')?.click()}
                      className="bg-slate-900 dark:bg-blue-500 text-white px-4 py-2 rounded-xl text-[9px] font-black tracking-widest hover:scale-105 transition-transform"
                    >
                      Upload new photo
                    </button>
                    <span className="text-[7px] text-slate-400 uppercase font-bold">JPG, PNG, or GIF supported</span>
                  </div>
                  <input 
                    id="upload-profile-photo"
                    type="file" 
                    className="hidden" 
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setProfileData({...profileData, photo: reader.result as string});
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-400 tracking-widest ml-1">App description</label>
                <textarea 
                  value={profileData.description}
                  onChange={(e) => setProfileData({...profileData, description: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-white/5 px-4 py-3 rounded-2xl text-xs dark:text-white min-h-[100px]"
                />
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-white/5">
                <h4 className="text-[10px] font-black text-slate-900 dark:text-blue-400 tracking-widest">Skill progress bars</h4>
                {profileData.skills.map((skill: any, idx: number) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex justify-between">
                      <label className="text-[9px] font-bold text-slate-500 uppercase">{skill.name}</label>
                      <span className="text-[9px] font-bold text-slate-900 dark:text-blue-400">{skill.level}%</span>
                    </div>
                    <input 
                      type="range"
                      min="0"
                      max="100"
                      value={skill.level}
                      onChange={(e) => {
                        const newSkills = [...profileData.skills];
                        newSkills[idx].level = parseInt(e.target.value);
                        setProfileData({...profileData, skills: newSkills});
                      }}
                      className="w-full h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full appearance-none cursor-pointer accent-slate-900 dark:accent-blue-500"
                    />
                  </div>
                ))}
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-white/5">
                <h4 className="text-[10px] font-black text-slate-900 dark:text-blue-400 tracking-widest">Social links</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-green-500 flex items-center justify-center text-white shrink-0">
                      <MessageCircle size={14} />
                    </div>
                    <input 
                      type="text"
                      placeholder="WhatsApp (628...)"
                      value={profileData.socials.whatsapp}
                      onChange={(e) => setProfileData({...profileData, socials: {...profileData.socials, whatsapp: e.target.value}})}
                      className="flex-1 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-white/5 px-4 py-2 rounded-xl text-[11px] dark:text-white"
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 flex items-center justify-center text-white shrink-0">
                      <InstagramIcon size={14} />
                    </div>
                    <input 
                      type="text"
                      placeholder="Instagram Username"
                      value={profileData.socials.instagram}
                      onChange={(e) => setProfileData({...profileData, socials: {...profileData.socials, instagram: e.target.value}})}
                      className="flex-1 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-white/5 px-4 py-2 rounded-xl text-[11px] dark:text-white"
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-black flex items-center justify-center text-white shrink-0">
                      <Music size={14} />
                    </div>
                    <input 
                      type="text"
                      placeholder="TikTok Username"
                      value={profileData.socials.tiktok}
                      onChange={(e) => setProfileData({...profileData, socials: {...profileData.socials, tiktok: e.target.value}})}
                      className="flex-1 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-white/5 px-4 py-2 rounded-xl text-[11px] dark:text-white"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
        {activeTab === 'dashboard' && (
          <motion.div 
            key="dashboard"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-8"
          >
            {/* Pending Section */}
            <section className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></div>
                  <h3 className="text-xs font-black text-slate-400 tracking-widest">Pesanan baru (pending)</h3>
                </div>
                <span className="text-[9px] font-black text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-full">
                  {orders.filter(o => o.status === 'pending').length}
                </span>
              </div>
              
              {orders.filter(o => o.status === 'pending').length === 0 ? (
                <div className="py-8 border-2 border-dashed border-slate-100 dark:border-white/5 rounded-[32px] flex flex-col items-center justify-center text-center opacity-60">
                   <p className="text-[10px] font-bold text-slate-400 tracking-widest">Tidak ada pesanan baru</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.filter(o => o.status === 'pending').map((order) => (
                    <OrderCard 
                      key={order.id} 
                      order={order} 
                      isExpanded={!!expandedOrders[order.id]} 
                      onToggle={() => toggleOrder(order.id)} 
                      onAction={handleOrderAction}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* Accepted Section */}
            <section className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                  <h3 className="text-xs font-black text-slate-400 tracking-widest">Pesanan diterima</h3>
                </div>
                <span className="text-[9px] font-black text-green-500 bg-green-500/10 px-2 py-0.5 rounded-full">
                  {orders.filter(o => o.status === 'accepted').length}
                </span>
              </div>
              
              {orders.filter(o => o.status === 'accepted').length === 0 ? (
                <div className="py-8 border-2 border-dashed border-slate-100 dark:border-white/5 rounded-[32px] flex flex-col items-center justify-center text-center opacity-60">
                   <p className="text-[10px] font-bold text-slate-400 tracking-widest">Belum ada pesanan yang diterima</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.filter(o => o.status === 'accepted').map((order) => (
                    <OrderCard 
                      key={order.id} 
                      order={order} 
                      isExpanded={!!expandedOrders[order.id]} 
                      onToggle={() => toggleOrder(order.id)} 
                      onAction={handleOrderAction}
                    />
                  ))}
                </div>
              )}
            </section>
          </motion.div>
        )}

        {activeTab === 'manage' && (
          <motion.div 
            key="manage"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-black text-slate-400 tracking-widest">Portfolio list</h3>
              <button 
                onClick={() => setIsAddingPorto(!isAddingPorto)}
                className="w-8 h-8 rounded-xl bg-slate-900 dark:bg-blue-500 text-white flex items-center justify-center shadow-lg shadow-slate-900/20 active:scale-90 transition-all"
              >
                <Plus size={18} />
              </button>
            </div>

            {isAddingPorto && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                className="bg-white dark:bg-white/[0.03] border border-slate-100 dark:border-white/10 p-5 rounded-[28px] space-y-4 overflow-hidden"
              >
                {/* Image Preview Box */}
                <div className="aspect-video w-full rounded-2xl bg-slate-50 dark:bg-white/5 border-2 border-dashed border-slate-200 dark:border-white/10 overflow-hidden relative group/preview">
                  {newPorto.image ? (
                    <img src={newPorto.image} className="w-full h-full object-cover" alt="Preview" />
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full opacity-40">
                      <LucideImage size={32} className="mb-2" />
                      <p className="text-[10px] font-black tracking-widest">Preview image</p>
                    </div>
                  )}
                  <button 
                    onClick={() => document.getElementById('porto-upload')?.click()}
                    className="absolute inset-0 bg-black/40 opacity-0 group-hover/preview:opacity-100 transition-opacity flex items-center justify-center text-white text-[10px] font-black tracking-widest"
                  >
                    Change image
                  </button>
                </div>

                <input 
                  type="text" 
                  placeholder="Portfolio Name" 
                  value={newPorto.name}
                  onChange={(e) => setNewPorto({...newPorto, name: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-800 dark:text-white focus:outline-none"
                />
                <input 
                  type="text" 
                  placeholder="Detail / Description" 
                  value={newPorto.detail}
                  onChange={(e) => setNewPorto({...newPorto, detail: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-800 dark:text-white focus:outline-none"
                />
                
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Image URL" 
                    value={newPorto.image}
                    onChange={(e) => setNewPorto({...newPorto, image: e.target.value})}
                    className="flex-1 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-800 dark:text-white focus:outline-none"
                  />
                  <button 
                    onClick={() => document.getElementById('porto-upload')?.click()}
                    className="p-2.5 bg-white dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-xl text-slate-400 hover:text-slate-900 dark:hover:text-blue-400 transition-colors"
                  >
                    <Upload size={16} />
                  </button>
                </div>

                <input 
                  id="porto-upload"
                  type="file" 
                  className="hidden" 
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onloadend = () => {
                        setNewPorto({...newPorto, image: reader.result as string});
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                />

                <select 
                  value={newPorto.category}
                  onChange={(e) => setNewPorto({...newPorto, category: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-800 dark:text-white focus:outline-none"
                >
                  <option value="Logo">Logo</option>
                  <option value="Poster">Poster</option>
                  <option value="Banner">Banner</option>
                </select>
                <div className="flex gap-2 pt-2">
                   <button 
                    onClick={handleAddPorto}
                    className="flex-1 bg-slate-900 dark:bg-blue-500 py-3 rounded-xl text-[10px] font-black text-white tracking-widest transition-all active:scale-95 shadow-lg shadow-slate-900/20"
                   >
                     Add portfolio
                   </button>
                   <button 
                    onClick={() => setIsAddingPorto(false)}
                    className="flex-1 bg-white dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-xl px-4 py-3 rounded-xl text-[10px] font-black text-slate-500 tracking-widest transition-all active:scale-95 shadow-sm"
                   >
                     Cancel
                   </button>
                </div>
              </motion.div>
            )}

            <div className="grid grid-cols-2 gap-4">
              {portfolioItems.map((item) => (
                <div key={item.id} className="relative group bg-white dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-[28px] p-3 shadow-sm">
                  <div className="aspect-square rounded-2xl overflow-hidden mb-3 bg-slate-50 dark:bg-white/5">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <h4 className="text-[11px] font-black text-slate-900 dark:text-white mb-0.5">{item.name}</h4>
                  <p className="text-[9px] text-slate-400 dark:text-slate-500 font-bold tracking-tighter">{item.category}</p>
                  
                  <button 
                    onClick={() => deletePorto(item.id)}
                    className="absolute top-4 right-4 w-7 h-7 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'banners' && (
          <motion.div 
            key="banners"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
                {/* Identity Management */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between px-1">
                    <h3 className="text-[10px] font-black text-slate-400 tracking-[0.3em]">Application identity</h3>
                  </div>
                  
                  <div className="p-6 bg-white dark:bg-white/5 rounded-[28px] border border-slate-100 dark:border-white/10 space-y-4 shadow-sm">
                    <div className="flex flex-col items-center gap-4">
                      <div className="relative group/logo w-24 h-24 rounded-full bg-white dark:bg-slate-800 border-2 border-dashed border-slate-200 dark:border-white/10 flex items-center justify-center overflow-hidden">
                        {appLogo ? (
                          <img src={appLogo} className="w-full h-full object-contain p-2" alt="App Identity" />
                        ) : (
                          <Upload className="text-slate-300 dark:text-slate-600" size={24} />
                        )}
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/logo:opacity-100 transition-opacity flex items-center justify-center">
                           <button 
                            onClick={() => document.getElementById('upload-app-logo')?.click()}
                            className="bg-white text-slate-900 px-3 py-1.5 rounded-xl text-[7px] font-black tracking-widest"
                           >
                             Change logo
                           </button>
                        </div>
                      </div>
                      
                      <div className="text-center space-y-1">
                        <p className="text-[8px] font-black text-slate-400 tracking-widest">Main application logo</p>
                        <p className="text-[7px] text-slate-500 max-w-[200px]">Supports PNG with transparency. This image represents the core identity of your app.</p>
                      </div>
                      
                      <input 
                        id="upload-app-logo"
                        type="file" 
                        className="hidden" 
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                             const reader = new FileReader();
                             reader.onloadend = () => {
                               setAppLogo(reader.result as string);
                             };
                             reader.readAsDataURL(file);
                          }
                        }}
                      />
                      
                      <button 
                        onClick={() => {
                          setAppLogo('https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200&h=200');
                        }}
                        className="text-[8px] font-bold text-red-500 tracking-widest hover:underline"
                      >
                        Reset to default
                      </button>
                    </div>
                  </div>
                </div>

            <div className="h-[1px] bg-slate-100 dark:bg-white/5 my-8"></div>

            {/* Highlights Carousel Management */}
            <div className="space-y-4">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-[10px] font-black text-slate-400 tracking-[0.3em]">Home highlights carousel</h3>
                <span className="text-[8px] font-bold text-slate-900 bg-slate-100 dark:text-blue-400 dark:bg-blue-500/10 px-2 py-0.5 rounded-full tracking-widest">{banners.length} Banners</span>
              </div>
              
              <div className="space-y-4">
                {banners.map((banner, index) => (
                  <div key={banner.id} className="p-4 bg-white dark:bg-white/5 rounded-[28px] border border-slate-100 dark:border-white/10 space-y-4 shadow-sm relative group/banner">
                    <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-50 dark:bg-white/5 border border-white/10 shadow-inner">
                      <img src={banner.image} className="w-full h-full object-cover" alt={banner.title} />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/banner:opacity-100 transition-opacity flex items-center justify-center">
                         <button 
                          onClick={() => document.getElementById(`upload-highlight-${banner.id}`)?.click()}
                          className="bg-white text-slate-900 px-3 py-1.5 rounded-xl text-[8px] font-black tracking-widest"
                         >
                           Change image
                         </button>
                      </div>
                      <input 
                        id={`upload-highlight-${banner.id}`}
                        type="file" 
                        className="hidden" 
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                             const reader = new FileReader();
                             reader.onloadend = () => {
                               const newBns = [...banners];
                               newBns[index].image = reader.result as string;
                               setBanners(newBns);
                             };
                             reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </div>
                    
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Title</label>
                        <input 
                          type="text"
                          value={banner.title}
                          onChange={(e) => {
                            const newBns = [...banners];
                            newBns[index].title = e.target.value;
                            setBanners(newBns);
                          }}
                          className="w-full bg-white dark:bg-slate-800 border border-slate-100 dark:border-white/5 px-3 py-2.5 rounded-xl text-[10px] dark:text-white"
                          placeholder="Banner Title..."
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Target URL</label>
                        <input 
                          type="text"
                          value={banner.url || ''}
                          onChange={(e) => {
                            const newBns = [...banners];
                            newBns[index].url = e.target.value;
                            setBanners(newBns);
                          }}
                          className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-white/5 px-3 py-2.5 rounded-xl text-[10px] dark:text-white font-mono"
                          placeholder="https://..."
                        />
                      </div>
                    </div>

                    <button 
                      onClick={() => {
                        const newBns = banners.filter(b => b.id !== banner.id);
                        setBanners(newBns);
                      }}
                      className="absolute top-2 right-2 w-7 h-7 flex items-center justify-center bg-red-500 text-white rounded-lg opacity-0 group-hover/banner:opacity-100 transition-opacity active:scale-90"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                ))}
                
                <button 
                  onClick={() => {
                    const nextId = banners.length > 0 ? Math.max(...banners.map(b => b.id)) + 1 : 1;
                    setBanners([...banners, { 
                      id: nextId, 
                      title: 'New Highlight', 
                      image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800&h=400',
                      url: '#'
                    }]);
                  }}
                  className="w-full py-4 border-2 border-dashed border-slate-100 dark:border-white/10 rounded-[28px] flex items-center justify-center gap-2 text-slate-400 hover:text-slate-900 transition-colors"
                >
                  <Plus size={16} />
                  <span className="text-[10px] font-black tracking-widest">Add new highlight</span>
                </button>
              </div>
            </div>

            <div className="h-[1px] bg-slate-100 dark:bg-white/5 my-8"></div>

            <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-900/30">
               <div className="flex items-center gap-2 mb-2">
                  <LucideImage size={14} className="text-slate-900 dark:text-blue-400" />
                  <h3 className="text-[10px] font-black text-slate-900 dark:text-white tracking-widest">Liquid glass banners</h3>
               </div>
               <p className="text-[9px] text-slate-500 dark:text-slate-400 leading-relaxed font-medium">Ubah gambar preview/banner untuk masing-masing platform sosial di halaman Portfolio.</p>
            </div>

            {socialLinks.map((link: any, index: number) => (
              <div key={link.id} className="p-5 bg-white dark:bg-white/5 rounded-[28px] border border-slate-100 dark:border-white/10 space-y-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-xl ${link.color} flex items-center justify-center text-white text-[10px] font-black shadow-lg`}>
                      {link.icon === 'Be' ? 'Bē' : link.icon === 'P' ? 'P' : <InstagramIcon size={14} />}
                    </div>
                    <div>
                      <h4 className="text-[11px] font-black text-slate-900 dark:text-white uppercase leading-none mb-1">{link.name}</h4>
                      <p className="text-[8px] text-slate-400 font-bold tracking-widest">{link.username}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => {
                        const newLinks = [...socialLinks];
                        newLinks[index].isSyncing = true;
                        setSocialLinks(newLinks);
                        
                        setTimeout(() => {
                          const updatedLinks = [...socialLinks];
                          updatedLinks[index].isSyncing = false;
                          updatedLinks[index].lastSync = new Date().toISOString();
                          updatedLinks[index].feed = [
                            `https://images.unsplash.com/photo-${Math.random() > 0.5 ? '1626785774573' : '1586717791821'}?auto=format&fit=crop&q=80&w=300&h=300`,
                            `https://images.unsplash.com/photo-${Math.random() > 0.5 ? '1541462612746' : '1611162617474'}?auto=format&fit=crop&q=80&w=300&h=300`,
                            `https://images.unsplash.com/photo-${Math.random() > 0.5 ? '1493421419110' : '1505330622279'}?auto=format&fit=crop&q=80&w=300&h=300`,
                          ];
                          setSocialLinks(updatedLinks);
                          MySwal.fire({
                            toast: true,
                            position: 'top-end',
                            icon: 'success',
                            title: `${link.name} Synced!`,
                            showConfirmButton: false,
                            timer: 3000,
                            timerProgressBar: true,
                          });
                        }, 2000);
                      }}
                      disabled={link.isSyncing}
                      className={`px-3 py-1.5 rounded-xl border flex items-center gap-2 transition-all active:scale-95 ${
                        link.isSyncing 
                          ? 'bg-blue-500/10 border-blue-500/20 text-blue-500' 
                          : 'bg-green-500/10 border-green-500/20 text-green-600 hover:bg-green-500/20'
                      }`}
                    >
                      <RefreshCw size={10} className={link.isSyncing ? 'animate-spin' : ''} />
                      <span className="text-[7px] font-black tracking-widest">
                        {link.isSyncing ? 'Syncing...' : 'Sync now'}
                      </span>
                    </button>
                  </div>
                </div>

                <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-100 dark:bg-white/5 border border-white/10 shadow-inner group">
                  <img src={link.preview} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Preview" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button 
                      onClick={() => document.getElementById(`upload-banner-${link.id}`)?.click()}
                      className="bg-white text-slate-900 px-4 py-2 rounded-xl text-[9px] font-black tracking-widest shadow-xl active:scale-95 transition-transform"
                    >
                      Ganti gambar
                    </button>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/60 to-transparent">
                     <span className="text-[8px] font-black text-white tracking-widest bg-white/20 backdrop-blur-md px-2 py-1 rounded-lg">Pratinjau banner</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between px-1">
                    <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Banner Image URL</label>
                    <button 
                      onClick={() => document.getElementById(`upload-banner-${link.id}`)?.click()}
                      className="text-[8px] font-black text-slate-900 dark:text-blue-400 tracking-widest hover:underline"
                    >
                      Unggah file
                    </button>
                  </div>
                  <div className="flex gap-2">
                    <input 
                      type="text"
                      value={link.preview}
                      onChange={(e) => {
                        const newLinks = [...socialLinks];
                        newLinks[index].preview = e.target.value;
                        setSocialLinks(newLinks);
                      }}
                      className="flex-1 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-white/5 px-4 py-3 rounded-xl text-[10px] focus:ring-2 focus:ring-slate-900/30 outline-none transition-all dark:text-white font-medium"
                      placeholder="Masukkan URL Gambar..."
                    />
                    <input 
                      id={`upload-banner-${link.id}`}
                      type="file" 
                      className="hidden" 
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            const newLinks = [...socialLinks];
                            newLinks[index].preview = reader.result as string;
                            setSocialLinks(newLinks);
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                    <button 
                      onClick={() => document.getElementById(`upload-banner-${link.id}`)?.click()}
                      className="p-3 bg-slate-100 dark:bg-blue-500/10 text-slate-900 dark:text-blue-400 rounded-xl hover:bg-slate-200 dark:hover:bg-blue-500/20 transition-colors"
                    >
                      <LucideImage size={16} />
                    </button>
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-white/5">
                  <div className="flex items-center justify-between px-1">
                    <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Feed Configuration (3 Posts)</label>
                    <span className="text-[7px] font-bold text-slate-900 dark:text-blue-400 uppercase bg-slate-100 dark:bg-blue-500/10 px-2 py-0.5 rounded-full">Interactive Grid</span>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-4">
                    {[0, 1, 2].map((i) => (
                      <div key={i} className="bg-slate-50 dark:bg-white/[0.02] border border-slate-100 dark:border-white/5 p-3 rounded-2xl flex gap-3">
                        <div className="w-16 h-16 rounded-xl bg-slate-100 dark:bg-white/5 overflow-hidden shrink-0 relative group/feed">
                          <img 
                            src={link.feed?.[i] || "https://via.placeholder.com/150"} 
                            className="w-full h-full object-cover" 
                            alt={`Feed ${i}`} 
                          />
                          <input 
                            id={`feed-file-${link.id}-${i}`}
                            type="file" 
                            className="hidden" 
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const reader = new FileReader();
                                reader.onloadend = () => {
                                  const newLinks = [...socialLinks];
                                  if (!newLinks[index].feed) newLinks[index].feed = [];
                                  newLinks[index].feed[i] = reader.result as string;
                                  setSocialLinks(newLinks);
                                };
                                reader.readAsDataURL(file);
                              }
                            }}
                          />
                          <button 
                            onClick={() => document.getElementById(`feed-file-${link.id}-${i}`)?.click()}
                            className="absolute inset-0 bg-black/40 opacity-0 group-hover/feed:opacity-100 transition-opacity flex items-center justify-center text-white"
                          >
                            <Upload size={14} />
                          </button>
                        </div>
                        <div className="flex-1 space-y-2">
                          <input 
                            type="text"
                            value={link.feed?.[i] || ''}
                            onChange={(e) => {
                              const newLinks = [...socialLinks];
                              if (!newLinks[index].feed) newLinks[index].feed = [];
                              newLinks[index].feed[i] = e.target.value;
                              setSocialLinks(newLinks);
                            }}
                            className="w-full bg-white dark:bg-slate-800 border border-slate-100 dark:border-white/5 px-3 py-2 rounded-lg text-[9px] dark:text-white"
                            placeholder="Image URL..."
                          />
                          <input 
                            type="text"
                            value={link.feedLinks?.[i] || ''}
                            onChange={(e) => {
                              const newLinks = [...socialLinks];
                              if (!newLinks[index].feedLinks) newLinks[index].feedLinks = [];
                              newLinks[index].feedLinks[i] = e.target.value;
                              setSocialLinks(newLinks);
                            }}
                            className="w-full bg-white dark:bg-slate-800 border border-slate-100 dark:border-white/5 px-3 py-2 rounded-lg text-[9px] dark:text-white"
                            placeholder="Post Destination URL..."
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            
            <div className="pt-4 text-center">
              <p className="text-[8px] text-slate-400 uppercase font-black tracking-widest opacity-40">Solutive Design © Admin Panel</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const DynamicBackground = ({ isDark }: { isDark: boolean }) => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <div className={`absolute inset-0 transition-all duration-1000 animate-gradient-slow ${
        isDark 
          ? 'bg-gradient-to-br from-[#030712] via-slate-900 to-indigo-950 opacity-40' 
          : 'bg-gradient-to-br from-white via-indigo-50/30 to-blue-50/40 opacity-100'
      }`} />
      
      {/* Animated Blobs */}
      <div className={`absolute -top-24 -left-24 w-96 h-96 rounded-full blur-[80px] animate-blob transition-colors duration-1000 ${
        isDark ? 'bg-blue-600/10' : 'bg-blue-400/10'
      }`} />
      <div className={`absolute -bottom-24 -right-24 w-96 h-96 rounded-full blur-[80px] animate-blob delay-2000 transition-colors duration-1000 ${
        isDark ? 'bg-indigo-600/10' : 'bg-indigo-400/10'
      }`} />
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[120px] animate-blob delay-5000 transition-colors duration-1000 ${
        isDark ? 'bg-purple-600/5' : 'bg-purple-400/5'
      }`} />
    </div>
  );
};

const StatusBar = ({ isDark }: { isDark: boolean }) => {
  return (
    <div className="hidden sm:flex absolute top-0 left-0 right-0 h-9 z-50 items-center justify-between px-8 pointer-events-none">
      <div className="text-[10px] font-black tracking-tighter dark:text-white/40 text-slate-400">9:41</div>
      <div className="flex items-center gap-1.5 opacity-40">
        <div className="w-4 h-2 rounded-[2px] border border-slate-400 flex items-center justify-start px-[1px]">
          <div className="w-full h-full bg-slate-400 dark:bg-white/40 rounded-[1px]"></div>
        </div>
        <div className="flex gap-0.5 text-slate-400">
          <div className="w-[1px] h-1 bg-current"></div>
          <div className="w-[1px] h-2 bg-current"></div>
          <div className="w-[1px] h-3 bg-current"></div>
        </div>
      </div>
    </div>
  );
};

const HomeIndicator = () => {
  return (
    <div className="hidden sm:flex absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-slate-100 dark:bg-white/10 rounded-full z-50 pointer-events-none"></div>
  );
};

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('sdesign_theme');
    return saved ? JSON.parse(saved) : true; // Default to dark mode for premium feel
  });
  const [isLoading, setIsLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [currentTab, setCurrentTab] = useState<'home' | 'notifications'>('home');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo(0, 0);
    }
  }, [currentTab, isAdminMode, selectedItem]);
  
  // Data Persistence
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('sdesign_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [appLogo, setAppLogo] = useState<string>(() => {
    const saved = localStorage.getItem('sdesign_logo');
    return saved || 'https://images.unsplash.com/photo-1627161684458-a62da52b51c3?auto=format&fit=crop&q=80&w=200';
  });

  const [banners, setBanners] = useState<BannerItem[]>(() => {
    const saved = localStorage.getItem('sdesign_banners');
    return saved ? JSON.parse(saved) : BANNERS;
  });

  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>(() => {
    const saved = localStorage.getItem('sdesign_portfolio');
    return saved ? JSON.parse(saved) : [];
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('sdesign_notifications');
    return saved ? JSON.parse(saved) : [];
  });

  const [profileData, setProfileData] = useState(() => {
    const saved = localStorage.getItem('sdesign_profile_data');
    return saved ? JSON.parse(saved) : {
      photo: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200&h=200',
      description: 'Solutive Design is your premium creative partner for modern branding, logos, and visual identities. We deliver high-quality design solutions with a smooth, efficient workflow.',
      skills: [
        { name: 'Adobe Photoshop', level: 80 },
        { name: 'Adobe Illustrator', level: 80 },
        { name: 'Canva', level: 75 }
      ],
      socials: {
        whatsapp: '6281779526643',
        instagram: 'solutive.design',
        tiktok: 'solutive.design'
      }
    };
  });

  const [socialLinks, setSocialLinks] = useState(() => {
    const saved = localStorage.getItem('sdesign_social_links');
    return saved ? JSON.parse(saved) : [
      {
        id: 'behance',
        name: 'Behance',
        username: 'alfinikhyaul',
        url: 'http://behance.net/alfinikhyaul',
        icon: 'Be',
        color: 'bg-blue-600',
        description: 'Explore my professional graphic design projects, from luxury logos to branding.',
        preview: 'https://images.unsplash.com/photo-1541462612746-96359240f353?auto=format&fit=crop&q=80&w=800',
        lastSync: new Date().toISOString(),
        isSyncing: false,
        feed: [
          'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=300&h=300',
          'https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&q=80&w=300&h=300',
          'https://images.unsplash.com/photo-1626785774625-ddc7c82a1e5e?auto=format&fit=crop&q=80&w=300&h=300'
        ],
        feedLinks: [
          'https://www.behance.net/alfinikhyaul',
          'https://www.behance.net/alfinikhyaul',
          'https://www.behance.net/alfinikhyaul'
        ]
      },
      {
        id: 'pinterest',
        name: 'Pinterest',
        username: 'solutivedesignofficial',
        url: 'https://id.pinterest.com/solutivedesignofficial/',
        icon: 'P',
        color: 'bg-red-600',
        description: 'Curated design inspirations, moodboards, and creative visual assets.',
        preview: 'https://images.unsplash.com/photo-1493421419110-74f4e85ba124?auto=format&fit=crop&q=80&w=800',
        lastSync: new Date().toISOString(),
        isSyncing: false,
        feed: [
          'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=300&h=300',
          'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=300&h=300',
          'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?auto=format&fit=crop&q=80&w=300&h=300'
        ],
        feedLinks: [
          'https://id.pinterest.com/solutivedesignofficial/',
          'https://id.pinterest.com/solutivedesignofficial/',
          'https://id.pinterest.com/solutivedesignofficial/'
        ]
      },
      {
        id: 'instagram',
        name: 'Instagram',
        username: '@solutive.design',
        url: 'https://www.instagram.com/solutive.design/',
        icon: 'IG',
        color: 'bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600',
        description: 'Daily design updates, process videos, and my latest commercial works.',
        preview: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800',
        lastSync: new Date().toISOString(),
        isSyncing: false,
        feed: [
          'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=300&h=300',
          'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=300&h=300',
          'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=300&h=300'
        ],
        feedLinks: [
          'https://www.instagram.com/solutive.design/',
          'https://www.instagram.com/solutive.design/',
          'https://www.instagram.com/solutive.design/'
        ]
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('sdesign_theme', JSON.stringify(isDark));
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    localStorage.setItem('sdesign_logo', appLogo);
  }, [appLogo]);

  useEffect(() => {
    localStorage.setItem('sdesign_social_links', JSON.stringify(socialLinks));
  }, [socialLinks]);

  useEffect(() => {
    localStorage.setItem('sdesign_banners', JSON.stringify(banners));
  }, [banners]);

  useEffect(() => {
    localStorage.setItem('sdesign_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('sdesign_portfolio', JSON.stringify(portfolioItems));
  }, [portfolioItems]);

  useEffect(() => {
    localStorage.setItem('sdesign_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('sdesign_profile_data', JSON.stringify(profileData));
  }, [profileData]);

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const addOrder = (order: Order) => {
    setOrders(prev => [order, ...prev]);
    
    // Auto-create professional notification for the user
    const newNotif: Notification = {
      id: Math.random().toString(36).substring(7),
      title: 'Order Berhasil Dikirim!',
      message: `Desain ${order.itemName} untuk "${order.formData.namaUsaha}" telah dikirim ke WhatsApp Admin. Kami akan segera menghubungi Anda.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isRead: false,
      orderId: order.id
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const verifyAdminAccess = async (callback: () => void) => {
    const { value: email } = await MySwal.fire({
      title: <span className="text-lg font-black uppercase tracking-tighter">Verifikasi Admin</span>,
      input: 'email',
      inputLabel: 'Masukkan Email Pemilik',
      inputPlaceholder: 'aalfin028@gmail.com',
      confirmButtonText: 'Verifikasi',
      confirmButtonColor: '#1E6BFF',
      showCancelButton: true,
      cancelButtonText: 'Batal',
      customClass: {
        popup: 'rounded-[32px] dark:bg-slate-900 border border-white/10 dark:text-white p-8',
        input: 'rounded-2xl dark:bg-slate-800 dark:border-white/10 dark:text-white text-sm h-12 px-4 mb-4',
        title: 'text-slate-900 dark:text-white',
        label: 'text-[10px] uppercase font-black tracking-widest text-slate-400 mb-2'
      }
    });

    if (email) {
      if (email.toLowerCase() === 'aalfin028@gmail.com') {
        callback();
      } else {
        MySwal.fire({
          icon: 'error',
          title: 'Akses Ditolak',
          text: 'Email tidak terdaftar sebagai pemilik web.',
          confirmButtonColor: '#FF4D4D',
          customClass: { popup: 'rounded-[32px] dark:bg-slate-900 border border-white/10 dark:text-white' }
        });
      }
    }
  };

  return (
    <div className={`min-h-screen relative overflow-hidden ${isDark ? 'dark bg-[#030712]' : 'bg-white'} flex items-center justify-center p-0 sm:p-4 transition-colors duration-700`}>
      <AnimatePresence>
        {isLoading && <LoadingOverlay isDark={isDark} />}
      </AnimatePresence>

      <DynamicBackground isDark={isDark} />
      
      {/* Mobile Frame Container */}
      <div id="mobile-frame" className="relative z-10 w-full sm:w-[400px] h-screen sm:h-[800px] bg-white dark:bg-slate-900/95 backdrop-blur-3xl overflow-hidden no-scrollbar scroll-smooth flex flex-col overscroll-contain transition-all duration-700 sm:rounded-[52px] sm:shadow-[0_40px_100px_-20px_rgba(0,0,0,0.4)] sm:border-[8px] sm:border-slate-800 dark:sm:border-slate-950">
        <StatusBar isDark={isDark} />
        
        {/* Content View */}
        <div 
          ref={scrollContainerRef}
          className="flex-1 pb-32 overflow-y-auto no-scrollbar scroll-smooth safe-top pt-4 sm:pt-9 overflow-x-hidden safe-bottom"
        >
          {isAdminMode ? (
            <AdminPage 
              orders={orders} 
              portfolioItems={portfolioItems} 
              socialLinks={socialLinks}
              banners={banners}
              appLogo={appLogo}
              profileData={profileData}
              setProfileData={setProfileData}
              setAppLogo={setAppLogo}
              setBanners={setBanners}
              setSocialLinks={setSocialLinks}
              setPortfolioItems={setPortfolioItems}
              setOrders={setOrders}
              onBack={() => setIsAdminMode(false)}
            />
          ) : (
            <>
              <Header isDark={isDark} setIsDark={setIsDark} appLogo={appLogo} />
              <AnimatePresence mode="wait">
                {currentTab === 'notifications' ? (
                  <NotificationsPage 
                    key="notifications"
                    items={notifications}
                    onRead={markNotificationRead}
                    onGoToOrder={(orderId) => {
                      verifyAdminAccess(() => setIsAdminMode(true));
                    }}
                  />
                ) : currentTab === 'store' ? (
                  <PortfolioPage key="portfolio" socialLinks={socialLinks} />
                ) : currentTab === 'profile' ? (
                  <ProfilePage key="profile" data={profileData} />
                ) : !selectedItem ? (
                  <motion.div
                    key="home"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ 
                      duration: 0.5,
                      ease: [0.16, 1, 0.3, 1] // Custom easeOutExpo
                    }}
                  >
                    <ServiceGrid isDark={isDark} onSelect={setSelectedItem} />
                    
                    <div className="px-6 mt-8">
                      <h2 className="text-sm font-semibold text-slate-500 dark:text-slate-500 tracking-[0.2em] mb-4">Highlights</h2>
                      <PromoCarousel isDark={isDark} banners={banners} />
                    </div>

                    <div className="px-6 mb-8 text-center mt-12">
                      <p className="text-[10px] text-slate-400 dark:text-slate-500 font-normal tracking-[0.3em] uppercase mb-2">
                        Solutive Design
                      </p>
                      <p className="text-sm text-slate-700 dark:text-slate-300 font-normal">
                        Let's make it a <span className="font-bold underline decoration-blue-500 decoration-2 underline-offset-4">great one</span>
                      </p>
                    </div>

                    {/* Additional placeholder for scrollability */}
                    <div className="px-6 mb-4">
                       <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 flex items-center justify-between border border-slate-100 dark:border-slate-700/50 transition-colors duration-500 shadow-sm">
                         <div className="flex items-center gap-3">
                           <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-slate-900 dark:text-blue-400">
                              <PenTool size={20} />
                           </div>
                           <div>
                              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">New Design Briefs</h3>
                              <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-medium">24 Projects</p>
                           </div>
                         </div>
                         <ChevronRight size={18} className="text-slate-300 dark:text-slate-600" />
                       </div>
                    </div>
                  </motion.div>
                ) : (
                  <DetailPage 
                    key="detail" 
                    item={selectedItem} 
                    onBack={() => setSelectedItem(null)} 
                    onPlaceOrder={addOrder}
                  />
                )}
              </AnimatePresence>
            </>
          )}
        </div>

        {/* Floating Admin Access Button */}
        {!isAdminMode && (
          <button 
            onClick={() => verifyAdminAccess(() => setIsAdminMode(true))}
            className="absolute bottom-32 right-6 w-9 h-9 rounded-xl bg-white/20 backdrop-blur-xl border border-white/40 flex items-center justify-center text-slate-600 dark:text-white shadow-lg active:scale-90 transition-all z-[60] hover:bg-white/30"
          >
            <Layout size={18} className="opacity-70" />
            <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></div>
          </button>
        )}

        {/* Bottom Nav */}
        {!isAdminMode && (
          <BottomNav 
            activeTab={currentTab}
            onTabChange={setCurrentTab}
            unreadCount={unreadCount}
            selectedItem={selectedItem}
            onClearSelectedItem={() => setSelectedItem(null)}
            isDark={isDark}
          />
        )}

        <HomeIndicator />
      </div>
    </div>
  );
}

// --- Helper Components ---
const NotificationsPage = ({ items, onRead, onGoToOrder }: { 
  items: Notification[]; 
  onRead: (id: string) => void;
  onGoToOrder: (orderId: string) => void;
  key?: string;
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ 
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1]
      }}
      className="px-6 py-4 space-y-6"
    >
      <div className="flex flex-col gap-1">
        <span className="text-[10px] font-black text-slate-900 dark:text-blue-400 tracking-[0.3em]">Update center</span>
        <h2 className="text-2xl font-black text-slate-950 dark:text-white tracking-tighter">Notifikasi</h2>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
           <div className="w-20 h-20 rounded-[32px] bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 flex items-center justify-center mb-6 shadow-sm">
              <Bell size={32} className="text-slate-300 dark:text-slate-700 animate-pulse" />
           </div>
           <p className="text-[10px] font-black text-slate-400 tracking-widest">Belum ada notifikasi</p>
           <p className="text-[9px] text-slate-400 mt-2 max-w-[150px]">Pesan atau update pesanan Anda akan muncul di sini.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((notif, index) => (
            <motion.div 
              layout
              key={notif.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              onClick={() => {
                onRead(notif.id);
                if (notif.orderId) onGoToOrder(notif.orderId);
              }}
              className={`p-5 rounded-[32px] border transition-all cursor-pointer relative overflow-hidden group ${
                !notif.isRead 
                  ? 'bg-blue-50/50 dark:bg-blue-500/10 border-slate-900/20 dark:border-blue-400/20 shadow-lg shadow-slate-900/5' 
                  : 'bg-white dark:bg-white/5 border-slate-100 dark:border-white/10'
              }`}
            >
              {!notif.isRead && (
                <div className="absolute top-0 left-0 w-1.5 h-full bg-slate-900 dark:bg-blue-500" />
              )}
              
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  {!notif.isRead && <div className="w-1.5 h-1.5 rounded-full bg-slate-900 dark:bg-blue-500 animate-pulse" />}
                  <h3 className={`text-[12px] font-black uppercase tracking-tight ${!notif.isRead ? 'text-slate-950 dark:text-white' : 'text-slate-500'}`}>
                    {notif.title}
                  </h3>
                </div>
                <span className="text-[9px] font-bold text-slate-400 uppercase">{notif.timestamp}</span>
              </div>
              
              <p className={`text-[10px] leading-relaxed font-medium mb-3 ${!notif.isRead ? 'text-slate-600 dark:text-slate-300' : 'text-slate-400'}`}>
                {notif.message}
              </p>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100/50 dark:border-white/5">
                <span className="text-[8px] font-black text-slate-900 dark:text-blue-400 uppercase tracking-widest opacity-80 group-hover:opacity-100 transition-opacity">
                  {notif.isRead ? 'Sudah Dibaca' : 'Klik Untuk Detail'}
                </span>
                <ChevronRight size={12} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      )}
      
      <div className="pt-10 text-center pb-20">
        <p className="text-[8px] text-slate-400 uppercase font-black tracking-widest opacity-30">Solutive Design © Notifications</p>
      </div>
    </motion.div>
  );
};

const PortfolioPage = ({ socialLinks }: { socialLinks: any[]; key?: string }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ 
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1]
      }}
      className="px-6 py-4 space-y-6 pb-40"
    >

      {/* External Links Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-[10px] font-black text-slate-400 tracking-[0.3em]">Connected platforms</h3>
          <span className="text-[9px] font-bold text-slate-900 dark:text-blue-400 tracking-widest">{socialLinks.length} Active</span>
        </div>
        
        <div className="grid grid-cols-1 gap-8">
          {socialLinks.map((social: any, index: number) => (
            <motion.div 
              layout
              key={social.id} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative group h-full"
            >
              {/* Dynamic Glow Background */}
              <div className={`absolute inset-x-0 -bottom-6 h-full ${
                social.id === 'behance' ? 'bg-blue-500/10' : 
                social.id === 'pinterest' ? 'bg-red-500/10' : 
                'bg-purple-500/10'
              } blur-[50px] rounded-[50px] -z-10 opacity-0 group-hover:opacity-100 transition-all duration-700 pointer-events-none`}></div>
              
              <div className="bg-white/80 dark:bg-slate-900/40 backdrop-blur-[40px] border border-slate-100 dark:border-white/10 rounded-[42px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.03)] dark:shadow-none relative transition-all duration-500 hover:translate-y-[-6px] flex flex-col h-full ring-1 ring-black/[0.01] dark:ring-white/[0.02]">
                <div className="aspect-[16/8] relative overflow-hidden shrink-0">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent z-10"></div>
                  <img 
                    src={social.preview} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                    alt={social.name} 
                  />
                  
                  {/* Floating Logo Container */}
                  <div className="absolute top-5 left-5 z-20">
                    <div className={`w-11 h-11 rounded-2xl ${social.color} backdrop-blur-md border border-white/40 flex items-center justify-center shadow-xl transition-transform duration-500 group-hover:rotate-6 text-white`}>
                      {social.icon === 'Be' ? (
                        <div className="text-xl font-black">Bē</div>
                      ) : social.icon === 'P' ? (
                        <div className="text-xl font-black">P</div>
                      ) : (
                        <InstagramIcon size={20} />
                      )}
                    </div>
                  </div>

                  <div className="absolute bottom-5 left-6 right-6 z-20 flex justify-between items-end">
                    <div>
                      <h4 className="text-lg font-black text-white tracking-tighter leading-none mb-1">{social.name}</h4>
                      <p className="text-[10px] text-white/70 font-bold tracking-widest">{social.username}</p>
                    </div>
                    <button 
                      onClick={() => window.open(social.url, '_blank')}
                      className="w-9 h-9 rounded-2xl bg-white text-slate-900 flex items-center justify-center shadow-2xl active:scale-90 transition-all hover:bg-slate-950 dark:hover:bg-blue-500 hover:text-white"
                    >
                      <ExternalLink size={16} />
                    </button>
                  </div>
                </div>
                
                <div className="p-6 flex-1 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                      {social.description}
                    </p>
                    
                    {/* Platform Feed Grid */}
                    {social.feed && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-[8px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Platform Feed</span>
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                          </div>
                          <span className="text-[7px] font-bold text-slate-400 dark:text-slate-600 uppercase tracking-widest">
                            {social.lastSync ? `Sync: ${new Date(social.lastSync).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : 'Auto Sync Active'}
                          </span>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          {social.feed.map((img: string, i: number) => (
                            <motion.div 
                              whileHover={{ y: -4, scale: 1.05 }}
                              key={i} 
                              onClick={() => {
                                if (social.feedLinks?.[i]) window.open(social.feedLinks[i], '_blank');
                                else window.open(social.url, '_blank');
                              }}
                              className="aspect-square rounded-2xl overflow-hidden border border-slate-50 dark:border-white/5 shadow-sm group/feed relative cursor-pointer"
                            >
                              <img 
                                src={img} 
                                className="w-full h-full object-cover transition-transform duration-500 group-hover/feed:scale-110" 
                                alt={`Feed ${i}`} 
                              />
                              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/feed:opacity-100 transition-opacity flex items-center justify-center">
                                <ExternalLink size={12} className="text-white" />
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div 
                    className="flex items-center gap-2 cursor-pointer w-fit group/link pt-2" 
                    onClick={() => window.open(social.url, '_blank')}
                  >
                    <span className="text-[9px] font-black text-slate-900 dark:text-blue-400 uppercase tracking-[0.2em] group-hover/link:mr-1 transition-all">
                      Visit {social.name}
                    </span>
                    <ChevronRight size={12} className="text-slate-950 dark:text-blue-400 transition-transform group-hover/link:translate-x-0.5" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const ProfilePage = ({ data }: { data: any; key?: string }) => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".profile-item", {
      opacity: 0,
      y: 20,
      stagger: 0.1,
      duration: 0.8,
      ease: "power3.out"
    });
  }, { scope: container });

  return (
    <motion.div 
      ref={container}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ 
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1]
      }}
      className="px-6 py-4 space-y-8 pb-40"
    >
      <div className="flex flex-col gap-1 profile-item">
        <span className="text-[10px] font-black text-slate-900 dark:text-blue-400 tracking-[0.3em]">Creator hub</span>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter">About me</h2>
      </div>

      {/* Profile Card */}
      <div className="profile-item relative group">
        <div className="absolute inset-0 bg-blue-500/10 blur-[60px] rounded-full opacity-50 -z-10" />
        <div className="bg-white/60 dark:bg-slate-900/40 backdrop-blur-3xl border border-white dark:border-white/10 rounded-[42px] p-8 shadow-xl flex flex-col items-center text-center">
          <div className="relative mb-6">
            <div className="w-28 h-28 rounded-[38px] overflow-hidden border-4 border-white dark:border-slate-800 shadow-2xl rotate-3 group-hover:rotate-0 transition-transform duration-500">
              <img src={data.photo} className="w-full h-full object-cover" alt="Profile" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-green-500 rounded-2xl flex items-center justify-center text-white border-4 border-white dark:border-slate-900 shadow-lg animate-bounce">
              <Check size={20} />
            </div>
          </div>
          <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight mb-2">Solutive design</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-[250px]">
            {data.description}
          </p>
        </div>
      </div>

      {/* Design Skills */}
      <div className="profile-item space-y-6">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-[10px] font-black text-slate-400 tracking-[0.3em]">Design expertise</h3>
          <span className="text-[9px] font-bold text-slate-900 dark:text-blue-400 tracking-widest">Mastery levels</span>
        </div>
        
        <div className="space-y-5 bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-slate-100 dark:border-white/10 rounded-[32px] p-6 shadow-lg shadow-black/[0.02]">
          {data.skills.map((skill: any, idx: number) => (
            <div key={idx} className="space-y-2">
              <div className="flex justify-between items-center text-[10px] font-black tracking-widest">
                <span className="text-slate-500 dark:text-slate-300">{skill.name}</span>
                <span className="text-slate-950 dark:text-blue-400">{skill.level}%</span>
              </div>
              <div className="h-2 w-full bg-slate-50 dark:bg-white/5 rounded-full overflow-hidden border border-slate-100 dark:border-white/5">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{ duration: 1.5, ease: "circOut", delay: 0.5 + (idx * 0.2) }}
                  className="h-full bg-slate-900 dark:bg-blue-500 rounded-full"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Connected Socials */}
      <div className="profile-item space-y-6">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-[10px] font-black text-slate-400 tracking-[0.3em]">Social media</h3>
          <span className="text-[9px] font-bold text-slate-900 dark:text-blue-400 tracking-widest">Let's connect</span>
        </div>
        
        <div className="flex justify-center gap-6">
          <motion.button 
            whileHover={{ y: -5, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => window.open(`https://wa.me/${data.socials.whatsapp}`, '_blank')}
            className="w-14 h-14 rounded-2xl bg-green-500 flex items-center justify-center text-white shadow-lg shadow-green-500/20 transition-all border border-white/20"
          >
            <MessageCircle size={24} />
          </motion.button>
          
          <motion.button 
            whileHover={{ y: -5, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => window.open(`https://instagram.com/${data.socials.instagram}`, '_blank')}
            className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-purple-500/20 transition-all border border-white/20"
          >
            <InstagramIcon size={24} />
          </motion.button>

          <motion.button 
            whileHover={{ y: -5, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => window.open(`https://tiktok.com/@${data.socials.tiktok}`, '_blank')}
            className="w-14 h-14 rounded-2xl bg-black flex items-center justify-center text-white shadow-lg shadow-black/20 transition-all border border-white/20"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
            </svg>
          </motion.button>
        </div>
      </div>
      
      <div className="pt-10 text-center pb-20 profile-item">
        <p className="text-[8px] text-slate-400 uppercase font-black tracking-widest opacity-30">Solutive Design © Portfolio Identity</p>
      </div>
    </motion.div>
  );
};
