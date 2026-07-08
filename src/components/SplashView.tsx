import { motion } from "motion/react";
import { ShieldAlert, Sparkles, ShoppingBag } from "lucide-react";

interface SplashViewProps {
  onEnter: () => void;
}

export default function SplashView({ onEnter }: SplashViewProps) {
  return (
    <div className="relative min-h-screen bg-[#FFFDF9] text-[#261816] flex flex-col items-center justify-between px-6 py-12 overflow-hidden selection:bg-red-100">
      {/* Background Dot Grid */}
      <div 
        className="absolute inset-0 opacity-[0.4] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(rgba(180, 40, 30, 0.05) 1.2px, transparent 1.2px)",
          backgroundSize: "24px 24px"
        }}
      />

      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-80 h-80 bg-[#ff5e4d]/5 rounded-full blur-[100px] -z-10 animate-pulse" />

      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full flex flex-col items-center text-center mt-6 space-y-4"
      >
        <h1 className="text-5xl font-black leading-tight tracking-widest text-[#b4281e]">
          淘废废
        </h1>
        <div className="bg-[#fff0ee] px-6 py-2.5 rounded-full border border-[#e2beb9]/20 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#b4281e]" />
          <span className="text-xs font-bold text-[#b4281e]/85">
            想买就买，反正不会发货
          </span>
        </div>
      </motion.header>

      {/* Mascot Hero */}
      <div className="relative flex-1 flex flex-col items-center justify-center w-full my-8">
        <motion.div
          animate={{
            y: [0, -10, 0],
            rotate: [0, 1, -1, 0]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="relative cursor-pointer max-w-xs md:max-w-sm flex flex-col items-center"
        >
          {/* Gallery Art Frame */}
          <div className="border-2 border-[#e2beb9]/20 bg-white p-5 rounded-3xl shadow-xl relative">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGQMMMf_p0BVsBlswyJkt4oQ9lYFnoh2FTnNUOvmY5Jb7JqFhVetTRa-qhgAYe43YXEGRllq71J_6uJgd_NxhaUJBSH59CXfXFOxiWI9mFjamABc_KlJqEErqh0DOeaxT4RXDnjBKdFGq8vp0Xaqwyil06iHiEDth9KoLn1TGDHrl9VKQIpY5d1DZW01BoaCVu9fhq-5nmtft2UD9Th7gkqEFUi1uzivBVCk1Rvy2o1JsUmyLHQ1HHi1addlIQRkpI7SzgyZ9RbDm2" 
              alt="Mascot FeiFei" 
              className="w-48 h-48 md:w-56 md:h-56 object-contain hover:scale-105 transition-transform duration-300"
            />
          </div>
          <span className="text-[10px] text-[#5a413d]/50 font-bold mt-3.5">
            VIRTUAL MASCOT FEIFEI
          </span>
        </motion.div>

        {/* Humorous Description Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-6 text-center max-w-xs"
        >
          <div className="bg-white border border-[#e2beb9]/30 backdrop-blur-sm rounded-2xl py-3.5 px-6 shadow-sm">
            <p className="text-xs md:text-sm text-[#5a413d] font-bold leading-relaxed">
              “一个专治冲动消费的虚拟购物 App”
            </p>
          </div>
        </motion.div>
      </div>

      {/* Footer Controls */}
      <motion.footer 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="w-full flex flex-col items-center space-y-6 max-w-md"
      >
        {/* Disclaimer */}
        <div className="bg-[#fff0ee]/50 rounded-2xl p-4 text-center border border-[#e2beb9]/20 shadow-sm w-full">
          <p className="text-[10px] text-[#5a413d]/60 leading-relaxed font-bold">
            Disclaimer: 本 APP 为虚拟购物模拟器，不真实售卖商品，不真实扣款，不真实发货。
          </p>
        </div>

        {/* Action Button */}
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={onEnter}
          className="w-full h-14 rounded-full font-bold text-sm bg-gradient-to-r from-[#FF7F6B] to-[#FF5E4D] text-white flex items-center justify-center gap-2 shadow-lg shadow-[#FF5E4D]/25 hover:opacity-95 transition-all"
        >
          <span>进入废废商城 / ENTER SHOP</span>
          <ShoppingBag className="w-4 h-4 text-white" />
        </motion.button>

        {/* Security Indicator */}
        <div className="flex items-center gap-2 opacity-80">
          <ShieldAlert className="w-4 h-4 text-[#b4281e]" />
          <span className="text-[10px] font-bold text-[#b4281e]/80">
            100% 财务安全 (因为买不着)
          </span>
        </div>
      </motion.footer>
    </div>
  );
}
