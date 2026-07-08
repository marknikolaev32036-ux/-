import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, 
  ShoppingBag, 
  Star, 
  Truck, 
  ShieldCheck, 
  Heart, 
  MessageSquare, 
  ThumbsUp, 
  Activity
} from "lucide-react";
import { Product } from "../types";

interface ProductDetailViewProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (p: Product) => void;
  onDirectBuy: (p: Product) => void;
  onOpenChat: () => void;
  cartCount: number;
}

export default function ProductDetailView({ 
  product, 
  onBack, 
  onAddToCart, 
  onDirectBuy, 
  onOpenChat,
  cartCount 
}: ProductDetailViewProps) {
  const [isFavorited, setIsFavorited] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleAddToCart = () => {
    onAddToCart(product);
    setToastMessage("已成功加入假购物车！省钱度 +100%");
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  return (
    <div className="w-full min-h-screen bg-[#FFFDF9] text-[#261816] pb-32 font-sans relative selection:bg-red-100">
      {/* Top App Bar */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#e2beb9]/20 h-[64px] flex justify-between items-center px-4 shadow-sm">
        <button 
          onClick={onBack}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-[#e2beb9]/30 active:scale-95 transition-all text-[#b4281e] hover:bg-[#fff0ee]/20"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="font-extrabold text-base tracking-widest text-[#b4281e]">商品详情 / DETAIL</span>
        <button 
          onClick={handleAddToCart}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-[#e2beb9]/30 active:scale-95 transition-all relative text-[#b4281e] hover:bg-[#fff0ee]/20"
        >
          <ShoppingBag className="w-5 h-5" />
          {cartCount > 0 && (
            <span className="absolute top-0 right-0 bg-[#b4281e] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-mono font-bold">
              {cartCount}
            </span>
          )}
        </button>
      </header>

      {/* Hero Product Image */}
      <div className="relative w-full aspect-square bg-[#fff0ee]/30 flex items-center justify-center p-4 border-b border-[#e2beb9]/20">
        <div className="w-full h-full border border-[#e2beb9]/30 p-1.5 bg-white rounded-2xl shadow-sm">
          <img 
            className="w-full h-full object-cover rounded-xl" 
            src={product.image} 
            alt={product.name} 
          />
        </div>
        {/* Mascot Badge */}
        <div className="absolute bottom-6 left-6 flex items-center gap-2 bg-white/95 border border-[#e2beb9]/30 px-3 py-1.5 shadow-sm rounded-full">
          <img 
            alt="FeiFei Mascot" 
            className="w-5 h-5 object-contain" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGQMMMf_p0BVsBlswyJkt4oQ9lYFnoh2FTnNUOvmY5Jb7JqFhVetTRa-qhgAYe43YXEGRllq71J_6uJgd_NxhaUJBSH59CXfXFOxiWI9mFjamABc_KlJqEErqh0DOeaxT4RXDnjBKdFGq8vp0Xaqwyil06iHiEDth9KoLn1TGDHrl9VKQIpY5d1DZW01BoaCVu9fhq-5nmtft2UD9Th7gkqEFUi1uzivBVCk1Rvy2o1JsUmyLHQ1HHi1addlIQRkpI7SzgyZ9RbDm2" 
          />
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#b4281e]">FeiFei SELECTED</span>
        </div>
      </div>

      {/* Product Pricing and Title Summary */}
      <section className="px-4 pt-6 pb-4">
        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-2xl font-mono font-extrabold text-[#b4281e]">￥{product.price.toFixed(2)}</span>
          <span className="text-xs text-[#5a413d]/40 font-mono line-through">￥{product.originalPrice.toFixed(2)}</span>
        </div>
        <h1 className="text-lg font-extrabold text-[#261816] leading-snug mb-4">
          {product.name}
        </h1>

        {/* Badges */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {product.badges.map((badge, idx) => (
            <span 
              key={idx} 
              className="px-2.5 py-1 bg-[#fff0ee] text-[#b4281e] border border-[#e2beb9]/30 text-[9px] font-bold rounded-full uppercase"
            >
              {badge}
            </span>
          ))}
          <span className="px-2.5 py-1 bg-[#5a413d]/5 text-[#5a413d]/50 border border-[#e2beb9]/20 text-[9px] font-bold rounded-full uppercase">
            不扣实存款
          </span>
        </div>

        {/* Satirical Index Card */}
        <div className="bg-[#fff0ee]/50 border border-[#e2beb9]/30 rounded-2xl p-4 flex justify-between items-center shadow-sm">
          <div>
            <div className="flex items-center gap-2 text-[#b4281e] font-bold mb-1.5">
              <Activity className="w-4.5 h-4.5 text-[#b4281e] opacity-90" />
              <span className="font-mono text-xs uppercase tracking-widest">废废指数 {product.wasteIndex}% / WASTAGE</span>
            </div>
            <p className="text-[#5a413d]/80 text-[11px] leading-relaxed">
              超过 {product.wasteIndex}% 的废友表示，意念下单后快乐依然100%，极速阻止了现实破产。
            </p>
          </div>
          {/* Circular progress gauge */}
          <div className="h-11 w-11 rounded-full border-2 border-[#e2beb9]/20 bg-white flex items-center justify-center relative flex-shrink-0">
            <svg className="absolute inset-0 -rotate-90 w-full h-full">
              <circle 
                className="text-[#b4281e]" 
                cx="20" 
                cy="20" 
                fill="transparent" 
                r="16" 
                stroke="currentColor" 
                strokeWidth="2"
                strokeDasharray="100" 
                strokeDashoffset={100 - (100 * product.wasteIndex) / 100}
                style={{ transform: 'translate(2px, 2px)' }}
              />
            </svg>
            <span className="text-[#b4281e] font-mono text-[9px] font-bold z-10">{product.wasteIndex}%</span>
          </div>
        </div>
      </section>

      {/* Delivery Info */}
      <section className="px-4 py-4 space-y-4 bg-white border-y border-[#e2beb9]/20">
        <div className="flex items-start gap-4">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#5a413d]/40 pt-0.5 shrink-0">配送 / SHIP</span>
          <div className="flex-1">
            <div className="flex items-center gap-1 text-xs font-bold text-[#b4281e]">
              <Truck className="w-4 h-4 text-[#b4281e] opacity-80" />
              预计永不发货 · 意念空速达
            </div>
            <p className="text-[#5a413d]/60 text-[11px] mt-1 leading-relaxed">
              云端智达配送，不占物理空间，零纸箱碳排，从根源拯救消费焦虑。
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4 pt-4 border-t border-[#e2beb9]/20">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#5a413d]/40 pt-0.5 shrink-0">保障 / SECURE</span>
          <div className="flex-1">
            <div className="flex items-center gap-1 text-xs font-bold text-[#b4281e]">
              <ShieldCheck className="w-4 h-4 text-[#b4281e] opacity-80" />
              假一赔万（万分之一的现实概率）
            </div>
            <p className="text-[#5a413d]/60 text-[11px] mt-1 leading-relaxed">
              纯粹心理满足感 · 无压力退款通道 · 100% 财务与理智双重守护。
            </p>
          </div>
        </div>
      </section>

      {/* Description Detail Section */}
      <section className="mt-6 px-4 bg-transparent py-6 border-t border-[#e2beb9]/20">
        <h2 className="text-xs font-bold uppercase text-[#5a413d]/50 mb-5 flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#b4281e]"></span>
          宝贝详情 / COMPONENT MANIFEST
        </h2>
        <div className="text-xs md:text-sm text-[#5a413d] leading-relaxed italic border-l-2 border-[#b4281e] pl-4 py-1.5 mb-6 font-semibold font-serif">
          “{product.description}”
        </div>
        <div className="space-y-4">
          {product.detailImages.map((img, idx) => (
            <div key={idx} className="border border-[#e2beb9]/30 p-1.5 bg-white rounded-2xl shadow-sm">
              <img 
                className="w-full object-cover rounded-xl" 
                src={img} 
                alt={`Detail ${idx}`} 
              />
            </div>
          ))}
        </div>
      </section>

      {/* Reviews Section */}
      <section className="px-4 py-6 border-t border-[#e2beb9]/20">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#5a413d]/40">废友评价 / COMMENTS (99+)</h2>
          <span className="text-[#b4281e] text-[9px] font-bold uppercase tracking-wider bg-[#fff0ee] border border-[#e2beb9]/30 px-2.5 py-1 rounded-full">
            好评率 0% (完美绝缘)
          </span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#e2beb9]/20 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-full bg-[#fff0ee] border border-[#e2beb9]/20 flex items-center justify-center overflow-hidden font-mono font-bold text-[10px] text-[#b4281e]">
              废
            </div>
            <span className="font-bold text-xs text-[#261816]">意念大师小张</span>
            <div className="flex gap-0.5 ml-auto text-white opacity-80">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-2.5 h-2.5 fill-[#ff5e4d] text-[#ff5e4d]" />
              ))}
            </div>
          </div>
          <p className="text-xs text-[#5a413d] leading-relaxed mb-3">
            “虽然明白这绝对是幽默反向心理，但假装花了一万块钱却毫发无损，昨晚甚至激动得睡了个好觉！极力推荐给深夜剁手党！”
          </p>
          <div className="flex gap-2">
            <div className="w-16 h-16 rounded-lg overflow-hidden border border-[#e2beb9]/20 bg-white p-1">
              <img 
                className="w-full h-full object-cover rounded" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYWr0fId9lHbpGPX0_YaX6ALzevLePe35dQawTD7XoOKsDFnwDqZqmLySW9JcFnqgktk6hvj609z1S3V5o5_0Hixt_ybcpIZYq8fl7LpXoyoB4pwIFxToRLUvYPg5jOp6p9UAdZl5-PZ95vKxkypDiBsMCXIJHk5ETTheBK0YtcHo31XfnKEb7JK6RHtlKrXxDOSKDtIMzKeq7BdcJTJ8uVFx0-gry5nfSOWdGBN246pxbGqBKqZHxKs8l69mkdgtIhLqfg_gh8RXw" 
                alt="Review pic" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Action Footer Bar */}
      <footer className="fixed bottom-0 left-0 w-full bg-white/95 backdrop-blur-md px-4 py-3 h-[84px] flex items-center justify-between z-50 border-t border-[#e2beb9]/20 pb-safe shadow-lg">
        <div className="flex gap-4 mr-3 shrink-0">
          <button 
            onClick={onOpenChat}
            className="flex flex-col items-center gap-0.5 active:scale-95 transition-transform text-[#5a413d]/60 hover:text-[#b4281e]"
          >
            <MessageSquare className="w-5 h-5" />
            <span className="text-[9px] font-bold tracking-wider uppercase">聊聊 / Chat</span>
          </button>
          <button 
            onClick={() => setIsFavorited(!isFavorited)}
            className="flex flex-col items-center gap-0.5 active:scale-95 transition-transform text-[#5a413d]/60 hover:text-[#b4281e]"
          >
            <Heart className={`w-5 h-5 ${isFavorited ? "fill-[#ff5e4d] text-[#ff5e4d]" : ""}`} />
            <span className="text-[9px] font-bold tracking-wider uppercase">{isFavorited ? "已藏 / Saved" : "收藏 / Fav"}</span>
          </button>
        </div>

        <div className="flex flex-1 gap-2.5 h-11">
          <button 
            onClick={handleAddToCart}
            className="flex-1 bg-white text-[#b4281e] border border-[#e2beb9]/40 hover:bg-[#fff0ee]/40 rounded-full font-bold text-xs tracking-wider active:scale-95 transition-transform"
          >
            加入购物车
          </button>
          <button 
            onClick={() => onDirectBuy(product)}
            className="flex-1 bg-gradient-to-r from-[#FF7F6B] to-[#FF5E4D] text-white hover:opacity-90 rounded-full font-bold text-xs tracking-wider active:scale-95 transition-transform shadow-md"
          >
            立即假买 / BUY
          </button>
        </div>
      </footer>

      {/* Floating Toast Notification */}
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
