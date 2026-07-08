import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, 
  MapPin, 
  ChevronRight, 
  Store, 
  Info, 
  ShieldAlert, 
  Sparkles,
  Smile
} from "lucide-react";
import { CartItem, VirtualAddress } from "../types";
import ConfettiEffect from "./ConfettiEffect";

interface ConfirmOrderViewProps {
  checkoutItems: CartItem[];
  addresses: VirtualAddress[];
  onBack: () => void;
  onManageAddress: () => void;
  onSubmitOrder: (note: string) => void;
}

export default function ConfirmOrderView({
  checkoutItems,
  addresses,
  onBack,
  onManageAddress,
  onSubmitOrder
}: ConfirmOrderViewProps) {
  const activeAddress = addresses.find(a => a.isDefault) || addresses[0];
  const [note, setNote] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Calculate pricing
  const totalOriginal = checkoutItems.reduce((acc, item) => {
    return acc + (item.product.originalPrice * item.quantity);
  }, 0);

  const totalSaved = totalOriginal; // Full discount

  const handleSubmit = () => {
    setShowSuccessModal(true);
  };

  const handleModalClose = () => {
    setShowSuccessModal(false);
    onSubmitOrder(note);
  };

  return (
    <div className="w-full min-h-screen bg-[#FFFDF9] text-[#261816] pb-36 font-sans relative selection:bg-red-100">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#e2beb9]/20 h-[64px] flex justify-between items-center px-4 shadow-sm">
        <button 
          onClick={onBack}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-[#e2beb9]/30 active:scale-95 transition-all text-[#b4281e] hover:bg-[#fff0ee]/20"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="font-extrabold text-base tracking-widest text-[#b4281e]">确认虚拟订单 / CONFIRM ORDER</span>
        <div className="w-10" /> {/* Balance spacer */}
      </header>

      <main className="px-4 pt-4 space-y-4">
        {/* Virtual Address Section */}
        <section 
          onClick={onManageAddress}
          className="bg-white border border-[#e2beb9]/20 rounded-2xl p-4 flex items-start gap-3 shadow-sm cursor-pointer hover:bg-[#fff0ee]/20 transition-colors"
        >
          <div className="w-10 h-10 rounded-full bg-[#fff0ee] border border-[#e2beb9]/30 flex items-center justify-center shrink-0">
            <MapPin className="w-5 h-5 text-[#b4281e]" />
          </div>
          <div className="flex-grow min-w-0">
            {activeAddress ? (
              <>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-extrabold text-sm text-[#261816]">
                    {activeAddress.recipient}
                  </span>
                  <span className="text-xs text-[#5a413d]/50 font-mono">
                    {activeAddress.phone}
                  </span>
                </div>
                <p className="text-xs text-[#5a413d]/80 leading-relaxed line-clamp-2 font-medium">
                  {activeAddress.region} {activeAddress.detail}
                </p>
                <div className="mt-2 inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-widest text-[#b4281e] bg-[#fff0ee] px-2.5 py-0.5 rounded-full border border-[#e2beb9]/30">
                  <Sparkles className="w-2.5 h-2.5" />
                  <span>{activeAddress.tag || "我的理想居所"}</span>
                </div>
              </>
            ) : (
              <div className="py-2">
                <p className="text-xs font-bold uppercase tracking-widest text-[#261816]">请添加您的虚拟收货地址</p>
                <p className="text-[10px] text-[#5a413d]/40 mt-0.5 font-mono uppercase">保护隐私，尽情虚构</p>
              </div>
            )}
          </div>
          <ChevronRight className="w-5 h-5 text-[#e2beb9] shrink-0 self-center" />
        </section>

        {/* Product list */}
        <section className="bg-white rounded-2xl p-4 border border-[#e2beb9]/20 space-y-4 shadow-sm">
          <div className="flex items-center gap-2 pb-2 border-b border-[#e2beb9]/20">
            <Store className="w-4 h-4 text-[#b4281e] opacity-85" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#5a413d]/80">淘废废 官方自营 / OFFICIAL SHOP</span>
          </div>

          {checkoutItems.map((item, idx) => (
            <div key={idx} className="flex gap-3">
              <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-[#e2beb9]/20 bg-white p-1">
                <img className="w-full h-full object-cover rounded-lg" src={item.product.image} alt={item.product.name} />
              </div>
              <div className="flex-grow flex flex-col justify-between min-w-0">
                <div>
                  <h4 className="text-xs font-extrabold text-[#261816] line-clamp-1">{item.product.name}</h4>
                  <p className="text-[9px] text-[#5a413d]/40 font-mono uppercase tracking-wider mt-0.5">SPEC: {item.spec}</p>
                </div>
                <div className="flex justify-between items-end">
                  <span className="text-xs font-mono font-extrabold text-[#b4281e]">￥{item.product.price.toFixed(2)}</span>
                  <span className="text-[10px] text-[#5a413d]/40 font-mono font-bold">x{item.quantity}</span>
                </div>
              </div>
            </div>
          ))}

          {/* Delivery Details */}
          <div className="flex justify-between items-start pt-3 border-t border-[#e2beb9]/20 text-xs">
            <span className="font-mono uppercase tracking-wider text-[#5a413d]/40">配送方式 / SHIP</span>
            <div className="text-right">
              <span className="font-extrabold text-[#261816] block">意念速达 · 永不签收专线</span>
              <span className="text-[10px] text-[#5a413d]/40 font-mono">预计：永远不达（节省实体空间）</span>
            </div>
          </div>

          {/* Order note message */}
          <div className="flex justify-between items-center pt-1 text-xs">
            <span className="font-mono uppercase tracking-wider text-[#5a413d]/40 shrink-0">订单备注 / NOTE</span>
            <input 
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="给废废快递员留个搞笑纸条吧" 
              className="bg-transparent border-none text-right focus:ring-0 text-[#261816] font-bold text-xs placeholder:text-[#5a413d]/30 flex-grow max-w-[200px]"
            />
          </div>
        </section>

        {/* Pricing Summary */}
        <section className="bg-[#fff0ee]/30 rounded-2xl p-4 border border-[#e2beb9]/20 space-y-2 text-xs shadow-none">
          <div className="flex justify-between items-center text-[#5a413d]/70 font-mono">
            <span>商品总价</span>
            <span className="text-[#261816] font-bold">￥{totalOriginal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center text-[#5a413d]/70 font-mono">
            <span>虚拟运费</span>
            <span className="text-[#261816] font-bold">￥0.00</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[#5a413d]/70 flex items-center gap-1.5 font-mono">
              废废补贴
              <span className="bg-[#fff0ee] border border-[#e2beb9]/30 text-[#b4281e] text-[8px] px-1.5 py-0.5 rounded-full font-bold tracking-widest uppercase">
                COVERED
              </span>
            </span>
            <span className="font-mono font-extrabold text-[#b4281e]">-￥{totalOriginal.toFixed(2)}</span>
          </div>
          <div className="flex justify-end items-center pt-2 mt-2 border-t border-[#e2beb9]/20 gap-2.5">
            <span className="font-bold text-[#5a413d]/80">实付金额 / PAYABLE：</span>
            <span className="text-xl font-mono font-extrabold text-[#b4281e]">￥0.00</span>
          </div>
        </section>

        {/* Disclaimer warning info */}
        <div className="flex flex-col items-center gap-1 py-4 opacity-50">
          <div className="flex items-center gap-1.5 text-[#5a413d]/80 font-mono text-[10px] tracking-wider uppercase">
            <Info className="w-3.5 h-3.5 text-[#5a413d]" />
            <span>模拟账单，无需真实付款，亦不配送实物</span>
          </div>
          <p className="text-[10px] text-[#5a413d]/50 font-medium text-center">
            纯粹快乐，拒绝焦虑 · 100% 消费退火
          </p>
        </div>
      </main>

      {/* Bottom Checkout Panel Bar */}
      <footer className="fixed bottom-0 left-0 w-full bg-white/95 backdrop-blur-md border-t border-[#e2beb9]/20 px-4 py-3 h-[84px] flex justify-between items-center z-50 pb-safe shadow-lg">
        <div className="flex flex-col">
          <div className="flex items-baseline gap-1">
            <span className="text-[10px] font-mono uppercase text-[#5a413d]/40">合计 / TOTAL:</span>
            <span className="text-lg font-mono font-extrabold text-[#b4281e]">￥0.00</span>
          </div>
          <span className="text-[9px] font-bold uppercase tracking-wider text-[#b4281e] bg-[#fff0ee] px-2.5 py-0.5 rounded-full border border-[#e2beb9]/30 mt-0.5">
            已假优惠 ￥{totalSaved.toFixed(2)}
          </span>
        </div>
        <button 
          onClick={handleSubmit}
          className="bg-gradient-to-r from-[#FF7F6B] to-[#FF5E4D] text-white font-extrabold text-xs tracking-widest uppercase px-8 py-3.5 rounded-full hover:opacity-90 active:scale-95 transition-all shadow-md border-none"
        >
          提交虚拟订单 / ORDER
        </button>
      </footer>

      {/* Floating Mascot Trigger */}
      <div className="fixed right-4 bottom-24 z-45">
        <div className="w-12 h-12 bg-white rounded-full border border-[#e2beb9]/30 shadow-lg flex items-center justify-center overflow-hidden">
          <img 
            className="w-10 h-10 object-contain" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGQMMMf_p0BVsBlswyJkt4oQ9lYFnoh2FTnNUOvmY5Jb7JqFhVetTRa-qhgAYe43YXEGRllq71J_6uJgd_NxhaUJBSH59CXfXFOxiWI9mFjamABc_KlJqEErqh0DOeaxT4RXDnjBKdFGq8vp0Xaqwyil06iHiEDth9KoLn1TGDHrl9VKQIpY5d1DZW01BoaCVu9fhq-5nmtft2UD9Th7gkqEFUi1uzivBVCk1Rvy2o1JsUmyLHQ1HHi1addlIQRkpI7SzgyZ9RbDm2" 
            alt="Mascot Mini" 
          />
        </div>
      </div>

      {/* Success Modal Dialogue Overlay */}
      <AnimatePresence>
        {showSuccessModal && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#261816]/75 backdrop-blur-md"
              onClick={handleModalClose}
            />

            {/* Confetti Ribbon & Paper Scrap Explosion */}
            <ConfettiEffect />

            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-[#FFFDF9] w-full max-w-sm rounded-3xl p-6 flex flex-col items-center text-center relative z-10 shadow-2xl border border-[#e2beb9]/30"
            >
              <div className="w-24 h-24 mb-4 relative p-1 border border-[#e2beb9]/20 bg-white rounded-2xl">
                <motion.img 
                  animate={{ rotate: [0, 8, -8, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="w-full h-full object-contain" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVI_YaII_j3JRt2zM-8-zRYEfbEnDurjbbFhF-JBA8ZS7FtsP2UyVx7bfgknkoEGDiu0cmRj6gcEwa9j51tGGCeEQrCCKZNN9cRKBbvCRIklTC1MlUFpNdCGLIbpE885f-WbYwMjDPfQh_8ONhePaFeIFtmdEfTAyIs1o1ExyaBpqyrbrCCCCxvhQdcxcgPXGaDiMOF6C1C2Dp6HIE9jdC6Wdr3VMGWGBmRn32T5B2_asTx6aIShPkcKPPpDB1K9NAiyu0yFbydO4J" 
                  alt="Confetti Celebration Mascot" 
                />
              </div>

              <h2 className="text-lg font-black text-[#b4281e] flex items-center gap-1.5 mb-1 tracking-wider">
                <Smile className="w-5 h-5 text-[#b4281e]" />
                虚拟下单成功 / COMPLETED
              </h2>
              <p className="text-xs text-[#5a413d] font-semibold leading-relaxed mb-6">
                本单又在平行时空中为你成功拦截并完美省下了 
                <span className="text-[#b4281e] font-mono font-extrabold text-base block my-1">￥{totalSaved.toFixed(2)}</span>
                虽未寄送纸箱，但摆脱物欲束缚的无压快乐率 100% 达成！
              </p>

              <button 
                onClick={handleModalClose}
                className="w-full py-3 bg-gradient-to-r from-[#FF7F6B] to-[#FF5E4D] text-white font-bold text-xs tracking-widest uppercase rounded-full hover:opacity-90 shadow-md transition-all"
              >
                继续摸鱼 / BACK TO MART
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
