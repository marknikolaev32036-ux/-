import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, 
  ShoppingBag, 
  Clock, 
  Copy, 
  Lock, 
  MapPin, 
  ShieldAlert, 
  ChevronRight,
  Package,
  Activity,
  CheckCircle,
  HelpCircle,
  Truck,
  ShieldCheck,
  Compass,
  Ban,
  AlertTriangle,
  Play,
  RefreshCw,
  Sparkles,
  ChevronDown,
  Info
} from "lucide-react";
import { Order } from "../types";
import { LOGISTIC_PHASES } from "../data";

interface LogisticsViewProps {
  orders: Order[];
  onBack: () => void;
  onNavigateHome: () => void;
}

const COURIER_STATIONS = [
  {
    id: 0,
    title: "虚构打包",
    subtitle: "商家空气打包",
    detail: "电子面单已在赛博世界虚空生成，打包胶带纸箱的声音纯靠意念合成，商品稳如泰山留存仓库中。",
    icon: Package
  },
  {
    id: 1,
    title: "绿色揽收",
    subtitle: "无损零碳车发出",
    detail: "废废快递员已意念揽件。采用无物理实体的超级概念车装运，不消耗任何石化原料，完美守护地表大气层。",
    icon: Truck
  },
  {
    id: 2,
    title: "纠结中转站",
    subtitle: "物欲称重安检",
    detail: "包裹在此遭遇高精度“买了真的有用吗”电磁透视。物欲指数被严格过筛，含水率过高将面临强制降温。",
    icon: Activity
  },
  {
    id: 3,
    title: "宇宙绕行",
    subtitle: "特意规划远路",
    detail: "为留给您充分的后悔缓冲期，快递员主动决定绕道9999公里。每多绕一公里，您的智商与钱包防线就安全一分。",
    icon: Compass
  },
  {
    id: 4,
    title: "神盾拦截",
    subtitle: "全额资金截流",
    detail: "终极理智屏障大开！在支付清算的微秒级黄金窗口期，物理断开物欲链条，将全额资金完美拦截回您的口袋！",
    icon: ShieldCheck
  },
  {
    id: 5,
    title: "意念送达",
    subtitle: "理智与资金双妥投",
    detail: "恭喜！淘废废意念专属速递员‘常理智’已将「冷静省钱神迹」与「存款保全证书」妥投至您的理智核心。您的全额款项毫发无损地留在卡里，理智大获全胜！",
    icon: CheckCircle
  }
];

export default function LogisticsView({ orders, onBack, onNavigateHome }: LogisticsViewProps) {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isCopied, setIsCopied] = useState(false);

  // Simulation states
  const [activeStationId, setActiveStationId] = useState<number>(2);
  const [selectedStationId, setSelectedStationId] = useState<number>(2);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationLogs, setSimulationLogs] = useState<string[]>([
    "🏁 订单信息已接入淘废废赛博拦截专线...",
    "📦 商家发出虚拟打包完成信号：气流打包完毕，节省纸箱损耗 100%",
    "🚚 绿色意念快递车已起跑：零油耗物理行驶中..."
  ]);

  const handleCopy = (txt: string) => {
    navigator.clipboard.writeText(txt);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  // Keep activeStationId synchronized when the active order changes
  const activeOrder = selectedOrder || (orders.length > 0 ? orders[orders.length - 1] : null);

  useEffect(() => {
    // Reset simulation when switching orders
    setActiveStationId(2);
    setSelectedStationId(2);
    setSimulationLogs([
      "🏁 订单信息已接入淘废废赛博拦截专线...",
      "📦 商家发出虚拟打包完成信号：气流打包完毕，节省纸箱损耗 100%",
      "🚚 绿色意念快递车已起跑：零油耗物理行驶中..."
    ]);
  }, [activeOrder?.id]);

  const startTransportationSimulation = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setActiveStationId(2);
    setSelectedStationId(2);
    setSimulationLogs([
      "🏁 正在初始化实时运输仿真链路...",
      "📡 捕获包裹当前磁场信号，状态：正在【纠结中转站】进行理智重量称量...",
    ]);

    let step = 2;
    const interval = setInterval(() => {
      step++;
      if (step === 3) {
        setActiveStationId(3);
        setSelectedStationId(3);
        setSimulationLogs(prev => [
          ...prev,
          "🧭 [时空缓冲中] 包裹进入【宇宙绕行】长蛇跑道！快递员已成功偏离原航线 1200 公里，为您的大脑降温留出绝佳黄金空档！"
        ]);
      } else if (step === 4) {
        setActiveStationId(4);
        setSelectedStationId(4);
        setSimulationLogs(prev => [
          ...prev,
          "🚨 [警报] 监测到消费后悔荷尔蒙达峰！淘废废神盾防御系统强力拦截激活中！",
          "🛡️ 资金成功完美回弹！包裹原地超极速退回虚拟虚无黑洞！",
        ]);
      } else if (step === 5) {
        setActiveStationId(5);
        setSelectedStationId(5);
        setSimulationLogs(prev => [
          ...prev,
          "✨ [常理智亲切面签] 淘废废金牌快递员「常理智」意念敲门面签...",
          "🎉 【妥投送达】恭喜！理智与资金完美抵达！本单成功拦截！全额款项 100% 毫发无损地留在您的口袋中！"
        ]);
        clearInterval(interval);
        setIsSimulating(false);
      }
    }, 1500);
  };

  return (
    <div className="w-full min-h-screen bg-[#0A0A0A] text-[#F5F5F5] pb-36 font-sans relative selection:bg-white/10">
      {/* Header bar */}
      <header className="sticky top-0 z-40 bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/10 h-[64px] flex justify-between items-center px-4 shadow-sm">
        <button 
          onClick={selectedOrder ? () => setSelectedOrder(null) : onBack}
          className="w-10 h-10 flex items-center justify-center rounded-none bg-white/5 border border-white/10 active:scale-95 transition-all text-white"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="font-serif italic text-base tracking-widest text-[#F5F5F5]">
          {selectedOrder ? "物流追踪 / TIMELINE" : "拦截明细 / INTERCEPTS"}
        </span>
        <button 
          onClick={onNavigateHome}
          className="w-10 h-10 flex items-center justify-center rounded-none bg-white/5 border border-white/10 active:scale-95 transition-all text-white"
        >
          <ShoppingBag className="w-5 h-5" />
        </button>
      </header>

      <main className="px-4 pt-4 max-w-md mx-auto space-y-4">
        {orders.length === 0 ? (
          /* Empty state */
          <div className="py-24 text-center space-y-4">
            <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-none flex items-center justify-center mx-auto">
              <Package className="w-8 h-8 text-white opacity-40" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-serif italic text-white">暂无快递被拦截 / NO PACKAGES</h3>
              <p className="text-xs text-white/50 max-w-[250px] mx-auto leading-relaxed">
                您最近还没有在淘废废商城假买宝贝，因此没有正在极速拦截的物流。
              </p>
            </div>
            <button
              onClick={onNavigateHome}
              className="mt-6 px-6 py-3 bg-white text-black font-bold text-xs tracking-widest uppercase rounded-none hover:bg-zinc-200 transition-colors"
            >
              立刻去假买省钱
            </button>
          </div>
        ) : !selectedOrder && orders.length > 1 ? (
          /* Orders list summary screen */
          <div className="space-y-3 animate-in fade-in duration-300">
            <div className="mb-2">
              <h2 className="text-sm font-serif italic text-white">成功拦截 {orders.length} 个冲动订单</h2>
              <p className="text-[10px] text-white/40 font-mono uppercase tracking-wider mt-0.5">点击下方订单查看拦截进度详情</p>
            </div>

            {orders.slice().reverse().map((ord, idx) => (
              <div 
                key={ord.id}
                onClick={() => setSelectedOrder(ord)}
                className="bg-white/[0.01] border border-white/10 rounded-none p-4 shadow-none hover:border-white/30 transition-colors cursor-pointer flex justify-between items-center gap-2 group"
              >
                <div className="space-y-2 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-mono uppercase tracking-widest text-black bg-white px-2 py-0.5 rounded-none">
                      已强力拦截
                    </span>
                    <span className="text-[11px] font-mono text-white/40">
                      {ord.trackingNumber}
                    </span>
                  </div>
                  <p className="text-xs font-serif italic text-white truncate max-w-[240px]">
                    {ord.items.map(it => it.product.name).join(", ")}
                  </p>
                  <div className="text-[10px] font-mono text-white/60">
                    累计假付款已全额省下：<span className="text-white font-mono font-bold text-xs">￥{ord.totalSaved.toFixed(2)}</span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-white/30 group-hover:text-white transition-colors" />
              </div>
            ))}
          </div>
        ) : (
          /* Timeline tracking detail for single selected order */
          <div className="space-y-4 animate-in fade-in duration-300">
            {/* Back to list trigger if there are multiple orders */}
            {orders.length > 1 && (
              <button 
                onClick={() => setSelectedOrder(null)}
                className="text-xs font-mono uppercase tracking-widest text-white/50 flex items-center gap-1.5 hover:text-white transition-colors pb-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>返回拦截订单列表 / LIST</span>
              </button>
            )}

            {/* Top status block */}
            <section className="bg-white/[0.02] border border-white/10 p-4 rounded-none flex items-center gap-4 relative overflow-hidden shadow-none">
              <div className="w-16 h-16 flex-shrink-0 relative border border-white/10 bg-white/5 p-1">
                <img 
                  className="w-full h-full object-contain filter grayscale brightness-125" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqAwNRZ5kc7dE7fk7UkEPkSQKsvP1enk6trdjhGKfUBFnVlLH2s7SmVD_H3JKYSlpkvdKoXz3Fg2rfim91deycP2vpUAxUMijLALveCIaSp0GTVUGpGb_9NugkgME_Z5B-NudpvQd4MmIvYa6GnZ34zx1ILZk0VtUDImVH8ch_G5fs3VnTFh5KT8oddFVreQtnOQ9K_6cuyKAdUu9CA4OphNQobOG7yJw1h20XyaEoOVINMWUSxv_eaJo6CvRoSb5mtCUpO1DLqaHO" 
                  alt="Sleepy Mascot" 
                />
              </div>
              <div className="flex-grow min-w-0">
                <h2 className="text-sm font-serif italic text-white mb-1">包裹正在无声守护您的存款</h2>
                <div className="flex items-center text-white/60 gap-1.5 text-[10px] font-mono uppercase tracking-wider">
                  <Clock className="w-3.5 h-3.5 text-white/80" />
                  <p>预计送达：下辈子 / EVERLASTING</p>
                </div>
              </div>
            </section>

            {/* Tracking detail block */}
            <section className="bg-white/[0.01] border border-white/10 rounded-none p-4 space-y-3.5 shadow-none">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[9px] font-mono uppercase tracking-widest text-white/40">废废意念快递追踪单号 / TRACKING NO</p>
                  <p className="text-sm font-mono font-bold text-white tracking-tight">{activeOrder?.trackingNumber}</p>
                </div>
                <button 
                  onClick={() => handleCopy(activeOrder?.trackingNumber || "")}
                  className="bg-white/5 border border-white/10 hover:bg-white/10 p-2 rounded-none active:scale-95 transition-all"
                >
                  <Copy className="w-3.5 h-3.5 text-white" />
                </button>
              </div>

              {isCopied && (
                <div className="text-[10px] font-mono text-white/80 animate-pulse tracking-wider uppercase">
                  ✓ 追踪单号已成功复制到剪贴板！
                </div>
              )}

              {/* Status pills badges */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="px-2.5 py-1 rounded-none border border-white/10 bg-white/10 text-white text-[9px] font-mono uppercase tracking-widest">
                  零负担环保物流
                </span>
                <span className="px-2.5 py-1 rounded-none border border-white/10 bg-white/5 text-white/60 text-[9px] font-mono uppercase tracking-widest">
                  意念已付款
                </span>
                <span className="px-2.5 py-1 rounded-none border border-white/10 bg-white/10 text-white text-[9px] font-mono uppercase tracking-widest">
                  永久物理拦截安全
                </span>
              </div>
            </section>

            {/* 妥投送达极速通知 / ARRIVED DELIVERED NOTIFICATION */}
            {activeStationId === 5 && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="bg-gradient-to-r from-emerald-500/10 to-teal-500/5 border border-emerald-500/30 p-4 rounded-none space-y-2 relative overflow-hidden text-left"
              >
                <div className="absolute right-0 top-0 bg-emerald-500/10 px-3 py-1 text-[8px] font-mono uppercase tracking-widest text-emerald-400 font-extrabold border-l border-b border-emerald-500/20">
                  妥投成功 / DELIVERED
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                  <h4 className="text-xs font-bold text-white tracking-wider uppercase">您的意念包裹已成功妥投送达！</h4>
                </div>
                <p className="text-xs text-white/70 font-serif leading-relaxed">
                  淘废废骑士 <span className="text-white underline font-semibold">常理智</span> 报告：您的商品已成功转化为 <span className="text-emerald-400 font-bold">100% 纯理智意志力</span> 送达大脑！全款金额 <span className="text-white font-mono font-bold">￥{activeOrder?.totalSaved.toFixed(2)} 元</span> 毫发无损地留在零钱包中。
                </p>
                <div className="flex items-center gap-1.5 text-[9px] font-mono text-emerald-400 bg-emerald-500/10 p-1.5 px-2 border border-emerald-500/15 w-fit">
                  <Sparkles className="w-3.5 h-3.5 animate-pulse text-emerald-400" />
                  <span>智商守护满格 | 减少碳足迹 +5.2kg CO₂e</span>
                </div>
              </motion.div>
            )}

            {/* 快递员实时运输路径大沙盘 / COURIER PATH MAP */}
            <section className="bg-white/[0.02] border border-white/10 rounded-none p-4 space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-white/10">
                <div className="flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-[#ff5e4d] animate-spin" />
                  <span className="text-xs font-mono uppercase tracking-wider text-white">快递员「常理智」实时派送路径</span>
                </div>
                <span className="text-[10px] font-bold text-emerald-400 font-mono animate-pulse">
                  {activeStationId === 5 ? "● 妥投送达" : "● 智商保卫派送中"}
                </span>
              </div>

              {/* Courier Profile Mini-Card */}
              <div className="bg-black/40 border border-white/5 p-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-none bg-white/5 border border-white/15 flex items-center justify-center text-xl shrink-0">
                  🚴‍♂️
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-white">常理智</span>
                    <span className="bg-[#fff0ee] text-[#b4281e] text-[8px] px-1 py-0.2 font-mono uppercase font-black">
                      五星拦截骑士
                    </span>
                  </div>
                  <p className="text-[10px] text-white/50 truncate mt-0.5">
                    骑行载具: 零碳意念筋斗云 ☁️ | 当前配速: 物欲拦截速 100%
                  </p>
                </div>
              </div>

              {/* Interactive Roadmap Canvas/Vector Drawing */}
              <div className="relative bg-black/60 border border-white/10 p-4 h-44 overflow-hidden flex flex-col justify-between">
                {/* Visual circuit grid background */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:16px_16px] opacity-60" />

                {/* Drawn path curve/line */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  {/* Background path line */}
                  <path 
                    d="M 20 130 Q 100 30 180 130 T 340 50" 
                    fill="none" 
                    stroke="rgba(255,255,255,0.1)" 
                    strokeWidth="3" 
                    strokeDasharray="4 4"
                  />
                  {/* Animated actual progress line */}
                  <motion.path 
                    d="M 20 130 Q 100 30 180 130 T 340 50" 
                    fill="none" 
                    stroke="url(#route-grad)" 
                    strokeWidth="3" 
                    strokeDasharray="6 4"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: (activeStationId + 1) / 6 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                  />
                  <defs>
                    <linearGradient id="route-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#b4281e" />
                      <stop offset="50%" stopColor="#ff5e4d" />
                      <stop offset="100%" stopColor="#10b981" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Nodes with custom text */}
                <div className="absolute inset-0 p-4 flex justify-between items-center pointer-events-none">
                  {/* Point 1: Origin */}
                  <div className="absolute left-3 bottom-12 flex flex-col items-center">
                    <div className={`w-3 h-3 rounded-full border ${activeStationId >= 0 ? "bg-[#b4281e] border-white scale-110" : "bg-zinc-800 border-white/20"} flex items-center justify-center`}>
                      <div className="w-1 h-1 bg-white rounded-full" />
                    </div>
                    <span className="text-[8px] font-mono text-white/50 mt-1">冲动剁手星</span>
                  </div>

                  {/* Point 2: Hesitation */}
                  <div className="absolute left-[28%] top-5 flex flex-col items-center">
                    <div className={`w-3 h-3 rounded-full border ${activeStationId >= 2 ? "bg-[#ff5e4d] border-white scale-110" : "bg-zinc-800 border-white/20"} flex items-center justify-center`}>
                      <div className="w-1 h-1 bg-white rounded-full" />
                    </div>
                    <span className="text-[8px] font-mono text-white/50 mt-1">纠结海峡</span>
                  </div>

                  {/* Point 3: Cosmic detour */}
                  <div className="absolute left-[54%] bottom-4 flex flex-col items-center">
                    <div className={`w-3 h-3 rounded-full border ${activeStationId >= 3 ? "bg-amber-400 border-white scale-110" : "bg-zinc-800 border-white/20"} flex items-center justify-center`}>
                      <div className="w-1 h-1 bg-white rounded-full" />
                    </div>
                    <span className="text-[8px] font-mono text-white/50 mt-1">宇宙大绕行</span>
                  </div>

                  {/* Point 4: Intercept center */}
                  <div className="absolute right-[18%] top-14 flex flex-col items-center">
                    <div className={`w-3 h-3 rounded-full border ${activeStationId >= 4 ? "bg-emerald-500 border-white scale-110" : "bg-zinc-800 border-white/20"} flex items-center justify-center`}>
                      <div className="w-1 h-1 bg-white rounded-full" />
                    </div>
                    <span className="text-[8px] font-mono text-white/50 mt-1">神盾拦截坝</span>
                  </div>

                  {/* Point 5: Mindful safe delivery */}
                  <div className="absolute right-3 bottom-16 flex flex-col items-center">
                    <div className={`w-3 h-3 rounded-full border ${activeStationId >= 5 ? "bg-emerald-400 border-white scale-125 animate-pulse" : "bg-zinc-800 border-white/20"} flex items-center justify-center`}>
                      <div className="w-1 h-1 bg-white rounded-full" />
                    </div>
                    <span className="text-[8px] font-mono text-emerald-400 font-extrabold mt-1">理智送达终点</span>
                  </div>

                  {/* Active running courier indicator riding on the path */}
                  <motion.div 
                    className="absolute z-20 text-base pointer-events-auto"
                    style={{
                      left: `${5 + (activeStationId / 5) * 80}%`,
                      bottom: activeStationId === 0 ? "55px" : activeStationId === 1 ? "80px" : activeStationId === 2 ? "120px" : activeStationId === 3 ? "35px" : activeStationId === 4 ? "85px" : "65px",
                    }}
                    animate={{
                      y: [0, -3, 0]
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 1.2,
                      ease: "easeInOut"
                    }}
                  >
                    🚲
                  </motion.div>
                </div>

                {/* Informative overlay text indicating current status */}
                <div className="absolute bottom-2 left-3 right-3 flex justify-between items-center z-10 text-[9px] font-mono text-white/40">
                  <span>当前坐标: HESITATION-COORD-{activeStationId}</span>
                  <span>中转进度: {Math.round((activeStationId / 5) * 100)}%</span>
                </div>
              </div>
            </section>

            {/* 意念快递运输实时大沙盘 / INTERACTIVE COURIER STATION MAP & SIMULATOR */}
            <section className="bg-white/[0.02] border border-white/10 rounded-none p-4 space-y-4 shadow-none">
              <div className="flex justify-between items-center pb-2 border-b border-white/10">
                <div className="flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-white animate-pulse" />
                  <span className="text-xs font-mono uppercase tracking-wider text-white">意念快递中转控制中心</span>
                </div>
                <span className="text-[9px] font-mono bg-white/10 text-white/70 px-2 py-0.5 rounded-none uppercase">
                  Station Node Selector
                </span>
              </div>

              {/* Courier route graphic map */}
              <div className="relative pt-6 pb-2 px-1">
                {/* Horizontal line */}
                <div className="absolute left-4 right-4 top-[38px] h-0.5 bg-white/10" />
                {/* Active progress bar */}
                <motion.div 
                  className="absolute left-4 top-[38px] h-0.5 bg-gradient-to-r from-red-500 to-[#ff5e4d]"
                  style={{ width: `${(activeStationId / (COURIER_STATIONS.length - 1)) * 100}%` }}
                  layout
                  transition={{ duration: 0.5 }}
                />

                <div className="flex justify-between relative z-10">
                  {COURIER_STATIONS.map((station) => {
                    const StationIcon = station.icon;
                    const isPassed = station.id < activeStationId;
                    const isActive = station.id === activeStationId;
                    const isSelected = station.id === selectedStationId;
                    
                    return (
                      <button
                        key={station.id}
                        type="button"
                        onClick={() => setSelectedStationId(station.id)}
                        className="flex flex-col items-center focus:outline-none cursor-pointer group"
                      >
                        {/* Icon circle */}
                        <div className={`w-8 h-8 rounded-none border flex items-center justify-center transition-all ${
                          isActive 
                            ? "bg-white border-white text-black shadow-[0_0_12px_rgba(255,255,255,0.4)] scale-110" 
                            : isPassed 
                              ? "bg-black border-white/40 text-white" 
                              : "bg-[#0A0A0A] border-white/10 text-white/30"
                        } ${isSelected ? "ring-2 ring-[#ff5e4d] ring-offset-2 ring-offset-black" : ""}`}>
                          <StationIcon className="w-4 h-4" />
                        </div>
                        {/* Short text label */}
                        <span className={`text-[9px] font-mono mt-1.5 transition-colors ${
                          isActive 
                            ? "text-white font-extrabold" 
                            : isSelected 
                              ? "text-[#ff5e4d]" 
                              : "text-white/40 group-hover:text-white/70"
                        }`}>
                          {station.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Station Detail Box */}
              {selectedStationId !== null && (
                <div className="bg-white/[0.01] border border-white/10 p-3 rounded-none space-y-1.5 animate-in fade-in duration-200">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span className="text-white/40 uppercase">节点内幕:</span>
                    <span className="text-white font-extrabold">{COURIER_STATIONS[selectedStationId].subtitle}</span>
                  </div>
                  <p className="text-xs text-white/70 font-serif leading-relaxed">
                    {COURIER_STATIONS[selectedStationId].detail}
                  </p>
                </div>
              )}

              {/* Interactive controls and log console */}
              <div className="space-y-3 pt-1">
                <div className="flex gap-2">
                  <button
                    onClick={startTransportationSimulation}
                    disabled={isSimulating}
                    className={`flex-1 h-10 border text-[11px] font-mono tracking-wider flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] ${
                      isSimulating 
                        ? "bg-white/5 border-white/10 text-white/30 cursor-not-allowed" 
                        : "bg-white text-black hover:bg-zinc-200 border-white font-bold cursor-pointer"
                    }`}
                  >
                    {isSimulating ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>极速运输妥投中...</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-black" />
                        <span>一键催件并物理拦截妥投</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => {
                      setActiveStationId(2);
                      setSelectedStationId(2);
                      setSimulationLogs([
                        "🏁 订单信息已接入淘废废赛博拦截专线...",
                        "📦 商家发出虚拟打包完成信号：气流打包完毕，节省纸箱损耗 100%",
                        "🚚 绿色意念快递车已起跑：零油耗物理行驶中..."
                      ]);
                    }}
                    disabled={isSimulating}
                    className="px-3 h-10 border border-white/10 bg-white/5 text-white/60 hover:text-white hover:bg-white/10 transition-colors flex items-center justify-center cursor-pointer"
                    title="重置链路"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>

                {/* Cyber Logs Terminal */}
                <div className="bg-black border border-white/10 p-3 font-mono text-[9px] leading-relaxed text-zinc-400 space-y-1 rounded-none max-h-[110px] overflow-y-auto scrollbar-none">
                  <div className="flex items-center justify-between border-b border-white/15 pb-1 mb-1.5 text-zinc-500">
                    <span>TAOFEIFEI LOGISTICS CONSOLE v1.0</span>
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                  </div>
                  {simulationLogs.map((log, idx) => (
                    <div key={idx} className="animate-in fade-in duration-200 text-left">
                      {log}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Custom order detail items list summary */}
            <section className="bg-transparent border border-white/10 rounded-none p-4 shadow-none text-xs">
              <span className="font-serif italic text-white block mb-2.5">拦截内容清单 ({activeOrder?.items.length})</span>
              <div className="space-y-2">
                {activeOrder?.items.map((it, i) => (
                  <div key={i} className="flex justify-between items-center text-white/80 font-serif">
                    <span>{it.product.name}</span>
                    <span className="font-mono text-[10px] text-white/40">x{it.quantity}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Detailed vertical timeline */}
            <section className="bg-white/[0.01] border border-white/10 rounded-none p-5 shadow-none">
              <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-white/60 mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-white"></span>
                拦截节点记录 / TIMELINE LOGS
              </h3>

              <div className="relative space-y-6 pl-6">
                {/* Vertical line connector */}
                <div className="absolute left-[8px] top-1.5 bottom-1.5 w-0.5 bg-white/10" />

                {/* Iterate log milestones */}
                {LOGISTIC_PHASES.map((phase, idx) => {
                  const isSavedMessage = phase.highlight;
                  
                  return (
                    <div key={idx} className="relative animate-in fade-in">
                      {/* Round timeline indicator */}
                      <div className={`absolute -left-[27px] top-0.5 w-4 h-4 rounded-full flex items-center justify-center border ${
                        isSavedMessage 
                          ? "bg-white border-white" 
                          : "bg-[#0A0A0A] border-white/20"
                      }`}>
                        {isSavedMessage && <div className="w-1.5 h-1.5 bg-[#0A0A0A] rounded-full" />}
                      </div>

                      <div className="space-y-0.5">
                        <p className={`text-[9px] font-mono tracking-wider ${
                          isSavedOrSystem(phase.text) ? "text-white" : "text-white/40"
                        }`}>
                          {phase.time}
                        </p>
                        <p className={`text-xs leading-normal font-serif ${
                          isSavedNotice(phase.text) ? "text-white font-bold" : "text-white/80"
                        }`}>
                          {phase.text.includes("1,107.90") && activeOrder ? phase.text.replace("1,107.90", activeOrder.totalSaved.toFixed(2)) : phase.text}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Fun bottom message and quote wrapper */}
            <section className="p-4 text-center space-y-4">
              <p className="text-xs text-white/50 italic font-serif leading-relaxed">
                “虽然实物没有发货，但属于您的意念拥有感，已在完美的云端安全期全款签收。”
              </p>
              <button 
                onClick={onNavigateHome}
                className="px-8 py-3 bg-white text-black hover:bg-zinc-200 border border-white text-xs font-bold tracking-widest uppercase rounded-none transition-colors"
              >
                继续省钱 / MORE DESIRE
              </button>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

// Helpers for timeline text highlighting
function isSavedNotice(txt: string) {
  return txt.includes("已省下") || txt.includes("拦截");
}

// System notifications indicator
function isSavedOrSystem(txt: string) {
  return txt.includes("系统提醒") || txt.includes("省下");
}

