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
  Sun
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
}

interface Order {
  id: string;
  itemName: string;
  timestamp: string;
  status: 'pending' | 'accepted' | 'completed';
  formData: {
    namaUsaha: string;
    jenisUsaha: string;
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
  { id: 'logo', name: 'Logo', icon: <PenTool size={28} />, color: '#1E6BFF' },
  { id: 'poster', name: 'Poster', icon: <LucideImage size={28} />, color: '#FF4D4D' },
  { id: 'banner', name: 'Banner', icon: <Flag size={28} />, color: '#4CAF50' },
  { id: 'price', name: 'Pricelist', icon: <BookOpen size={28} />, color: '#FF9800' },
  { id: 'pack', name: 'Packaging', icon: <Package size={28} />, color: '#9C27B0' },
  { id: 'tshirt', name: 'T Shirt', icon: <Shirt size={28} />, color: '#795548' },
];

const BANNERS: BannerItem[] = [
  { id: 1, image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800&h=400', title: 'Summer Sale 50% Off' },
  { id: 2, image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=800&h=400', title: 'Explore New Horizons' },
  { id: 3, image: 'https://images.unsplash.com/photo-1493246507139-91e8bef99c1a?auto=format&fit=crop&q=80&w=800&h=400', title: 'Luxury Travel Deals' },
];

// --- Components ---

const Header = ({ isDark, setIsDark }: { isDark: boolean, setIsDark: (val: boolean) => void }) => {
  const container = useRef<HTMLDivElement>(null);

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
    <div ref={container} className="relative pt-12 pb-10 px-6 bg-gradient-to-br from-[#1E6BFF] via-[#3B82F6] to-[#6366F1] dark:from-[#030712] dark:via-[#111827] dark:to-[#1e293b] rounded-b-[40px] overflow-hidden transition-all duration-700">
      {/* Confetti / Sparkles Decoration */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute sparkle opacity-20"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          >
            <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 0L4.8541 3.1459L8 4L4.8541 4.8541L4 8L3.1459 4.8541L0 4L3.1459 3.1459L4 0Z" fill={i % 2 === 0 ? "white" : "#FFD700"} />
            </svg>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center mb-8 relative z-10 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white/10 backdrop-blur-md border border-white/40 flex items-center justify-center relative group/logo">
            <div className="absolute inset-0 bg-blue-500/40 blur-xl rounded-full animate-logo-glow"></div>
            <img 
              src="https://images.unsplash.com/photo-1627161684458-a62da52b51c3?auto=format&fit=crop&q=80&w=200" 
              alt="Logo"
              className="w-8 h-8 object-contain relative z-10 drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
        <div className="flex-1 bg-white/20 backdrop-blur-lg rounded-full px-4 py-2.5 flex items-center gap-2 border border-white/20 shadow-inner">
          <Search size={18} className="text-white/80" />
          <input 
            type="text" 
            placeholder="Search products..." 
            className="bg-transparent border-none outline-none text-white placeholder:text-white/70 text-sm w-full font-medium"
          />
        </div>
        <div className="flex gap-2.5 ml-4">
          <button 
            onClick={() => setIsDark(!isDark)}
            className="text-white relative bg-white/20 p-2.5 rounded-full border border-white/20 hover:bg-white/30 transition-colors"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>

      <div className="relative z-10 text-white">
        <h1 className="text-sm font-normal uppercase tracking-[0.2em] opacity-80 mb-1">Welcome,</h1>
        <p className="text-3xl font-bold leading-tight tracking-tight">Let's Work Together!</p>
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
          className="relative z-10 p-3.5 rounded-2xl transition-all duration-300 transform-gpu group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]" 
          style={{ color: item.color }}
        >
          {item.icon}
        </div>
      </div>
      <span className="text-[10px] font-medium text-gray-500 dark:text-slate-400 text-center uppercase tracking-[0.2em] group-hover:text-primary dark:group-hover:text-blue-300 transition-all duration-300 opacity-60 group-hover:opacity-100 italic group-hover:translate-y-[-2px]">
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
      <div className="bg-white/10 dark:bg-white/[0.04] backdrop-blur-2xl rounded-[40px] p-8 shadow-[0_30px_60px_rgba(0,0,0,0.12),inset_0_1px_1px_rgba(255,255,255,0.7)] dark:shadow-[0_40px_80px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.08)] border border-white/50 dark:border-white/10 grid grid-cols-3 gap-y-10 gap-x-4 ring-1 ring-black/[0.02] dark:ring-white/[0.05] transition-all duration-500">
        {MENU_ITEMS.map((item, index) => (
          <InteractiveMenuItem key={item.id} item={item} index={index} isDark={isDark} onSelect={onSelect} />
        ))}
      </div>
    </div>
  );
};

const PromoCarousel = ({ isDark }: { isDark: boolean }) => {
  const [current, setCurrent] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragX = useMotionValue(0);

  useEffect(() => {
    if (isDragging) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % BANNERS.length);
    }, 2000); // Changed to 2 seconds
    return () => clearInterval(timer);
  }, [current, isDragging]);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % BANNERS.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + BANNERS.length) % BANNERS.length);

  const onDragEnd = () => {
    setIsDragging(false);
    const x = dragX.get();
    if (x <= -50) {
      nextSlide();
    } else if (x >= 50) {
      prevSlide();
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="relative aspect-[16/9] w-full rounded-[40px] overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.12)] dark:shadow-[0_40px_80px_rgba(0,0,0,0.6)] transition-all duration-500 border border-white/40 dark:border-white/10 bg-white/10 dark:bg-white/[0.04] backdrop-blur-2xl group/carousel">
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
            className="absolute inset-0 cursor-grab active:cursor-grabbing touch-pan-y"
          >
            <img 
              src={BANNERS[current].image} 
              alt={BANNERS[current].title}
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
                {BANNERS[current].title}
              </motion.h3>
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
            className="w-11 h-11 rounded-2xl bg-white/40 dark:bg-white/[0.06] backdrop-blur-xl border border-white/60 dark:border-white/10 flex items-center justify-center text-primary dark:text-blue-400 transition-all duration-300 hover:bg-white/60 dark:hover:bg-white/[0.1] active:scale-90 shadow-md ring-1 ring-black/[0.03] dark:ring-white/[0.02]"
          >
            <ChevronLeft size={20} />
          </button>
          <button 
            onClick={nextSlide}
            className="w-11 h-11 rounded-2xl bg-white/40 dark:bg-white/[0.06] backdrop-blur-xl border border-white/60 dark:border-white/10 flex items-center justify-center text-primary dark:text-blue-400 transition-all duration-300 hover:bg-white/60 dark:hover:bg-white/[0.1] active:scale-90 shadow-md ring-1 ring-black/[0.03] dark:ring-white/[0.02]"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Sleek Pagination Dots */}
        <div className="flex items-center gap-2 bg-white/20 dark:bg-white/5 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/40 dark:border-white/10">
          {BANNERS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all duration-500 transform-gpu ${
                current === i 
                  ? 'w-8 bg-primary dark:bg-blue-500 shadow-[0_0_12px_rgba(30,107,255,0.4)]' 
                  : 'w-2 bg-gray-300 dark:bg-slate-700 hover:bg-gray-400 dark:hover:bg-slate-600'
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
  onClearSelectedItem 
}: { 
  activeTab: string; 
  onTabChange: (tab: any) => void; 
  unreadCount: number;
  selectedItem: any;
  onClearSelectedItem: () => void;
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
      className="absolute bottom-8 left-6 right-6 bg-white/25 dark:bg-black/35 backdrop-blur-[60px] saturate-[200%] border-[0.8px] border-white/40 dark:border-white/10 px-2 py-3 flex justify-around items-center z-50 rounded-[35px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.2),inset_0_1px_2px_rgba(255,255,255,0.7),inset_0_-1px_1px_rgba(0,0,0,0.05)] ring-1 ring-black/5 dark:ring-white/5 transition-all duration-500"
    >
      <div 
        ref={pillRef}
        className="absolute w-[50px] h-[50px] bg-white/80 dark:bg-white/15 backdrop-blur-[20px] rounded-[22px] -z-10 pointer-events-none shadow-[0_4px_12px_rgba(0,0,0,0.1),inset_0_1px_2px_rgba(255,255,255,1)] border-[0.5px] border-white/80 dark:border-white/20 top-0 left-0 opacity-0"
      >
        <div className="absolute inset-0 rounded-[22px] bg-blue-500/10 blur-2xl animate-pulse"></div>
        {/* Specular highlight for the pill */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-white/50 blur-[0.5px]"></div>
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
                initial={{ opacity: 0, y: 10, scale: 0.8 }}
                animate={{ opacity: 1, y: -48, scale: 1 }}
                exit={{ opacity: 0, y: 0, scale: 0.8 }}
                className="absolute pointer-events-none z-50"
              >
                <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-md border border-white/20 dark:border-slate-700 px-3.5 py-1.5 rounded-full shadow-[0_10px_20px_rgba(0,0,0,0.1)]">
                  <span className="text-[9px] font-black text-primary dark:text-blue-400 uppercase tracking-[0.25em] whitespace-nowrap">
                    {nav.label}
                  </span>
                </div>
                {/* Tooltip Arrow */}
                <div className="w-2.5 h-2.5 bg-white/90 dark:bg-slate-800/90 rotate-45 border-r border-b border-white/20 dark:border-slate-700 mx-auto -mt-1 shadow-sm" />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="nav-icon-wrapper w-10 h-10 flex items-center justify-center transform-gpu relative z-10 transition-colors duration-300">
            <div className={active === nav.id ? 'text-primary dark:text-blue-400' : 'text-gray-400 dark:text-slate-500 opacity-60'}>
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
    const isPoster = item.name === 'POSTER';
    
    let text = `*FORMAT ORDER DESAIN ${item.name.toUpperCase()}*\n\n`;
    text += `*Nama Usaha:* ${formData.namaUsaha || '-'}\n`;
    text += `*Jenis Usaha:* ${formData.jenisUsaha || '-'}\n`;
    
    if (isPoster) {
      text += `*Ukuran Desain:* ${formData.ukuran || '-'}\n`;
    } else {
      text += `*Slogan/Tagline:* ${formData.slogan || '-'}\n`;
    }
    
    text += `*Konsep/Tema:* ${formData.konsep || '-'}\n`;
    text += `*Kombinasi Warna:* ${formData.warna || '-'}\n\n`;
    text += `_Catatan: Saya telah menyiapkan referensi foto untuk dikirimkan._`;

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
      title: <p className="text-lg font-black uppercase tracking-tighter">Order Berhasil!</p>,
      html: <p className="text-xs text-gray-500">Form order Anda telah dikirim ke WhatsApp admin.</p>,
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
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="p-6 pb-32"
    >
      <div className="flex items-center gap-4 mb-6">
        <button 
          onClick={onBack}
          className="w-10 h-10 rounded-2xl flex items-center justify-center bg-white/10 dark:bg-white/5 backdrop-blur-xl border border-white/40 dark:border-white/10 text-gray-800 dark:text-white transition-all active:scale-90"
        >
          <ChevronLeft size={20} />
        </button>
        <span className="text-xs font-bold text-gray-400 uppercase tracking-[0.3em]">Portofolio</span>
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
        <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight leading-none mb-2">
          Desain {item.name}
        </h2>
        <div className="flex items-center gap-2 mb-4">
           <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: item.color }}></span>
           <span className="text-[10px] text-gray-500 uppercase font-black tracking-widest">{item.name} Premium Service</span>
        </div>

        <div className="space-y-4 mt-4 bg-white/5 dark:bg-white/[0.02] p-5 rounded-[24px] border border-white/10">
          <div className="flex items-center gap-3.5 text-[11px] font-medium text-gray-600 dark:text-slate-400">
            <div className="w-5 flex justify-center">
              <Users size={16} className="text-primary dark:text-blue-400 shrink-0" />
            </div>
            <span>Briefing / Konsultasi Konsep</span>
          </div>
          <div className="flex items-center gap-3.5 text-[11px] font-medium text-gray-600 dark:text-slate-400">
            <div className="w-5 flex justify-center">
              <CreditCard size={16} className="text-primary dark:text-blue-400 shrink-0" />
            </div>
            <span>Payment / DP</span>
          </div>
          <div className="flex items-center gap-3.5 text-[11px] font-medium text-gray-600 dark:text-slate-400">
            <div className="w-5 flex justify-center">
              <RefreshCw size={16} className="text-primary dark:text-blue-400 shrink-0" />
            </div>
            <span>Desain di proses</span>
          </div>
          <div className="flex items-start gap-3.5 text-[11px] font-medium text-gray-600 dark:text-slate-400 leading-relaxed">
            <div className="w-5 flex justify-center mt-0.5">
              <Clock size={16} className="text-primary dark:text-blue-400 shrink-0" />
            </div>
            <span>Proses pengerjaan (Non Express) minimal 1x24 jam sesuai antrian.</span>
          </div>
          <div className="flex items-center gap-3.5 text-[11px] font-bold text-gray-700 dark:text-slate-200">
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
          className="w-full px-6 py-5 flex items-center justify-between text-gray-900 dark:text-white hover:bg-white/5 transition-colors"
        >
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-blue-500/10 text-primary dark:text-blue-400">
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
                    <h4 className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-wider mb-2">{step.title}</h4>
                    {step.details.map((detail, dIdx) => (
                      <p key={dIdx} className="text-[11px] text-gray-500 dark:text-slate-400 leading-relaxed mb-1">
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
      <div className="mt-8 bg-white/10 dark:bg-white/[0.03] backdrop-blur-3xl rounded-[32px] border border-white/40 dark:border-white/10 p-6 shadow-xl">
        <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-green-500/10 text-green-500 flex items-center justify-center">
            <Send size={16} />
          </div>
          Format Order
        </h3>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Nama Usaha</label>
            <input 
              type="text" 
              name="namaUsaha"
              value={formData.namaUsaha}
              onChange={handleInputChange}
              placeholder="Contoh: Solutive Design"
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3.5 text-sm text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Jenis Usaha</label>
            <input 
              type="text" 
              name="jenisUsaha"
              value={formData.jenisUsaha}
              onChange={handleInputChange}
              placeholder="Contoh: Food & Beverage"
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3.5 text-sm text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Konsep / Tema</label>
            <textarea 
              name="konsep"
              value={formData.konsep}
              onChange={handleInputChange}
              placeholder="Jelaskan keinginan konsep logo Anda..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3.5 text-sm text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all min-h-[100px]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">
              {item.name === 'POSTER' ? 'Ukuran Desain' : 'Slogan / Tagline'}
            </label>
            <input 
              type="text" 
              name={item.name === 'POSTER' ? 'ukuran' : 'slogan'}
              value={item.name === 'POSTER' ? formData.ukuran : formData.slogan}
              onChange={handleInputChange}
              placeholder={item.name === 'POSTER' ? "Contoh: A3, 1080x1920px..." : "Text tambahan di bawah logo..."}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3.5 text-sm text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Kombinasi Warna</label>
            <input 
              type="text" 
              name="warna"
              value={formData.warna}
              onChange={handleInputChange}
              placeholder="Warna dominan yang diinginkan..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3.5 text-sm text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Referensi Logo</label>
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
              <Upload className={`mb-2 ${refFile ? 'text-green-500' : 'text-gray-400'}`} size={24} />
              <p className="text-[11px] text-gray-500 font-bold uppercase tracking-widest text-center">
                {refFile ? refFile.name : 'Upload Foto Referensi (Max 10MB)'}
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
          Order Sekarang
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
  return (
    <div className="bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 p-5 rounded-[28px] shadow-sm relative overflow-hidden transition-all duration-300">
      <div className="flex justify-between items-start mb-3" onClick={onToggle}>
        <div className="cursor-pointer">
          <h4 className="text-sm font-black text-gray-900 dark:text-white flex items-center gap-2">
            {order.formData.namaUsaha}
            {order.status === 'accepted' && <CheckCircle size={14} className="text-green-500" />}
          </h4>
          <p className="text-[10px] text-primary font-bold uppercase tracking-widest">{order.itemName}</p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="text-[9px] text-gray-400 dark:text-slate-500 font-medium">{order.timestamp}</span>
          <ChevronDown size={14} className={`text-gray-300 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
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
            <div className="pt-4 border-t border-gray-50 dark:border-white/5 mt-2 space-y-5">
              <h5 className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-2">Detail Data Pesanan</h5>
              
              <div className="grid grid-cols-2 gap-y-4 gap-x-4">
                <div className="space-y-0.5">
                  <p className="text-[8px] text-gray-400 uppercase font-black tracking-widest">Nama Usaha</p>
                  <p className="text-xs text-gray-800 dark:text-slate-200 font-bold">{order.formData.namaUsaha}</p>
                </div>
                <div className="space-y-0.5">
                  <p className="text-[8px] text-gray-400 uppercase font-black tracking-widest">Jenis Usaha</p>
                  <p className="text-xs text-gray-800 dark:text-slate-200 font-bold">{order.formData.jenisUsaha}</p>
                </div>
                <div className="space-y-0.5">
                  <p className="text-[8px] text-gray-400 uppercase font-black tracking-widest">Warna</p>
                  <p className="text-xs text-gray-800 dark:text-slate-200 font-bold">{order.formData.warna}</p>
                </div>
                <div className="space-y-0.5">
                  <p className="text-[8px] text-gray-400 uppercase font-black tracking-widest">
                    {order.itemName === 'POSTER' ? 'Ukuran' : 'Slogan'}
                  </p>
                  <p className="text-xs text-gray-800 dark:text-slate-200 font-bold">
                    {order.itemName === 'POSTER' ? order.formData.ukuran : order.formData.slogan}
                  </p>
                </div>
                <div className="space-y-1 col-span-2">
                  <p className="text-[8px] text-gray-400 uppercase font-black tracking-widest">Konsep / Tema</p>
                  <div className="bg-gray-50 dark:bg-white/[0.03] p-3 rounded-2xl border border-gray-100 dark:border-white/5">
                    <p className="text-xs text-gray-600 dark:text-slate-300 font-medium leading-relaxed">{order.formData.konsep}</p>
                  </div>
                </div>
                {order.refImage && (
                  <div className="col-span-2 space-y-2">
                    <p className="text-[8px] text-gray-400 uppercase font-black tracking-widest">Referensi Gambar</p>
                    <div className="aspect-[3/2] w-full rounded-[24px] overflow-hidden bg-gray-100 dark:bg-white/5 border border-white/10 shadow-inner group/img">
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
            <div className="flex gap-2 mt-6 pt-4 border-t border-gray-50 dark:border-white/5">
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

const AdminPage = ({ orders, portfolioItems, socialLinks, setSocialLinks, setPortfolioItems, onBack, setOrders }: { 
  orders: Order[]; 
  portfolioItems: PortfolioItem[]; 
  socialLinks: any[];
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
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-6 pb-32 min-h-full"
    >
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="w-10 h-10 rounded-2xl flex items-center justify-center bg-gray-100 dark:bg-white/5 text-gray-800 dark:text-white transition-all active:scale-90"
          >
            <ChevronLeft size={20} />
          </button>
          <h2 className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-tighter">Admin Panel</h2>
        </div>
        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
          <Settings size={18} />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-8 bg-gray-100 dark:bg-white/5 p-1.5 rounded-2xl">
        {(['dashboard', 'manage', 'banners'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
              activeTab === tab 
                ? 'bg-white dark:bg-white/10 text-primary dark:text-blue-400 shadow-sm' 
                : 'text-gray-400 dark:text-slate-500'
            }`}
          >
            {tab === 'dashboard' ? 'Orders' : tab === 'manage' ? 'Inventory' : 'Banners'}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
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
                  <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest">Pesanan Baru (Pending)</h3>
                </div>
                <span className="text-[9px] font-black text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-full">
                  {orders.filter(o => o.status === 'pending').length}
                </span>
              </div>
              
              {orders.filter(o => o.status === 'pending').length === 0 ? (
                <div className="py-8 border-2 border-dashed border-gray-100 dark:border-white/5 rounded-[32px] flex flex-col items-center justify-center text-center opacity-60">
                   <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Tidak ada pesanan baru</p>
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
                  <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest">Pesanan Diterima</h3>
                </div>
                <span className="text-[9px] font-black text-green-500 bg-green-500/10 px-2 py-0.5 rounded-full">
                  {orders.filter(o => o.status === 'accepted').length}
                </span>
              </div>
              
              {orders.filter(o => o.status === 'accepted').length === 0 ? (
                <div className="py-8 border-2 border-dashed border-gray-100 dark:border-white/5 rounded-[32px] flex flex-col items-center justify-center text-center opacity-60">
                   <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Belum ada pesanan yang diterima</p>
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
              <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest">Portfolio List</h3>
              <button 
                onClick={() => setIsAddingPorto(!isAddingPorto)}
                className="w-8 h-8 rounded-xl bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/20 active:scale-90 transition-all"
              >
                <Plus size={18} />
              </button>
            </div>

            {isAddingPorto && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                className="bg-gray-50 dark:bg-white/[0.03] border border-gray-100 dark:border-white/10 p-5 rounded-[28px] space-y-4 overflow-hidden"
              >
                <input 
                  type="text" 
                  placeholder="Portfolio Name" 
                  value={newPorto.name}
                  onChange={(e) => setNewPorto({...newPorto, name: e.target.value})}
                  className="w-full bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-xs text-gray-800 dark:text-white focus:outline-none"
                />
                <input 
                  type="text" 
                  placeholder="Detail / Description" 
                  value={newPorto.detail}
                  onChange={(e) => setNewPorto({...newPorto, detail: e.target.value})}
                  className="w-full bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-xs text-gray-800 dark:text-white focus:outline-none"
                />
                <select 
                  value={newPorto.category}
                  onChange={(e) => setNewPorto({...newPorto, category: e.target.value})}
                  className="w-full bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-xs text-gray-800 dark:text-white focus:outline-none"
                >
                  <option value="Logo">Logo</option>
                  <option value="Poster">Poster</option>
                  <option value="Banner">Banner</option>
                </select>
                <div className="flex gap-2">
                   <button 
                    onClick={handleAddPorto}
                    className="flex-1 bg-primary py-2.5 rounded-xl text-[10px] font-black text-white uppercase tracking-widest"
                   >
                     Save Porto
                   </button>
                   <button 
                    onClick={() => setIsAddingPorto(false)}
                    className="flex-1 bg-gray-200 dark:bg-white/5 py-2.5 rounded-xl text-[10px] font-black text-gray-500 uppercase tracking-widest"
                   >
                     Cancel
                   </button>
                </div>
              </motion.div>
            )}

            <div className="grid grid-cols-2 gap-4">
              {portfolioItems.map((item) => (
                <div key={item.id} className="relative group bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-[28px] p-3 shadow-sm">
                  <div className="aspect-square rounded-2xl overflow-hidden mb-3 bg-gray-100 dark:bg-white/5">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <h4 className="text-[11px] font-black text-gray-900 dark:text-white mb-0.5">{item.name}</h4>
                  <p className="text-[9px] text-gray-400 dark:text-slate-500 uppercase font-bold tracking-tighter">{item.category}</p>
                  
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
            <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-900/30">
               <div className="flex items-center gap-2 mb-2">
                  <LucideImage size={14} className="text-primary" />
                  <h3 className="text-[10px] font-black text-gray-900 dark:text-white uppercase tracking-widest">Liquid Glass Banners</h3>
               </div>
               <p className="text-[9px] text-gray-500 leading-relaxed italic font-medium">Ubah gambar preview/banner untuk masing-masing platform sosial di halaman Portfolio.</p>
            </div>

            {socialLinks.map((link: any, index: number) => (
              <div key={link.id} className="p-5 bg-white dark:bg-white/5 rounded-[28px] border border-gray-100 dark:border-white/10 space-y-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-xl ${link.color} flex items-center justify-center text-white text-[10px] font-black shadow-lg`}>
                      {link.icon === 'Be' ? 'Bē' : link.icon === 'P' ? 'P' : <InstagramIcon size={14} />}
                    </div>
                    <div>
                      <h4 className="text-[11px] font-black text-gray-900 dark:text-white uppercase leading-none mb-1">{link.name}</h4>
                      <p className="text-[8px] text-gray-400 uppercase font-bold tracking-widest">{link.username}</p>
                    </div>
                  </div>
                </div>

                <div className="relative aspect-video rounded-2xl overflow-hidden bg-gray-100 dark:bg-white/5 border border-white/10 shadow-inner group">
                  <img src={link.preview} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Preview" />
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/60 to-transparent">
                     <span className="text-[8px] font-black text-white uppercase tracking-widest bg-white/20 backdrop-blur-md px-2 py-1 rounded-lg">Current Preview</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[8px] font-black text-gray-400 uppercase tracking-widest px-1">Banner Image URL</label>
                  <div className="flex gap-2">
                    <input 
                      type="text"
                      value={link.preview}
                      onChange={(e) => {
                        const newLinks = [...socialLinks];
                        newLinks[index].preview = e.target.value;
                        setSocialLinks(newLinks);
                      }}
                      className="flex-1 bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-white/5 px-4 py-3 rounded-xl text-[10px] focus:ring-2 focus:ring-primary/30 outline-none transition-all dark:text-white font-medium"
                      placeholder="Masukkan URL Gambar..."
                    />
                    <div className="p-3 bg-gray-100 dark:bg-white/5 text-gray-400 rounded-xl">
                      <LucideImage size={16} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            <div className="pt-4 text-center">
              <p className="text-[8px] text-gray-400 uppercase font-black tracking-widest opacity-40">Solutive Design © Admin Panel</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [currentTab, setCurrentTab] = useState<'home' | 'notifications'>('home');
  
  // Data Persistence
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('sdesign_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>(() => {
    const saved = localStorage.getItem('sdesign_portfolio');
    return saved ? JSON.parse(saved) : [];
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('sdesign_notifications');
    return saved ? JSON.parse(saved) : [];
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
        preview: 'https://images.unsplash.com/photo-1541462612746-96359240f353?auto=format&fit=crop&q=80&w=800'
      },
      {
        id: 'pinterest',
        name: 'Pinterest',
        username: 'solutivedesignofficial',
        url: 'https://id.pinterest.com/solutivedesignofficial/',
        icon: 'P',
        color: 'bg-red-600',
        description: 'Curated design inspirations, moodboards, and creative visual assets.',
        preview: 'https://images.unsplash.com/photo-1493421419110-74f4e85ba124?auto=format&fit=crop&q=80&w=800'
      },
      {
        id: 'instagram',
        name: 'Instagram',
        username: '@solutive.design',
        url: 'https://www.instagram.com/solutive.design/',
        icon: 'IG',
        color: 'bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600',
        description: 'Daily design updates, process videos, and my latest commercial works.',
        preview: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800'
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('sdesign_social_links', JSON.stringify(socialLinks));
  }, [socialLinks]);

  useEffect(() => {
    localStorage.setItem('sdesign_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('sdesign_portfolio', JSON.stringify(portfolioItems));
  }, [portfolioItems]);

  useEffect(() => {
    localStorage.setItem('sdesign_notifications', JSON.stringify(notifications));
  }, [notifications]);

  const addOrder = (order: Order) => {
    setOrders(prev => [order, ...prev]);
    
    // Auto-create notification
    const newNotif: Notification = {
      id: Math.random().toString(36).substring(7),
      title: 'Pesanan Baru Masuk!',
      message: `Ada pesanan baru ${order.itemName} dari ${order.formData.namaUsaha}.`,
      timestamp: new Date().toLocaleString(),
      isRead: false,
      orderId: order.id
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className={`min-h-screen ${isDark ? 'dark bg-[#030712]' : 'bg-gray-100'} flex items-center justify-center p-4 transition-colors duration-700`}>
      {/* Mobile Frame Container */}
      <div id="mobile-frame" className="relative w-full max-w-[400px] h-[750px] bg-white dark:bg-slate-900 rounded-[40px] overflow-hidden no-scrollbar scroll-smooth soft-shadow border-[8px] border-gray-900 dark:border-slate-950 shadow-2xl flex flex-col overscroll-contain transition-all duration-700">
        
        {/* Content View */}
        <div className="flex-1 pb-24 overflow-y-auto no-scrollbar scroll-smooth">
          {isAdminMode ? (
            <AdminPage 
              orders={orders} 
              portfolioItems={portfolioItems} 
              socialLinks={socialLinks}
              setSocialLinks={setSocialLinks}
              setPortfolioItems={setPortfolioItems}
              setOrders={setOrders}
              onBack={() => setIsAdminMode(false)}
            />
          ) : (
            <>
              <Header isDark={isDark} setIsDark={setIsDark} />
              <AnimatePresence mode="wait">
                {currentTab === 'notifications' ? (
                  <NotificationsPage 
                    key="notif"
                    items={notifications}
                    onRead={markNotificationRead}
                    onGoToOrder={(orderId) => {
                      setIsAdminMode(true);
                    }}
                  />
                ) : currentTab === 'store' ? (
                  <PortfolioPage key="portfolio" socialLinks={socialLinks} />
                ) : !selectedItem ? (
                  <motion.div
                    key="home"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                  >
                    <ServiceGrid isDark={isDark} onSelect={setSelectedItem} />
                    
                    <div className="px-6 mt-8">
                      <h2 className="text-sm font-semibold text-gray-500 dark:text-slate-500 uppercase tracking-[0.2em] mb-4">Highlights</h2>
                      <PromoCarousel isDark={isDark} />
                    </div>

                    <div className="px-6 mb-8 text-center mt-12">
                      <p className="text-[10px] text-gray-400 dark:text-slate-500 font-normal tracking-[0.3em] uppercase mb-2">
                        Solutive Design
                      </p>
                      <p className="text-sm text-gray-700 dark:text-slate-300 font-normal">
                        Let's make it a <span className="font-bold underline decoration-blue-500 decoration-2 underline-offset-4">great one</span>
                      </p>
                    </div>

                    {/* Additional placeholder for scrollability */}
                    <div className="px-6 mb-4">
                       <div className="bg-gray-50 dark:bg-slate-800/50 rounded-2xl p-4 flex items-center justify-between border border-gray-100 dark:border-slate-700/50 transition-colors duration-500">
                         <div className="flex items-center gap-3">
                           <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-primary dark:text-blue-400">
                              <PenTool size={20} />
                           </div>
                           <div>
                              <h3 className="text-sm font-bold text-gray-800 dark:text-slate-100">New Design Briefs</h3>
                              <p className="text-[10px] text-gray-400 dark:text-slate-500 uppercase font-medium">24 Projects</p>
                           </div>
                         </div>
                         <ChevronRight size={18} className="text-gray-300 dark:text-slate-600" />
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
            onClick={() => setIsAdminMode(true)}
            className="absolute bottom-28 right-6 w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-xl border border-white/40 flex items-center justify-center text-gray-600 dark:text-white shadow-lg active:scale-90 transition-all z-[60] hover:bg-white/30"
          >
            <Layout size={22} className="opacity-70" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></div>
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
          />
        )}

        {/* Status Bar / Notch Mock */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-2xl z-50 flex items-center justify-center">
          <div className="w-12 h-1 bg-gray-800 rounded-full"></div>
        </div>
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
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="px-6 py-4 space-y-6"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-tighter">Notifications</h2>
        <div className="px-3 py-1 bg-primary/10 rounded-full">
           <span className="text-[10px] font-black text-primary uppercase">{items.length} Messages</span>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center opacity-40">
           <Bell size={48} className="mb-4 text-gray-300 dark:text-slate-700" />
           <p className="text-xs font-black uppercase tracking-widest">No notifications</p>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((notif) => (
            <div 
              key={notif.id}
              onClick={() => {
                onRead(notif.id);
                if (notif.orderId) onGoToOrder(notif.orderId);
              }}
              className={`p-5 rounded-[28px] border transition-all cursor-pointer relative overflow-hidden ${
                notif.isRead 
                  ? 'bg-white dark:bg-white/5 border-gray-100 dark:border-white/5 text-gray-400 dark:text-slate-500' 
                  : 'bg-white dark:bg-blue-900/10 border-blue-100 dark:border-blue-900/30 text-gray-800 dark:text-white shadow-sm ring-1 ring-blue-500/10'
              }`}
            >
              {!notif.isRead && (
                <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
              )}
              <div className="flex justify-between items-start mb-2">
                <h3 className={`text-sm font-black ${!notif.isRead ? 'text-primary dark:text-blue-400' : ''}`}>{notif.title}</h3>
                <span className="text-[9px] font-medium opacity-60">{notif.timestamp}</span>
              </div>
              <p className="text-[11px] leading-relaxed font-medium">
                {notif.message}
              </p>
              {!notif.isRead && (
                <div className="mt-3 flex items-center gap-1.5 text-primary dark:text-blue-400">
                  <span className="text-[9px] font-black uppercase tracking-widest">Mark as read</span>
                  <ChevronRight size={10} />
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

const PortfolioPage = ({ socialLinks }: { socialLinks: any[]; key?: string }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="px-6 py-4 space-y-10 pb-40"
    >
      {/* Profile Header */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-[28px] bg-gradient-to-br from-blue-500 to-purple-500 p-0.5 shadow-xl">
             <div className="w-full h-full rounded-[26px] overflow-hidden border-2 border-white dark:border-slate-900">
                <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200" alt="Profile" className="w-full h-full object-cover" />
             </div>
          </div>
          <div>
            <h2 className="text-2xl font-black text-gray-900 dark:text-white uppercase tracking-tighter leading-none mb-1">Alfin Ikhya</h2>
            <div className="flex flex-col gap-1">
               <div className="flex items-center gap-1.5 text-gray-400 dark:text-slate-500">
                  <Package size={10} />
                  <span className="text-[9px] font-bold uppercase tracking-widest">Graphic & UI Designer</span>
               </div>
               <div className="flex items-center gap-1.5 text-gray-400 dark:text-slate-500">
                  <ExternalLink size={10} />
                  <span className="text-[9px] font-bold uppercase tracking-widest">solutivedesign.com</span>
               </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
           <button onClick={() => window.open('http://behance.net/alfinikhyaul', '_blank')} className="flex-1 bg-primary text-white py-3.5 rounded-[22px] text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-primary/20 active:scale-95 transition-all">Follow All</button>
           <button className="flex-1 bg-white/40 dark:bg-white/5 backdrop-blur-xl text-gray-900 dark:text-white py-3.5 rounded-[22px] text-[10px] font-black uppercase tracking-[0.2em] border border-white/40 dark:border-white/10 active:scale-95 transition-all">My CV</button>
        </div>
      </div>

      {/* External Links Section */}
      <div className="space-y-6">
        <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] px-1">Connected Platforms</h3>
        
        <div className="space-y-8">
          {socialLinks.map((social: any) => (
            <div key={social.id} className="relative group">
              <div className={`absolute inset-x-0 -bottom-4 h-40 ${social.id === 'behance' ? 'bg-blue-500/10' : social.id === 'pinterest' ? 'bg-red-500/10' : 'bg-purple-500/10'} blur-[60px] rounded-full -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700`}></div>
              
              <div className="bg-white/40 dark:bg-white/5 backdrop-blur-[60px] border border-white/50 dark:border-white/10 rounded-[40px] overflow-hidden shadow-2xl relative transition-all duration-500 hover:shadow-primary/5">
                <div className="aspect-[16/8] relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent z-10"></div>
                  <img 
                    src={social.preview} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                    alt={social.name} 
                  />
                  
                  {/* Floating Logo */}
                  <div className="absolute top-4 left-4 z-20">
                    <div className={`w-12 h-12 rounded-2xl ${social.color} backdrop-blur-3xl border border-white/40 flex items-center justify-center shadow-2xl transition-transform duration-500 group-hover:rotate-6 text-white`}>
                      {social.icon === 'Be' ? (
                        <div className="text-xl font-black italic">Bē</div>
                      ) : social.icon === 'P' ? (
                        <div className="text-xl font-black italic">P</div>
                      ) : (
                        <InstagramIcon size={20} />
                      )}
                    </div>
                  </div>

                  <div className="absolute bottom-4 left-6 right-6 z-20 flex justify-between items-end">
                    <div>
                      <h4 className="text-base font-black text-white uppercase tracking-tighter leading-none mb-1">{social.name}</h4>
                      <p className="text-[10px] text-white/70 font-bold uppercase tracking-widest">{social.username}</p>
                    </div>
                    <button 
                      onClick={() => window.open(social.url, '_blank')}
                      className="w-10 h-10 rounded-2xl bg-white text-gray-900 flex items-center justify-center shadow-xl active:scale-90 transition-all hover:bg-primary hover:text-white"
                    >
                      <ExternalLink size={18} />
                    </button>
                  </div>
                </div>
                
                <div className="p-5">
                  <p className="text-[11px] text-gray-600 dark:text-slate-400 leading-relaxed font-medium">
                    {social.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
