import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, 
  ShoppingBag, 
  Award, 
  Trash2, 
  Minus, 
  Plus, 
  ShoppingBag as BagIcon,
  HelpCircle
} from "lucide-react";
import { CartItem } from "../types";

interface CartViewProps {
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onToggleSelect: (productId: string) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void;
  onNavigateHome: () => void;
}

export default function CartView({
  cartItems,
  onUpdateQuantity,
  onToggleSelect,
  onRemoveItem,
  onCheckout,
  onNavigateHome
}: CartViewProps) {
  const selectedItems = cartItems.filter(item => item.selected);

  // Calculate pricing sums
  const originalTotal = selectedItems.reduce((acc, item) => {
    return acc + (item.product.originalPrice * item.quantity);
  }, 0);

  const subsidyAmount = originalTotal; // 100% covered!
  const savedAmount = originalTotal;

  return (
    <div className="w-full min-h-screen bg-[#FFFDF9] text-[#261816] pb-48 font-sans relative selection:bg-red-100">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#e2beb9]/20 h-[64px] flex justify-between items-center px-4 shadow-sm">
        <div className="flex items-center gap-2">
          <button 
            onClick={onNavigateHome}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-[#e2beb9]/30 active:scale-95 transition-all text-[#b4281e] hover:bg-[#fff0ee]/20"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-base font-black tracking-widest text-[#b4281e] ml-2">购物车 / CART</h1>
        </div>
        <div className="flex items-center gap-3">
          <span 
            onClick={onNavigateHome}
            className="text-[10px] font-bold uppercase tracking-widest text-[#b4281e] cursor-pointer hover:underline"
          >
            继续假买
          </span>
          <button className="p-2 rounded-full hover:bg-[#fff0ee]/50 transition-colors border border-[#e2beb9]/30 bg-white text-[#b4281e]">
            <ShoppingBag className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="px-4 pt-4">
        {/* Subtitle & Identity */}
        <div className="mb-4">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#5a413d]/50">
            购物车满溢，但存款依然完美守护 / ACCOUNT SECURED
          </p>
        </div>

        {/* Reminder Card (Satirical) */}
        <div className="bg-[#fff0ee]/50 border border-[#e2beb9]/20 rounded-2xl p-4 mb-6 flex items-start gap-3">
          <div className="w-10 h-10 bg-[#fff0ee] border border-[#e2beb9]/30 rounded-full flex items-center justify-center shrink-0">
            <Award className="w-5 h-5 text-[#b4281e]" />
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-bold text-sm text-[#261816]">虚荣心等级提升！</span>
            <p className="text-xs text-[#5a413d] leading-tight">
              再假买 <span className="font-mono font-bold text-[#b4281e]">￥32.10</span>，可获得「省钱战神」荣誉勋章。
            </p>
          </div>
        </div>

        {/* Cart list */}
        {cartItems.length === 0 ? (
          <div className="py-16 flex flex-col items-center text-center">
            <div className="w-20 h-20 opacity-30 mb-4">
              <img 
                className="w-full h-full object-contain" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGQMMMf_p0BVsBlswyJkt4oQ9lYFnoh2FTnNUOvmY5Jb7JqFhVetTRa-qhgAYe43YXEGRllq71J_6uJgd_NxhaUJBSH59CXfXFOxiWI9mFjamABc_KlJqEErqh0DOeaxT4RXDnjBKdFGq8vp0Xaqwyil06iHiEDth9KoLn1TGDHrl9VKQIpY5d1DZW01BoaCVu9fhq-5nmtft2UD9Th7gkqEFUi1uzivBVCk1Rvy2o1JsUmyLHQ1HHi1addlIQRkpI7SzgyZ9RbDm2" 
                alt="FeiFei" 
              />
            </div>
            <p className="text-xs font-bold tracking-widest text-[#5a413d]/40 uppercase mb-4">
              暂无意念假买宝贝 / NO DESIRE ITEMS
            </p>
            <button
              onClick={onNavigateHome}
              className="px-6 py-3 bg-gradient-to-r from-[#FF7F6B] to-[#FF5E4D] text-white text-xs font-bold tracking-widest uppercase rounded-full hover:opacity-90 shadow-md transition-colors"
            >
              去商城假结算两件
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <AnimatePresence initial={false}>
              {cartItems.map((item) => (
                <motion.div 
                  key={item.product.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.2 }}
                  className={`border rounded-2xl p-3 flex gap-3 items-center shadow-sm relative overflow-hidden transition-all duration-300 ${
                    item.selected ? "opacity-100 border-[#ff5e4d]/30 bg-[#fff0ee]/20" : "opacity-60 border-[#e2beb9]/10 bg-white"
                  }`}
                >
                  {/* Checkbox */}
                  <div className="flex items-center justify-center shrink-0">
                    <input 
                      type="checkbox" 
                      checked={item.selected}
                      onChange={() => onToggleSelect(item.product.id)}
                      className="w-4 h-4 rounded border-[#e2beb9]/40 text-[#b4281e] focus:ring-0 cursor-pointer accent-[#b4281e]"
                    />
                  </div>

                  {/* Thumbnail */}
                  <div className="w-16 h-16 bg-white rounded-xl overflow-hidden shrink-0 border border-[#e2beb9]/30 p-1">
                    <img 
                      className="w-full h-full object-cover rounded-lg" 
                      src={item.product.image} 
                      alt={item.product.name} 
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-grow flex flex-col justify-between min-h-[64px]">
                    <div>
                      <h3 className="text-xs font-extrabold text-[#261816] line-clamp-1">
                        {item.product.name}
                      </h3>
                      <p className="text-[9px] text-[#5a413d]/40 font-mono uppercase tracking-wider mt-0.5">
                        SPEC: {item.spec}
                      </p>
                    </div>

                    <div className="flex justify-between items-end mt-1">
                      <span className="text-xs font-mono font-extrabold text-[#b4281e]">
                        ￥{item.product.price.toFixed(2)}
                      </span>
                      
                      <div className="flex items-center gap-2">
                        {/* Quantity controls */}
                        <div className="flex items-center bg-[#fff0ee] border border-[#e2beb9]/20 rounded-full px-2.5 py-0.5 gap-2.5">
                          <button 
                            onClick={() => onUpdateQuantity(item.product.id, -1)}
                            className="text-[#b4281e] hover:text-[#b4281e]/80 p-0.5 transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-mono font-bold text-[#b4281e] min-w-[12px] text-center">
                            {item.quantity}
                          </span>
                          <button 
                            onClick={() => onUpdateQuantity(item.product.id, 1)}
                            className="text-[#b4281e] hover:text-[#b4281e]/80 p-0.5 transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Remove trash trigger */}
                        <button 
                          onClick={() => onRemoveItem(item.product.id)}
                          className="p-1 text-[#5a413d]/50 hover:text-[#b4281e] transition-colors hover:bg-[#fff0ee] border border-transparent hover:border-[#e2beb9]/30 rounded-full"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Floating checkout bar */}
      {cartItems.length > 0 && (
        <section className="fixed bottom-[84px] left-0 w-full bg-white/95 backdrop-blur-xl border-t border-[#e2beb9]/20 z-40 px-4 py-4 shadow-xl pb-6">
          <div className="flex flex-col gap-1.5 mb-4">
            <div className="flex justify-between items-center opacity-60">
              <span className="text-xs font-mono uppercase tracking-wider text-[#5a413d]/60">商品总价 / ORIGINAL TOTAL</span>
              <span className="text-xs font-mono text-[#5a413d]/40 line-through">
                ￥{originalTotal.toFixed(2)}
              </span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-xs font-mono uppercase tracking-wider text-[#5a413d]/60 flex items-center gap-1.5">
                意念补贴
                <span className="bg-[#fff0ee] border border-[#e2beb9]/30 text-[#b4281e] text-[8px] px-1.5 py-0.5 rounded-full font-bold tracking-wider uppercase">
                  FEIFEI COVERED
                </span>
              </span>
              <span className="text-xs font-mono font-extrabold text-[#b4281e]">
                -￥{subsidyAmount.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between items-center mt-2 border-t border-[#e2beb9]/20 pt-2.5">
              <div className="flex flex-col">
                <span className="text-xs font-bold text-[#261816]">实付 / PAYMENT</span>
                <span className="text-[9px] text-[#5a413d]/50 font-mono uppercase tracking-widest mt-0.5">
                  已省: ￥{savedAmount.toFixed(2)}
                </span>
              </div>
              <span className="text-2xl font-mono font-extrabold text-[#b4281e]">
                ￥0.00
              </span>
            </div>
          </div>

          <button 
            disabled={selectedItems.length === 0}
            onClick={onCheckout}
            className={`w-full h-12 text-xs font-bold tracking-[0.15em] uppercase rounded-full transition-all flex items-center justify-center gap-2 border shadow-sm ${
              selectedItems.length === 0 
                ? "bg-[#5a413d]/5 border-[#e2beb9]/20 text-[#5a413d]/30 cursor-not-allowed" 
                : "bg-gradient-to-r from-[#FF7F6B] to-[#FF5E4D] text-white hover:opacity-90 border-transparent shadow-md"
            }`}
          >
            <span>去假结算 ({selectedItems.length}) / CHECKOUT</span>
            <Plus className="w-3.5 h-3.5 rotate-45 stroke-[2]" />
          </button>
        </section>
      )}
    </div>
  );
}
