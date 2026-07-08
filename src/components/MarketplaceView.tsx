import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, 
  Camera, 
  ShoppingBag, 
  ChevronRight, 
  Plus, 
  Moon, 
  Briefcase, 
  Archive, 
  Sparkles, 
  Smartphone, 
  Dumbbell, 
  Award, 
  Grid2X2, 
  Clock, 
  Flame,
  MessageSquare,
  HelpCircle,
  ThumbsUp,
  RotateCcw
} from "lucide-react";
import { Product } from "../types";
import { MOCK_PRODUCTS, CATEGORIES } from "../data";

interface MarketplaceViewProps {
  onSelectProduct: (p: Product) => void;
  onAddDirectToCart: (p: Product) => void;
  onNavigateTab: (tabIndex: number) => void;
  cartCount: number;
}

// Icon helper function for Category items
function getCategoryIcon(iconName: string, className: string) {
  switch (iconName) {
    case "Moon": return <Moon className={className} />;
    case "Briefcase": return <Briefcase className={className} />;
    case "Archive": return <Archive className={className} />;
    case "Sparkles": return <Sparkles className={className} />;
    case "Smartphone": return <Smartphone className={className} />;
    case "Dumbbell": return <Dumbbell className={className} />;
    case "Award": return <Award className={className} />;
    default: return <Grid2X2 className={className} />;
  }
}

export default function MarketplaceView({ 
  onSelectProduct, 
  onAddDirectToCart, 
  onNavigateTab, 
  cartCount 
}: MarketplaceViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  // Flash Sale countdown timer
  const [timeLeft, setTimeLeft] = useState({ h: 2, m: 14, s: 55 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.s > 0) {
          return { ...prev, s: prev.s - 1 };
        } else if (prev.m > 0) {
          return { ...prev, m: prev.m - 1, s: 59 };
        } else if (prev.h > 0) {
          return { h: prev.h - 1, m: 59, s: 59 };
        } else {
          return { h: 2, m: 14, s: 55 }; // loop
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Filter products based on search query and category
  const filteredProducts = MOCK_PRODUCTS.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory ? product.category === selectedCategory : true;
    // Don't duplicate horizontal items in vertical listing or show them categorized
    return matchesSearch && matchesCategory;
  });

  // Hot recommended products for horizontal list
  const horizontalProducts = MOCK_PRODUCTS.filter(p => !p.isFlashSale).slice(0, 3);
  
  // Flash sale products
  const flashSaleProducts = MOCK_PRODUCTS.filter(p => p.isFlashSale);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleQuickAdd = (e: React.MouseEvent, p: Product) => {
    e.stopPropagation();
    onAddDirectToCart(p);
    setToastMessage(`成功加入假购物车！省下了 ￥${p.price.toFixed(2)}`);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  // Fun helper for floating Mascot interactions
  const [mascotBubble, setMascotBubble] = useState<string | null>(null);
  const mascotQuotes = [
    "不发货，是我对你钱包最深沉的温柔。☕",
    "快来假买个空气净化器，净化一下空气中的物欲！",
    "点击下方的‘购物车’假结算，立即体验‘零成本，大满足’！",
    "你知道吗？不买立省100%！",
    "今天又是保卫你信用卡额度的完美一天！🛡️"
  ];

  const handleMascotClick = () => {
    const randomQuote = mascotQuotes[Math.floor(Math.random() * mascotQuotes.length)];
    setMascotBubble(randomQuote);
    setTimeout(() => {
      setMascotBubble(null);
    }, 3500);
  };

  return (
    <div className="w-full min-h-screen bg-[#FFFDF9] text-[#261816] pb-36 font-sans relative selection:bg-red-100">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#e2beb9]/20 h-[64px] flex justify-between items-center px-4 shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full overflow-hidden flex items-center justify-center bg-[#fff0ee]">
            <motion.img 
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              alt="FeiFei Logo" 
              className="w-7 h-7 object-contain" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGQMMMf_p0BVsBlswyJkt4oQ9lYFnoh2FTnNUOvmY5Jb7JqFhVetTRa-qhgAYe43YXEGRllq71J_6uJgd_NxhaUJBSH59CXfXFOxiWI9mFjamABc_KlJqEErqh0DOeaxT4RXDnjBKdFGq8vp0Xaqwyil06iHiEDth9KoLn1TGDHrl9VKQIpY5d1DZW01BoaCVu9fhq-5nmtft2UD9Th7gkqEFUi1uzivBVCk1Rvy2o1JsUmyLHQ1HHi1addlIQRkpI7SzgyZ9RbDm2"
            />
          </div>
          <h1 className="text-lg font-black tracking-widest text-[#b4281e]">
            淘废废
          </h1>
        </div>
        <button 
          onClick={() => onNavigateTab(2)}
          className="relative p-2 rounded-full hover:bg-[#fff0ee]/50 transition-colors border border-[#e2beb9]/20 bg-white"
        >
          <ShoppingBag className="w-5 h-5 text-[#b4281e]" />
          {cartCount > 0 && (
            <span className="absolute top-0 right-0 bg-[#b4281e] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-mono font-bold">
              {cartCount}
            </span>
          )}
        </button>
      </header>

      {/* Search Input Section */}
      <section className="px-4 py-4">
        <div className="relative group">
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索你想买但不该买的东西..." 
            className="w-full h-12 bg-white border border-[#e2beb9]/30 rounded-full pl-11 pr-11 text-xs tracking-wider focus:outline-none focus:border-[#ff5e4d]/50 transition-all placeholder:text-[#5a413d]/30 text-[#261816]"
          />
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5a413d]/40" />
          {searchQuery ? (
            <button 
              onClick={() => setSearchQuery("")}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center rounded-full bg-[#fff0ee] text-[#b4281e] text-xs font-bold"
            >
              ×
            </button>
          ) : (
            <Camera className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5a413d]/30" />
          )}
        </div>
      </section>

      {/* Welcome Banner */}
      <section className="px-4 mt-1">
        <div className="bg-gradient-to-r from-[#FF7F6B] to-[#FF5E4D] p-5 rounded-2xl flex items-center justify-between shadow-sm relative overflow-hidden">
          <div className="z-10">
            <h2 className="text-base font-extrabold text-white mb-1">今天想假买点什么？</h2>
            <p className="text-[10px] text-white/80 font-bold uppercase tracking-wider">零成本，收获满满意念获得感 / WHITE SPACE</p>
          </div>
          <motion.img 
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            alt="Mascot Mascot" 
            className="w-12 h-12 object-contain z-10" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGQMMMf_p0BVsBlswyJkt4oQ9lYFnoh2FTnNUOvmY5Jb7JqFhVetTRa-qhgAYe43YXEGRllq71J_6uJgd_NxhaUJBSH59CXfXFOxiWI9mFjamABc_KlJqEErqh0DOeaxT4RXDnjBKdFGq8vp0Xaqwyil06iHiEDth9KoLn1TGDHrl9VKQIpY5d1DZW01BoaCVu9fhq-5nmtft2UD9Th7gkqEFUi1uzivBVCk1Rvy2o1JsUmyLHQ1HHi1addlIQRkpI7SzgyZ9RbDm2"
          />
          <div className="absolute right-0 top-0 w-24 h-24 bg-white/10 rounded-full blur-xl pointer-events-none" />
        </div>
      </section>

      {/* Category Grid Selection */}
      <section className="px-4 mt-6 grid grid-cols-4 gap-y-4 gap-x-2">
        {CATEGORIES.map((cat, i) => {
          const isActive = selectedCategory === cat.name;
          return (
            <button 
              key={i}
              onClick={() => {
                if (cat.name === "更多") {
                  setSelectedCategory(null); // Reset
                } else {
                  setSelectedCategory(isActive ? null : cat.name);
                }
              }}
              className="flex flex-col items-center gap-2 focus:outline-none group active:scale-95 transition-transform"
            >
              <div className={`w-11 h-11 rounded-full flex items-center justify-center transition-all border ${
                isActive 
                  ? "bg-[#b4281e] text-white border-[#b4281e] scale-105" 
                  : "bg-white text-[#5a413d] border-[#e2beb9]/30 hover:bg-[#fff0ee]/30"
              }`}>
                {getCategoryIcon(cat.icon, `w-4 h-4 ${isActive ? "text-white" : "text-[#b4281e]"}`)}
              </div>
              <span className={`text-[10px] tracking-wider font-bold text-center ${
                isActive ? "text-[#b4281e]" : "text-[#5a413d]/70"
              }`}>
                {cat.name}
              </span>
            </button>
          );
        })}
      </section>

      {/* Today's Recommendations Section (Horizontal Scroll) */}
      <section className="mt-8">
        <div className="px-4 flex justify-between items-center mb-4">
          <h2 className="text-xs font-black uppercase text-[#5a413d]/50 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#b4281e]" />
            今日废物推荐 / CURATED WORKS
          </h2>
          <button 
            onClick={() => setSelectedCategory(null)}
            className="text-[10px] font-bold uppercase tracking-widest text-[#b4281e] flex items-center gap-1 hover:underline"
          >
            查看全部 <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        <div className="flex overflow-x-auto gap-4 px-4 pb-3 scrollbar-none snap-x snap-mandatory">
          {horizontalProducts.map((p, idx) => (
            <div 
              key={p.id}
              onClick={() => onSelectProduct(p)}
              className="min-w-[155px] w-[155px] bg-white rounded-2xl overflow-hidden border border-[#e2beb9]/30 flex-shrink-0 snap-start active:scale-98 transition-transform cursor-pointer relative group shadow-sm"
            >
              <div className="h-28 bg-[#fff0ee]/10 relative">
                <img 
                  src={p.image} 
                  alt={p.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                />
                <div className="absolute top-2 right-2 bg-black/70 px-1.5 py-0.5 text-[8px] font-bold text-white uppercase tracking-wider rounded-full">
                  废度 {p.wasteIndex}%
                </div>
              </div>
              <div className="p-3">
                <p className="text-[11px] font-extrabold text-[#261816] line-clamp-2 h-8 leading-tight mb-2">
                  {p.name}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-mono font-extrabold text-[#b4281e]">
                    ￥{p.price}
                  </span>
                  <button 
                    onClick={(e) => handleQuickAdd(e, p)}
                    className="w-6 h-6 rounded-full bg-[#b4281e] text-white hover:bg-[#b4281e]/90 flex items-center justify-center transition-colors shadow-sm"
                  >
                    <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Countdown Flash Sale Section */}
      <section className="px-4 mt-6">
        <div className="bg-[#fff0ee] rounded-2xl p-4 border border-[#e2beb9]/30 relative overflow-hidden shadow-sm">
          {/* Decors */}
          <div className="absolute -right-3 -top-3 opacity-5">
            <Clock className="w-16 h-16 rotate-12 text-[#b4281e]" />
          </div>

          <div className="flex justify-between items-center mb-3.5 relative z-10">
            <div className="flex items-center gap-2">
              <div className="bg-[#b4281e] px-2 py-0.5 text-white font-bold text-[8px] tracking-widest uppercase flex items-center gap-1 rounded">
                <Flame className="w-3 h-3 fill-white text-white animate-pulse" />
                限时不发货 / FLASH
              </div>
              <span className="text-xs font-bold text-[#b4281e]">22:00 场疯抢</span>
            </div>

            <div className="flex items-center gap-1 text-[10px] font-mono">
              <span className="bg-[#b4281e] text-white px-1.5 py-0.5 rounded">
                {String(timeLeft.h).padStart(2, "0")}
              </span>
              <span className="text-[#b4281e]/40">:</span>
              <span className="bg-[#b4281e] text-white px-1.5 py-0.5 rounded">
                {String(timeLeft.m).padStart(2, "0")}
              </span>
              <span className="text-[#b4281e]/40">:</span>
              <span className="bg-[#b4281e] text-white px-1.5 py-0.5 rounded">
                {String(timeLeft.s).padStart(2, "0")}
              </span>
            </div>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-1 scrollbar-none">
            {flashSaleProducts.map(p => (
              <div 
                key={p.id}
                onClick={() => onSelectProduct(p)}
                className="min-w-[95px] flex flex-col items-center cursor-pointer text-center group active:scale-95 transition-transform"
              >
                <div className="w-20 h-20 rounded-2xl bg-white mb-2 overflow-hidden border border-[#e2beb9]/20 relative shadow-sm">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute bottom-0 inset-x-0 bg-[#b4281e] text-white text-[8px] font-bold py-0.5">
                    一分秒杀
                  </div>
                </div>
                <span className="text-xs font-bold text-[#b4281e]">￥{p.price}</span>
                <span className="text-[9px] text-[#5a413d]/50 line-through">￥{p.originalPrice}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guess You Want To Waste (Grid Section) */}
      <section className="px-4 mt-8">
        <div className="flex items-center gap-3 mb-5">
          <span className="h-px flex-grow bg-[#e2beb9]/20" />
          <h2 className="text-xs font-bold uppercase text-[#5a413d]/50 flex items-center gap-1">
            猜你想废 / CURATED ARCHIVE
          </h2>
          <span className="h-px flex-grow bg-[#e2beb9]/20" />
        </div>

        {filteredProducts.length === 0 ? (
          <div className="py-12 text-center text-[#5a413d]/50 bg-white rounded-2xl border border-dashed border-[#e2beb9]/40">
            <HelpCircle className="w-8 h-8 mx-auto mb-2 opacity-30 text-[#b4281e]" />
            <p className="text-xs font-bold">没有找到 you 想要的无用宝贝 / NOT FOUND</p>
            <button 
              onClick={() => { setSearchQuery(""); setSelectedCategory(null); }}
              className="mt-4 px-5 py-2 border border-[#e2beb9]/30 bg-white text-[10px] font-bold text-[#b4281e] hover:bg-[#fff0ee] transition-colors rounded-full shadow-sm"
            >
              重置筛选 / RESET
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filteredProducts.map(p => (
              <div 
                key={p.id}
                onClick={() => onSelectProduct(p)}
                className="bg-white rounded-2xl overflow-hidden border border-[#e2beb9]/30 active:scale-98 transition-transform cursor-pointer flex flex-col justify-between group shadow-sm"
              >
                <div className="h-40 bg-[#fff0ee]/10 relative overflow-hidden">
                  <img 
                    src={p.image} 
                    alt={p.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  {p.tag && (
                    <div className="absolute bottom-2 left-2 bg-[#b4281e] text-white text-[8px] font-bold px-1.5 py-0.5 rounded uppercase">
                      {p.tag}
                    </div>
                  )}
                  <div className="absolute top-2 right-2 bg-black/70 px-1.5 py-0.5 rounded-full text-[8px] font-bold text-white uppercase tracking-wider">
                    废度 {p.wasteIndex}%
                  </div>
                </div>

                <div className="p-3 flex flex-col justify-between flex-grow">
                  <div>
                    <h3 className="text-xs font-extrabold text-[#261816] line-clamp-2 leading-tight mb-2 h-8">
                      {p.name}
                    </h3>
                    <div className="flex flex-wrap gap-1 mb-2.5">
                      <span className="bg-[#fff0ee] text-[#b4281e] text-[8px] font-bold px-1 rounded uppercase">
                        补贴
                      </span>
                      <span className="bg-[#fff0ee]/50 text-[#5a413d]/60 border border-[#e2beb9]/20 text-[8px] font-bold px-1 rounded uppercase">
                        不发货
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-mono font-extrabold text-[#b4281e] block">￥{p.price}</span>
                      <span className="text-[8px] text-[#5a413d]/50 font-bold block">{p.salesCount}</span>
                    </div>
                    <button 
                      onClick={(e) => handleQuickAdd(e, p)}
                      className="w-7 h-7 rounded-full bg-[#b4281e] text-white hover:bg-[#b4281e]/90 flex items-center justify-center transition-transform shadow-sm"
                    >
                      <Plus className="w-4 h-4 stroke-[2]" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Floating Action Button (Mascot Interaction) */}
      <div className="fixed right-5 bottom-24 z-50 flex flex-col items-end">
        <AnimatePresence>
          {mascotBubble && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              className="bg-white border border-[#e2beb9]/40 px-4 py-3 rounded-2xl shadow-xl max-w-xs text-xs font-bold text-[#5a413d] mb-2 mr-1 relative after:content-[''] after:absolute after:bottom-[-8px] after:right-6 after:w-3 after:h-3 after:bg-white after:border-r after:border-b after:border-[#e2beb9]/40 after:rotate-45"
            >
              {mascotBubble}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleMascotClick}
          className="w-14 h-14 bg-white hover:bg-[#fff0ee]/20 rounded-full shadow-xl flex items-center justify-center border-2 border-[#e2beb9]/20 overflow-hidden"
        >
          <img 
            alt="Mascot FAB" 
            className="w-11 h-11 object-contain" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGQMMMf_p0BVsBlswyJkt4oQ9lYFnoh2FTnNUOvmY5Jb7JqFhVetTRa-qhgAYe43YXEGRllq71J_6uJgd_NxhaUJBSH59CXfXFOxiWI9mFjamABc_KlJqEErqh0DOeaxT4RXDnjBKdFGq8vp0Xaqwyil06iHiEDth9KoLn1TGDHrl9VKQIpY5d1DZW01BoaCVu9fhq-5nmtft2UD9Th7gkqEFUi1uzivBVCk1Rvy2o1JsUmyLHQ1HHi1addlIQRkpI7SzgyZ9RbDm2"
          />
        </motion.button>
      </div>

      {/* Floating Quick Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: 50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 20, x: "-50%" }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-[#261816] text-white text-xs font-bold px-5 py-3 rounded-full shadow-2xl z-50 flex items-center gap-2 text-center min-w-[220px] justify-center"
          >
            <ThumbsUp className="w-3.5 h-3.5 text-white animate-pulse" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
