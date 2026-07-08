import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Award, 
  ShieldCheck, 
  MapPin, 
  ArrowRight, 
  HelpCircle, 
  Leaf, 
  PiggyBank, 
  Activity,
  Smile,
  CheckCircle,
  HelpCircle as QuestionIcon,
  Trophy,
  Lock,
  Zap,
  Crown
} from "lucide-react";
import { VirtualAddress, Order, RegretDiary } from "../types";
import { BookOpen, Sparkles, HeartCrack } from "lucide-react";

interface MyProfileViewProps {
  addresses: VirtualAddress[];
  orders: Order[];
  regretDiaries?: RegretDiary[];
  onManageAddress: () => void;
  onNavigateHome: () => void;
  onNavigateTab: (tabIndex: number) => void;
}

const BADGES = [
  {
    id: "first_step",
    name: "初入空门",
    countNeeded: 1,
    icon: Smile,
    description: "成功拦截第 1 笔白日梦订单。开启意念消费的觉醒之门，双手倍感轻松！",
    colorClass: "text-[#b4281e]",
    bgColorClass: "bg-[#fff0ee] border-[#ff5e4d]/30",
    funnyQuote: "“原来不买真的立省100%！” —— 某觉醒的意念买家"
  },
  {
    id: "miser",
    name: "守财奴",
    countNeeded: 3,
    icon: PiggyBank,
    description: "成功拦截 3 笔订单。看穿了商家各种‘满减、跨店、第二件半价’的甜言蜜语，物理钱包固若金汤！",
    colorClass: "text-[#d97706]",
    bgColorClass: "bg-[#fef3c7] border-[#f59e0b]/30",
    funnyQuote: "“任你优惠满天飞，我自岿然不动。” —— 省钱初学者"
  },
  {
    id: "calm_master",
    name: "冷静大师",
    countNeeded: 5,
    icon: ShieldCheck,
    description: "成功拦截 5 笔订单。在双十一、年中大促等‘消费狂热风暴’中泰然处之，无欲无求。",
    colorClass: "text-[#059669]",
    bgColorClass: "bg-[#ecfdf5] border-[#10b981]/30",
    funnyQuote: "“商家送你优惠券，你送商家一键意念购买。” —— 养生大师"
  },
  {
    id: "terminator",
    name: "剁手终结者",
    countNeeded: 8,
    icon: Zap,
    description: "成功拦截 8 笔订单。手起刀落斩断物欲，保护双手和钱包完好无损。",
    colorClass: "text-[#7c3aed]",
    bgColorClass: "bg-[#f5f3ff] border-[#8b5cf6]/30",
    funnyQuote: "“双手依然在，千金未曾去。” —— 意念刀客"
  },
  {
    id: "god_of_war",
    name: "省钱战神",
    countNeeded: 12,
    icon: Trophy,
    description: "成功拦截 12 笔及以上订单。恭喜封神！四大皆空，唯有余额与日月同辉！",
    colorClass: "text-[#ca8a04]",
    bgColorClass: "bg-[#fef9c3] border-[#eab308]/30",
    funnyQuote: "“无实体，无快递，无负担，快乐竟能如此纯粹！” —— 宇宙省钱战神"
  }
];

export default function MyProfileView({
  addresses,
  onManageAddress,
  onNavigateHome,
  onNavigateTab,
  orders,
  regretDiaries = []
}: MyProfileViewProps) {
  
  // Calculate total money saved
  const totalSaved = orders.reduce((acc, order) => acc + order.totalSaved, 0);
  const totalCarbonReduced = orders.length * 1.25; // 1.25kg carbon per order cardboard

  // Calculate medals and rank based on savings
  let rankTitle = "初级不买立省选手";
  let rankDescription = "开始学会用意念克制物欲，财务安全的萌芽状态。";
  let nextRankTarget = 300.00;
  
  if (totalSaved >= 2000) {
    rankTitle = "意念神级省钱宗师 👑";
    rankDescription = "物欲退火的最高重天！视消费如浮云，钱包固若金汤！";
    nextRankTarget = 0;
  } else if (totalSaved >= 1000) {
    rankTitle = "首席钱包守护大天使 🛡️";
    rankDescription = "成功劝退多笔巨额账单。你已经对伪中产仪式感免疫。";
    nextRankTarget = 2000.00;
  } else if (totalSaved > 0) {
    rankTitle = "白日梦想家 · 意念剁手代表";
    rankDescription = "通过假买省下了数百元，恭喜你成为合格的虚拟环保先锋！";
    nextRankTarget = 1000.00;
  }

  const [activeAddress] = useState<VirtualAddress | null>(addresses.find(a => a.isDefault) || addresses[0] || null);
  const [selectedBadge, setSelectedBadge] = useState<any | null>(null);

  return (
    <div className="w-full min-h-screen bg-[#FFFDF9] text-[#261816] pb-36 font-sans relative selection:bg-red-100">
      {/* Header with Background Gradient */}
      <div className="bg-gradient-to-b from-[#fff0ee] to-[#FFFDF9] pt-8 pb-4 px-4 border-b border-[#e2beb9]/20 relative">
        <div className="flex items-center gap-4.5 mb-6">
          <div className="w-16 h-16 rounded-full bg-white border-2 border-[#ff5e4d]/30 overflow-hidden flex items-center justify-center shadow-md relative">
            <img 
              className="w-13 h-13 object-contain animate-bounce" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGQMMMf_p0BVsBlswyJkt4oQ9lYFnoh2FTnNUOvmY5Jb7JqFhVetTRa-qhgAYe43YXEGRllq71J_6uJgd_NxhaUJBSH59CXfXFOxiWI9mFjamABc_KlJqEErqh0DOeaxT4RXDnjBKdFGq8vp0Xaqwyil06iHiEDth9KoLn1TGDHrl9VKQIpY5d1DZW01BoaCVu9fhq-5nmtft2UD9Th7gkqEFUi1uzivBVCk1Rvy2o1JsUmyLHQ1HHi1addlIQRkpI7SzgyZ9RbDm2" 
              alt="FeiFei Avatar" 
            />
          </div>
          <div>
            <h2 className="text-lg font-black text-[#261816]">快乐的淘废选手</h2>
            <p className="text-[10px] text-[#b4281e] font-extrabold bg-[#fff0ee] px-2 py-0.5 rounded-full inline-block mt-1 tracking-wide uppercase border border-[#e2beb9]/20">
              {rankTitle}
            </p>
          </div>
        </div>

        {/* Humorous stats dashboard bento style */}
        <div className="grid grid-cols-3 gap-2.5 mt-2">
          {/* Stat 1 */}
          <div className="bg-white border border-[#e2beb9]/30 rounded-2xl p-3 text-center shadow-sm">
            <PiggyBank className="w-4.5 h-4.5 mx-auto mb-1 text-[#b4281e]" />
            <span className="block text-[10px] font-bold text-[#5a413d]/60">累计已省下</span>
            <span className="text-xs font-black text-[#b4281e] truncate block">￥{totalSaved.toFixed(2)}</span>
          </div>

          {/* Stat 2 */}
          <div className="bg-white border border-[#e2beb9]/30 rounded-2xl p-3 text-center shadow-sm">
            <ShieldCheck className="w-4.5 h-4.5 mx-auto mb-1 text-[#006b5a]" />
            <span className="block text-[10px] font-bold text-[#5a413d]/60">成功拦截订单</span>
            <span className="text-xs font-black text-[#006b5a] block">{orders.length} 个</span>
          </div>

          {/* Stat 3 */}
          <div className="bg-white border border-[#e2beb9]/30 rounded-2xl p-3 text-center shadow-sm">
            <Leaf className="w-4.5 h-4.5 mx-auto mb-1 text-[#006b5a]" />
            <span className="block text-[10px] font-bold text-[#5a413d]/60">减少纸箱碳排</span>
            <span className="text-xs font-black text-[#006b5a] block">{totalCarbonReduced.toFixed(2)} kg</span>
          </div>
        </div>
      </div>

      <main className="px-4 py-6 space-y-5 max-w-md mx-auto">
        {/* Satirical Medal & Level Details Card */}
        <section className="bg-gradient-to-br from-[#ffe088]/10 to-[#caa83a]/10 border border-[#ffe088]/60 rounded-2xl p-4 shadow-sm relative overflow-hidden">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-full bg-[#ffe088] flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-[#4f3e00]" />
            </div>
            <div>
              <h3 className="text-xs font-black text-[#4f3e00] mb-0.5">等级勋章权益</h3>
              <p className="text-[11px] text-[#4f3e00]/90 font-medium leading-relaxed">
                当前头衔：<span className="font-bold text-[#b4281e]">{rankTitle}</span>
              </p>
              <p className="text-[10px] text-[#5a413d] opacity-80 mt-1 italic leading-relaxed">
                “{rankDescription}”
              </p>
              {nextRankTarget > 0 && (
                <div className="mt-3 bg-white/60 rounded-full h-1.5 overflow-hidden w-full border border-[#eeeae6]">
                  <div 
                    className="bg-[#caa83a] h-full transition-all duration-500" 
                    style={{ width: `${Math.min(100, (totalSaved / nextRankTarget) * 100)}%` }}
                  />
                </div>
              )}
              {nextRankTarget > 0 && (
                <p className="text-[9px] text-[#5a413d]/60 font-semibold mt-1.5">
                  距离晋级下一头衔还需通过假买再省下 <span className="font-black text-[#b4281e]">￥{(nextRankTarget - totalSaved).toFixed(2)}</span>
                </p>
              )}
            </div>
          </div>
        </section>

        {/* 拦截勋章墙 / Medal System */}
        <section className="bg-white border border-[#e2beb9]/30 rounded-2xl p-4 shadow-sm space-y-3.5">
          <div>
            <h3 className="text-xs font-black text-[#261816] flex items-center gap-1.5">
              <Trophy className="w-4.5 h-4.5 text-[#b4281e]" />
              淘废废荣誉勋章墙
            </h3>
            <p className="text-[10px] text-[#5a413d]/60 font-semibold mt-0.5">
              累计拦截订单越多，解锁的称号和意念段位越高（当前成功拦截: <span className="text-[#b4281e] font-bold">{orders.length}</span> 个）
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {BADGES.map((badge) => {
              const isUnlocked = orders.length >= badge.countNeeded;
              const BadgeIcon = badge.icon;

              return (
                <button
                  key={badge.id}
                  id={`badge-btn-${badge.id}`}
                  onClick={() => setSelectedBadge({ ...badge, isUnlocked })}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all relative ${
                    isUnlocked
                      ? `${badge.bgColorClass} cursor-pointer hover:scale-[1.03] shadow-xs active:scale-95`
                      : "bg-[#fcfbf9]/60 border-zinc-200 opacity-60 hover:opacity-80"
                  }`}
                >
                  {/* Badge status bubble indicator */}
                  <div className="absolute top-1.5 right-1.5">
                    {isUnlocked ? (
                      <span className="flex h-1.5 w-1.5 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                      </span>
                    ) : (
                      <Lock className="w-2.5 h-2.5 text-zinc-400" />
                    )}
                  </div>

                  <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 shadow-xs ${
                    isUnlocked ? "bg-white/80" : "bg-zinc-100"
                  }`}>
                    <BadgeIcon className={`w-5 h-5 ${isUnlocked ? badge.colorClass : "text-zinc-400"}`} />
                  </div>

                  <span className={`text-[11px] font-black tracking-tight ${isUnlocked ? "text-[#261816]" : "text-zinc-500"}`}>
                    {badge.name}
                  </span>

                  <span className="text-[8px] font-bold text-zinc-400 mt-0.5">
                    {isUnlocked ? "已解锁" : `需拦截 ${badge.countNeeded} 笔`}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Address Card Container list */}
        <section className="bg-white border border-[#e2beb9]/30 rounded-2xl p-4 shadow-sm">
          <div 
            onClick={onManageAddress}
            className="flex justify-between items-center pb-3 border-b border-[#e2beb9]/10 cursor-pointer group"
          >
            <div className="flex items-center gap-2">
              <MapPin className="w-4.5 h-4.5 text-[#b4281e]" />
              <span className="text-xs font-black text-[#261816]">我的虚拟收货地址</span>
            </div>
            <span className="text-[10px] font-bold text-[#b4281e] flex items-center gap-0.5 hover:underline group-hover:translate-x-0.5 transition-transform">
              管理/新增 <ArrowRight className="w-3 h-3" />
            </span>
          </div>

          <div className="pt-3">
            {activeAddress ? (
              <div className="text-xs">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-[#261816]">{activeAddress.recipient}</span>
                  <span className="text-[10px] text-[#5a413d]/60 font-semibold">{activeAddress.phone}</span>
                  <span className="bg-[#b4281e]/10 text-[#b4281e] text-[8px] px-1.5 rounded font-black">
                    {activeAddress.tag}
                  </span>
                </div>
                <p className="text-[#5a413d] leading-normal truncate">{activeAddress.region} {activeAddress.detail}</p>
              </div>
            ) : (
              <div className="py-2 text-center text-[#5a413d]/50 text-xs">
                暂未设置收货地址，点击上方进行一键生成。
              </div>
            )}
          </div>
        </section>

        {/* 消费后悔日记 / REGRET DIARIES SECTION */}
        <section className="bg-white border border-[#e2beb9]/30 rounded-2xl p-4 shadow-sm space-y-3.5">
          <div className="flex justify-between items-center pb-2 border-b border-[#e2beb9]/10">
            <div>
              <h3 className="text-xs font-black text-[#261816] flex items-center gap-1.5">
                <BookOpen className="w-4.5 h-4.5 text-[#b4281e]" />
                消费后悔药日记
              </h3>
              <p className="text-[10px] text-[#5a413d]/60 font-semibold mt-0.5">
                每一次将冲动落在笔头，都是理智战胜物欲的勋章
              </p>
            </div>
            {regretDiaries.length > 0 && (
              <span className="bg-emerald-50 text-[#006b5a] border border-emerald-200 text-[9px] font-mono px-2 py-0.5 rounded-full font-black uppercase shrink-0">
                立省 ￥{regretDiaries.reduce((sum, d) => sum + d.price, 0).toFixed(2)}
              </span>
            )}
          </div>

          {regretDiaries.length === 0 ? (
            <div className="py-8 text-center text-[#5a413d]/50 text-xs space-y-1.5">
              <p>📖 你的后悔药日记还空空如也</p>
              <p className="text-[10px] opacity-75 max-w-xs mx-auto">
                遇到纠结想买的宝贝？快去“咨询省钱袋袋”吐个槽，或者在聊天中记上一笔，见证你的心理成长！
              </p>
              <button 
                onClick={() => onNavigateTab(0)}
                className="mt-3 text-[10px] font-black text-[#b4281e] underline hover:text-[#ff5e4d]"
              >
                去商城选个商品聊聊 &rarr;
              </button>
            </div>
          ) : (
            <div className="space-y-3.5 max-h-[360px] overflow-y-auto pr-1 scrollbar-thin">
              {regretDiaries.map((diary) => (
                <div 
                  key={diary.id}
                  className="bg-[#fcfbf9]/90 border border-[#e2beb9]/25 p-3 rounded-xl space-y-2.5 shadow-xs relative overflow-hidden group hover:border-[#ff5e4d]/40 transition-all text-left"
                >
                  {/* Decorative badge background element */}
                  <div className="absolute right-0 top-0 bg-gradient-to-l from-red-500/5 to-transparent w-1/3 h-full pointer-events-none" />

                  {/* Header of Entry */}
                  <div className="flex justify-between items-start">
                    <div className="min-w-0 flex-1 pr-2">
                      <span className="text-[9px] text-zinc-400 font-mono block leading-none mb-1">
                        {diary.createdAt}
                      </span>
                      <h4 className="text-xs font-extrabold text-[#261816] truncate leading-tight">
                        {diary.itemName}
                      </h4>
                    </div>
                    <span className="text-xs font-mono font-bold text-[#b4281e] shrink-0 bg-[#fff0ee] px-2 py-0.5 border border-[#ff5e4d]/10">
                      ￥{diary.price}
                    </span>
                  </div>

                  {/* Content body split: Before / After */}
                  <div className="grid grid-cols-1 gap-2 text-[11px] leading-relaxed">
                    {/* Before State */}
                    <div className="bg-[#fffbf6] border-l-2 border-[#b4281e]/40 p-2 rounded-r-lg">
                      <div className="flex items-center gap-1 text-[9px] font-bold text-[#b4281e] opacity-90 uppercase tracking-wider mb-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#b4281e] animate-pulse"></span>
                        冲动时的病灶 / THE IMPULSE
                      </div>
                      <p className="text-[#5a413d] font-medium font-serif italic">
                        “{diary.moodBefore}”
                      </p>
                    </div>

                    {/* After State */}
                    <div className="bg-[#f5fbf9] border-l-2 border-emerald-500/40 p-2 rounded-r-lg">
                      <div className="flex items-center gap-1 text-[9px] font-bold text-emerald-700 opacity-90 uppercase tracking-wider mb-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                        冷静拦截的觉醒 / THE AWAKENING
                      </div>
                      <p className="text-[#334d43] font-semibold font-serif italic text-left">
                        “{diary.moodAfter}”
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Interactive FAQ and Intervention Help */}
        <section className="bg-[#f7f3f0] border border-[#eeeae6] rounded-2xl p-4 space-y-3">
          <h3 className="text-xs font-black text-[#261816] flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-[#b4281e]" />
            省钱自助解压中心
          </h3>

          <div className="space-y-2.5">
            <div className="bg-white rounded-xl p-3 border border-[#eeeae6] text-xs">
              <p className="font-bold text-[#261816] mb-1 flex items-center gap-1">
                <span className="text-[#b4281e]">Q:</span> 
                我的商品什么时候发货？
              </p>
              <p className="text-[#5a413d] opacity-90 leading-relaxed font-semibold">
                <span className="text-[#006b5a] font-black">A:</span> 
                根据物理宇宙法则，不发货是永久态。但它会永远完美的、不占任何空间地存储在您的意念购物车中。
              </p>
            </div>

            <div className="bg-white rounded-xl p-3 border border-[#eeeae6] text-xs">
              <p className="font-bold text-[#261816] mb-1 flex items-center gap-1">
                <span className="text-[#b4281e]">Q:</span> 
                假买真的能带来快乐吗？
              </p>
              <p className="text-[#5a413d] opacity-90 leading-relaxed font-semibold">
                <span className="text-[#006b5a] font-black">A:</span> 
                现代消费主义的核心就是下单时的多巴胺，收到快递那一刻多巴胺就已耗尽。假买保留了下单的最爽体验，摒弃了还信用卡的绝望。
              </p>
            </div>
          </div>
        </section>

        {/* Action button */}
        <div className="pt-2">
          <button 
            onClick={onNavigateHome}
            className="w-full h-11 bg-[#fff0ee] hover:bg-[#ffe9e6] border border-[#e2beb9]/40 rounded-full font-bold text-xs text-[#b4281e] active:scale-95 transition-all shadow-sm"
          >
            返回商城继续假装大富大贵
          </button>
        </div>
      </main>

      {/* Badge Detail Modal */}
      <AnimatePresence>
        {selectedBadge && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#261816]/70 backdrop-blur-xs"
              onClick={() => setSelectedBadge(null)}
            />

            {/* Modal Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-[#FFFDF9] w-full max-w-xs rounded-3xl p-5 flex flex-col items-center text-center relative z-10 shadow-2xl border border-[#e2beb9]/30"
            >
              <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-3.5 ${
                selectedBadge.isUnlocked ? selectedBadge.bgColorClass : 'bg-zinc-100 border border-zinc-200'
              }`}>
                {selectedBadge.isUnlocked ? (
                  <selectedBadge.icon className={`w-7 h-7 ${selectedBadge.colorClass}`} />
                ) : (
                  <Lock className="w-6 h-6 text-zinc-400" />
                )}
              </div>

              <span className={`text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded-full border mb-2 ${
                selectedBadge.isUnlocked 
                  ? "bg-[#fff0ee] text-[#b4281e] border-[#ff5e4d]/20" 
                  : "bg-zinc-100 text-zinc-500 border-zinc-200"
              }`}>
                {selectedBadge.isUnlocked ? "已解锁勋章 / UNLOCKED" : `未解锁 (需拦截 ${selectedBadge.countNeeded} 笔)`}
              </span>

              <h4 className="text-sm font-black text-[#261816] mb-1.5">{selectedBadge.name}</h4>
              
              <p className="text-[11px] text-[#5a413d] font-semibold leading-relaxed px-1 mb-3.5">
                {selectedBadge.description}
              </p>

              {selectedBadge.isUnlocked && selectedBadge.funnyQuote && (
                <div className="w-full bg-[#f7f3f0] border border-[#eeeae6] rounded-xl p-2.5 mb-5">
                  <p className="text-[10px] text-[#5a413d]/80 italic font-bold leading-normal">
                    {selectedBadge.funnyQuote}
                  </p>
                </div>
              )}

              <button
                onClick={() => setSelectedBadge(null)}
                className="w-full h-10 bg-gradient-to-r from-[#FF7F6B] to-[#FF5E4D] text-white font-bold text-xs tracking-widest uppercase rounded-full hover:opacity-95 shadow-sm transition-all"
              >
                太棒了 / OK
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
