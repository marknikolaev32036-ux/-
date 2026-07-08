import { useState, useRef, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, 
  Send, 
  Smile, 
  HelpCircle, 
  Sparkles, 
  User, 
  ShoppingBag,
  HeartCrack,
  Flame,
  X
} from "lucide-react";
import { ChatMessage, Product } from "../types";

interface FeiChatbotProps {
  onBack: () => void;
  activeProduct?: Product | null;
  onAddRegretDiary: (diary: { itemName: string; price: number; moodBefore: string; moodAfter: string }) => void;
}

const MOOD_BEFORE_TAGS = [
  "深夜空虚寂寞冷",
  "直播间倒计时洗脑",
  "跨店满减凑单魔咒",
  "压力过大报复性消费",
  "被种草短视频洗脑",
  "单纯闲得慌手痒"
];

const MOOD_AFTER_TAGS = [
  "不买立省100%，爽！",
  "意念下单，不占地不花钱！",
  "钱包守住了，睡个安稳觉！",
  "识破了商家的促销套路！",
  "理智重新占领智商高地！"
];

const PRESET_PROMPTS = [
  "这个商品到底有多无用？劝退我！",
  "今晚好空虚，想花钱买快乐，求骂醒！",
  "零元购的终极奥义是什么？",
  "快教我一键暴富的呼吸法！"
];

const BOT_RESPONSES: Record<string, string[]> = {
  "这个商品到底有多无用？劝退我！": [
    "哼！( ˘ω˘ ) 这个宝贝买回去之后，它的首要任务就是收集灰尘。你买的是收纳盒吗？不，你买的是‘我会重新自律’的幻想！最后你只会把它堆在柜子底，和前26次努力一样！",
    "哈哈！买它只会占用你本就不宽裕的物理空间，还要在搬家时流着泪嫌它重。假买它，你用意念拥有了它，节省物理空间，钱包还一分没少！"
  ],
  "今晚好空虚，想花钱买快乐，求骂醒！": [
    "啪！醒醒！(。-`ω´-) 消费主义的快乐只有付款后的那一秒！收货的瞬间你就索然无味了。如果你觉得空虚，来淘废废假买十个纯金板砖！看着购物车里 ￥88,888 的虚荣感，却不用搬砖还款，这难道不香吗？！",
    "空虚是心灵的感冒，买落灰的破烂治不好它。把它们放进淘废废的购物车，你已经获得了拥有感，现在闭上眼睛，深呼吸，你的银行卡额度依然完美无缺！这就是白嫖宇宙的快乐！"
  ],
  "零元购的终极奥义是什么？": [
    "终极奥义就是：‘不买立省100%，假买快乐也100%’！( • ̀ω•́ ) 我们把物欲和账单完美剥离。你负责意念下单收获多巴胺，淘废废负责永不发货保障财务安全。天作之合！",
    "把冲动留在云端，把踏实留在卡里。零物理空间占用，零纸箱碳排放，零信用卡账单。这是真正的低碳省钱、意念奢华生活！"
  ],
  "快教我一键暴富的呼吸法！": [
    "呼气——排出对精致生活的虚荣幻想；吸气——吸入银行卡里没减少的余额！( ˘ω˘ ) 每假装买下一件 ￥3000 的大件，就在心里默念‘我又赚了三千’。呼吸三个来回，你就是意念神级省钱大富豪！",
    "暴富的秘诀在于不流失！每一次假结账，都是一次完美的‘资金防御拦截’。守护住卡里的钱，你就已经是自己人生最合格的精算师了！"
  ]
};

const RANDOM_REPLIES = [
  "哎呀，人家只是一只圆滚滚的虚拟购物袋，除了帮你省钱，什么都不知道啦！( ˘ω˘ )",
  "省钱才是最潮的生活方式，快去把购物车里那些‘以为有用’的宝贝假结算了吧！",
  "叮咚！恭喜你触发了‘不扣钱’神圣被动，本场对话纯属治愈解压，不收任何话费！",
  "生活很累，但守护你的钱包，废废是绝对认真的！(。-`ω´-)",
  "你离意念省钱宗师只差一次‘去假结算’了，看好你哟！⭐"
];

export default function FeiChatbot({ onBack, activeProduct, onAddRegretDiary }: FeiChatbotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "feifei",
      text: activeProduct 
        ? `嗨！你想聊聊这个【${activeProduct.name}】吗？让废废来帮你冷静一下，戳破它的‘精致幻觉’！( • ̀ω•́ )`
        : "你好呀！我是淘废废的首席省钱疗愈师 FeiFei！( ˘ω˘ ) 无论你是想报复性消费，还是被那些花里胡哨的种草文洗脑，快和我说说，让我来守护你的理智和钱包！",
      timestamp: "刚刚"
    }
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Diary Modal States
  const [showDiaryModal, setShowDiaryModal] = useState(false);
  const [diaryItemName, setDiaryItemName] = useState("");
  const [diaryPrice, setDiaryPrice] = useState("");
  const [diaryMoodBefore, setDiaryMoodBefore] = useState("");
  const [diaryMoodAfter, setDiaryMoodAfter] = useState("");
  const [isSuccessToast, setIsSuccessToast] = useState(false);

  const openDiaryModal = () => {
    setDiaryItemName(activeProduct?.name || "");
    setDiaryPrice(activeProduct?.price?.toString() || "");
    setDiaryMoodBefore("");
    setDiaryMoodAfter("");
    setShowDiaryModal(true);
  };

  const handleSaveDiary = (e: FormEvent) => {
    e.preventDefault();
    if (!diaryItemName.trim()) return;

    onAddRegretDiary({
      itemName: diaryItemName,
      price: Number(diaryPrice) || 0,
      moodBefore: diaryMoodBefore.trim() || "单纯的消费冲动",
      moodAfter: diaryMoodAfter.trim() || "理智大觉醒，成功守护钱包！"
    });

    setShowDiaryModal(false);

    // Append beautiful messages directly into the chat list
    const userNoteMsg: ChatMessage = {
      id: "diary-sys-user-" + Date.now(),
      sender: "user",
      text: `📝 我写下了一笔消费后悔日记：\n【物品】${diaryItemName}\n【预算】￥${diaryPrice || 0}\n【冲动状态】${diaryMoodBefore || "无拘无束"}\n【冷静现状】${diaryMoodAfter || "大彻大悟"}`,
      timestamp: "刚刚"
    };

    const feifeiCelebrateMsg: ChatMessage = {
      id: "diary-sys-bot-" + Date.now(),
      sender: "feifei",
      text: `🎉 叮咚！你的‘消费后悔日记’已成功入库！废废给你的理智点赞！(๑•̀ㅂ•́)و✧ 通过记录当时的‘冲动病灶’与冷静后的‘觉醒神智’，你的理智防火墙正在变得更强！可以在‘我的 - 后悔日记’里随时查阅。干得漂亮，今天又是完美白嫖、存款+1的一天！`,
      timestamp: "官方"
    };

    setMessages(prev => [...prev, userNoteMsg, feifeiCelebrateMsg]);

    // Trigger success toast animation
    setIsSuccessToast(true);
    setTimeout(() => setIsSuccessToast(false), 3000);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: "msg-" + Date.now(),
      sender: "user",
      text,
      timestamp: "刚刚"
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");

    // Simulate response
    setTimeout(() => {
      let replyText = "";
      if (BOT_RESPONSES[text]) {
        const reps = BOT_RESPONSES[text];
        replyText = reps[Math.floor(Math.random() * reps.length)];
      } else {
        // Simple search or random
        if (text.includes("买") || text.includes("想买") || text.includes("剁手")) {
          replyText = "消费主义的陷阱无处不在！买之前问问自己：它能吃吗？能帮你实现财富自由吗？不能的话，赶紧在淘废废里假装买一下，然后关掉手机去碎觉！(。-`ω´-)";
        } else {
          replyText = RANDOM_REPLIES[Math.floor(Math.random() * RANDOM_REPLIES.length)];
        }
      }

      const botMsg: ChatMessage = {
        id: "msg-bot-" + Date.now(),
        sender: "feifei",
        text: replyText,
        timestamp: "刚刚"
      };
      setMessages(prev => [...prev, botMsg]);
    }, 800);
  };

  return (
    <div className="w-full min-h-screen bg-[#0A0A0A] text-[#F5F5F5] flex flex-col justify-between font-sans relative selection:bg-white/10">
      {/* Header bar */}
      <header className="sticky top-0 z-40 bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/10 h-[64px] flex justify-between items-center px-4 shadow-sm shrink-0">
        <button 
          onClick={onBack}
          className="w-10 h-10 flex items-center justify-center rounded-none bg-white/5 border border-white/10 active:scale-95 transition-all text-white"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex flex-col items-center">
          <span className="font-serif italic text-sm text-[#F5F5F5]">FeiFei 理智介入 / DEFENSE</span>
          <span className="text-[9px] text-white/50 font-mono tracking-widest uppercase">● 钱包安全守护已启用</span>
        </div>
        <button 
          onClick={onBack} 
          className="w-10 h-10 flex items-center justify-center rounded-none bg-white/5 border border-white/10 active:scale-95 transition-all text-white"
        >
          <X className="w-4 h-4" />
        </button>
      </header>

      {/* Messages body area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {/* Active product brief context summary banner */}
        {activeProduct && (
          <div className="bg-white/[0.02] border border-white/10 rounded-none p-3 flex gap-3 items-center shadow-none animate-in fade-in">
            <img className="w-10 h-10 object-cover rounded-none border border-white/10 grayscale brightness-110" src={activeProduct.image} alt={activeProduct.name} />
            <div className="min-w-0 flex-1">
              <p className="text-[9px] font-mono tracking-wider text-white/40 uppercase">当前咨询商品 / INQUIRY ITEM</p>
              <p className="text-xs font-serif italic text-white truncate">{activeProduct.name}</p>
            </div>
            <span className="text-xs font-mono font-bold text-white">￥{activeProduct.price}</span>
          </div>
        )}

        {/* Chat message bubbles list */}
        {messages.map((msg) => {
          const isMe = msg.sender === "user";
          return (
            <div 
              key={msg.id}
              className={`flex items-start gap-2.5 max-w-[85%] ${isMe ? "ml-auto flex-row-reverse" : ""}`}
            >
              {/* Avatar circle representation */}
              <div className={`w-8 h-8 rounded-none overflow-hidden flex items-center justify-center border shrink-0 ${
                isMe ? "bg-white/10 border-white/10" : "bg-white/5 border-white/10"
              }`}>
                {isMe ? (
                  <User className="w-4 h-4 text-white" />
                ) : (
                  <img 
                    className="w-6 h-6 object-contain filter grayscale brightness-125 animate-float" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGQMMMf_p0BVsBlswyJkt4oQ9lYFnoh2FTnNUOvmY5Jb7JqFhVetTRa-qhgAYe43YXEGRllq71J_6uJgd_NxhaUJBSH59CXfXFOxiWI9mFjamABc_KlJqEErqh0DOeaxT4RXDnjBKdFGq8vp0Xaqwyil06iHiEDth9KoLn1TGDHrl9VKQIpY5d1DZW01BoaCVu9fhq-5nmtft2UD9Th7gkqEFUi1uzivBVCk1Rvy2o1JsUmyLHQ1HHi1addlIQRkpI7SzgyZ9RbDm2" 
                    alt="FeiFei Chat" 
                  />
                )}
              </div>

              {/* Message bubble itself */}
              <div className={`p-3 rounded-none text-xs leading-relaxed font-serif ${
                isMe 
                  ? "bg-white text-black font-semibold" 
                  : "bg-white/[0.02] text-white/90 border border-white/10"
              }`}>
                <p>{msg.text}</p>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Regret Diary Trigger Button */}
      <div className="bg-[#0A0A0A] px-4 pt-3 shrink-0">
        <button
          onClick={openDiaryModal}
          className="w-full h-11 bg-gradient-to-r from-red-500/10 to-[#ff5e4d]/10 hover:from-red-500/15 hover:to-[#ff5e4d]/15 border border-[#ff5e4d]/30 hover:border-[#ff5e4d]/50 text-[#ff5e4d] font-bold text-xs tracking-wider rounded-none flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer"
        >
          <HeartCrack className="w-4 h-4" />
          <span>📝 记一笔消费后悔日记 / WRITE REGRET DIARY</span>
        </button>
      </div>

      {/* Preset interactive query tags */}
      <div className="bg-[#0A0A0A] border-t border-white/10 pt-3 px-4 shrink-0">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
          {PRESET_PROMPTS.map((p, idx) => (
            <button
              key={idx}
              onClick={() => sendMessage(p)}
              className="px-3.5 py-1.5 rounded-none border border-white/15 bg-transparent hover:bg-white/10 text-white/80 text-[10px] font-mono uppercase tracking-wide shrink-0 whitespace-nowrap active:scale-95 transition-all"
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Chat bottom action input box form */}
      <footer className="p-3 bg-[#0A0A0A] border-t border-white/10 flex items-center gap-2 shrink-0">
        <input 
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") sendMessage(input); }}
          placeholder="跟省钱袋袋聊聊你的消费焦虑吧..." 
          className="flex-1 h-11 bg-black border border-white/10 focus:border-white/30 focus:ring-0 rounded-none px-4 text-xs font-serif italic text-white placeholder:text-white/20"
        />
        <button 
          onClick={() => sendMessage(input)}
          disabled={!input.trim()}
          className={`w-11 h-11 rounded-none flex items-center justify-center transition-all ${
            input.trim() 
              ? "bg-white text-black hover:bg-zinc-200 active:scale-95" 
              : "bg-white/5 text-white/20 border border-white/10 cursor-not-allowed"
          }`}
        >
          <Send className="w-4 h-4" />
        </button>
      </footer>

      {/* Regret Diary Form Modal */}
      <AnimatePresence>
        {showDiaryModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-xs"
              onClick={() => setShowDiaryModal(false)}
            />

            {/* Modal Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-[#121212] w-full max-w-sm rounded-none border border-white/10 p-5 relative z-10 flex flex-col max-h-[85vh] overflow-y-auto scrollbar-none shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/15 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <HeartCrack className="w-5 h-5 text-[#ff5e4d]" />
                  <span className="font-serif italic text-sm text-white">消费后悔日记 / REGRET DIARY</span>
                </div>
                <button 
                  type="button"
                  onClick={() => setShowDiaryModal(false)}
                  className="text-white/40 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveDiary} className="space-y-4 text-left">
                {/* Item Name */}
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-white/50 mb-1.5">
                    冲动买下的物品 / ITEM NAME
                  </label>
                  <input
                    type="text"
                    required
                    value={diaryItemName}
                    onChange={(e) => setDiaryItemName(e.target.value)}
                    placeholder="例如：发光掏耳勺、双十一凑单垃圾、高档晾衣架..."
                    className="w-full h-10 bg-black border border-white/10 focus:border-white/30 focus:ring-0 text-white text-xs px-3 rounded-none placeholder:text-white/20"
                  />
                </div>

                {/* Price */}
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-white/50 mb-1.5">
                    预算价格 / BUDGETED PRICE (元)
                  </label>
                  <input
                    type="number"
                    value={diaryPrice}
                    onChange={(e) => setDiaryPrice(e.target.value)}
                    placeholder="0.00"
                    min="0"
                    className="w-full h-10 bg-black border border-white/10 focus:border-white/30 focus:ring-0 text-white text-xs px-3 rounded-none placeholder:text-white/20"
                  />
                </div>

                {/* Mood Before */}
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-white/50 mb-1.5">
                    冲动时的心理状态 / HOW I FELT BEFORE
                  </label>
                  <textarea
                    rows={2}
                    value={diaryMoodBefore}
                    onChange={(e) => setDiaryMoodBefore(e.target.value)}
                    placeholder="当时为什么想买？是什么心理在作祟？（可从下方快速选择或自定义）"
                    className="w-full bg-black border border-white/10 focus:border-white/30 focus:ring-0 text-white text-xs p-3 rounded-none placeholder:text-white/20 resize-none"
                  />
                  {/* Quick tags */}
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {MOOD_BEFORE_TAGS.map((tag, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setDiaryMoodBefore(tag)}
                        className="px-2 py-1 text-[9px] font-mono border border-white/10 bg-white/5 text-white/60 hover:bg-white/10 hover:text-white transition-all rounded-none"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mood After */}
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-white/50 mb-1.5">
                    冷静拦截后的觉醒感受 / HOW I FEEL NOW
                  </label>
                  <textarea
                    rows={2}
                    value={diaryMoodAfter}
                    onChange={(e) => setDiaryMoodAfter(e.target.value)}
                    placeholder="现在拦截成功后，心里舒坦吗？获得了什么觉醒感悟？"
                    className="w-full bg-black border border-white/10 focus:border-white/30 focus:ring-0 text-white text-xs p-3 rounded-none placeholder:text-white/20 resize-none"
                  />
                  {/* Quick tags */}
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {MOOD_AFTER_TAGS.map((tag, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setDiaryMoodAfter(tag)}
                        className="px-2 py-1 text-[9px] font-mono border border-white/10 bg-white/5 text-white/60 hover:bg-white/10 hover:text-white transition-all rounded-none"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full h-11 bg-white hover:bg-zinc-200 text-black font-extrabold text-xs tracking-wider uppercase rounded-none mt-4 transition-all active:scale-[0.98] cursor-pointer"
                >
                  写入我的人生成长日记 / SAVE DIARY
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Success Toast */}
      <AnimatePresence>
        {isSuccessToast && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-18 left-1/2 -translate-x-1/2 bg-emerald-500 text-white font-extrabold text-xs px-4 py-2.5 shadow-lg border border-emerald-400/30 tracking-wide z-[60] rounded-none flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 animate-pulse" />
            <span>日记保存成功！理智防御指数 +100 🛡️</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
