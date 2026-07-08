import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, 
  Sparkles, 
  Wand2, 
  Rocket, 
  Check,
  ShieldCheck
} from "lucide-react";
import { VirtualAddress } from "../types";

interface AddressViewProps {
  onBack: () => void;
  onSaveAddress: (address: VirtualAddress) => void;
}

const MOCK_FUNNY_NAMES = [
  "白日梦患者", 
  "剁手退火师", 
  "空气收藏家", 
  "首席躺平摸鱼官", 
  "深夜冲动买手", 
  "五分钟健身达人",
  "断舍离失败组长"
];

const MOCK_FUNNY_PHONES = [
  "199-MOU-YU-999", 
  "188-BAI-RI-666", 
  "177-DON-SHU-888", 
  "138-FEI-FEI-404",
  "155-SENG-QIAN-100"
];

const MOCK_FUNNY_REGIONS = [
  "白梦省 冲动市 幻想区", 
  "摸鱼省 躺平市 暴富区", 
  "脑洞省 白日市 乐天区", 
  "废废星球 珊瑚系 快乐城区",
  "云端省 纸上谈兵市 意念区"
];

const MOCK_FUNNY_DETAILS = [
  "白日梦境路 999号 精神股东大厦 88层",
  "意念下单街 66号 存款守护办公室",
  "空气收藏胡同 10号 尘埃博物馆",
  "躺平大道 404号 摸鱼池塘旁边",
  "快乐星空轨 001号 极乐太空舱"
];

export default function AddressView({ onBack, onSaveAddress }: AddressViewProps) {
  const [recipient, setRecipient] = useState("");
  const [phone, setPhone] = useState("");
  const [region, setRegion] = useState("点击选择地区");
  const [detail, setDetail] = useState("");
  const [selectedTag, setSelectedTag] = useState("家");
  const [isGenerated, setIsGenerated] = useState(false);

  const handleOneClickGenerate = () => {
    const name = MOCK_FUNNY_NAMES[Math.floor(Math.random() * MOCK_FUNNY_NAMES.length)];
    const ph = MOCK_FUNNY_PHONES[Math.floor(Math.random() * MOCK_FUNNY_PHONES.length)];
    const reg = MOCK_FUNNY_REGIONS[Math.floor(Math.random() * MOCK_FUNNY_REGIONS.length)];
    const dt = MOCK_FUNNY_DETAILS[Math.floor(Math.random() * MOCK_FUNNY_DETAILS.length)];
    const tags = ["家", "公司", "学校", "废废星球"];
    const tg = tags[Math.floor(Math.random() * tags.length)];

    setRecipient(name);
    setPhone(ph);
    setRegion(reg);
    setDetail(dt);
    setSelectedTag(tg);
    setIsGenerated(true);

    setTimeout(() => {
      setIsGenerated(false);
    }, 1500);
  };

  const handleSave = () => {
    if (!recipient || recipient.trim() === "") return;
    
    const newAddress: VirtualAddress = {
      id: "addr-" + Date.now(),
      recipient,
      phone: phone || "138-****-0000",
      region: region === "点击选择地区" ? "云梦泽省 自由市" : region,
      detail: detail || "心旷神怡大草原",
      tag: selectedTag,
      isDefault: true // Automatically make active
    };
    
    onSaveAddress(newAddress);
  };

  return (
    <div className="w-full min-h-screen bg-[#FFFDF9] text-[#261816] pb-36 font-sans relative selection:bg-red-100">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#e2beb9]/20 h-[64px] flex justify-between items-center px-4 shadow-sm">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-[#e2beb9]/30 active:scale-95 transition-all text-[#b4281e] hover:bg-[#fff0ee]/20"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-base font-black tracking-widest text-[#b4281e] ml-2">新增虚拟地址 / ADDRESS</h1>
        </div>
        <div className="w-10" />
      </header>

      <main className="px-4 pt-4 space-y-6 max-w-md mx-auto">
        {/* Warning Banner */}
        <section className="bg-[#fff0ee]/50 border border-[#e2beb9]/20 p-4 rounded-2xl flex gap-4 relative overflow-hidden shadow-sm">
          <div className="w-12 h-12 bg-white border border-[#e2beb9]/30 rounded-xl flex items-center justify-center shrink-0 overflow-hidden">
            <img 
              className="w-10 h-10 object-contain" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlYX6A0vzaLyG4ThQuATATE0g6wa62QO_JFyjgF6yoOASV7HH-udRlZCQwaIo4JHmf6UqxkudZbUf1PaVUxlqkiVibo9gFJkxL1qoyV4WGbkbthQigUE0gTVUJ3HnLgvymL_-WEYZVKu8xxI9i3KYNiJNNgVHvJfhG-Qx1eJhOFHjGVbbJQ91Z-IePFFhPDi--XGjGWJEa6xmL1gHJT2A6DMBxMrqo9N0Xnnv1WWr_8Ve35D_2pZLMa-_UJXSSGPXCQaVaJBOeNWYN" 
              alt="Mascot Warning" 
            />
          </div>
          <div className="flex-1">
            <p className="text-xs text-[#5a413d] font-semibold leading-normal">
              淘废废绝对不配送实体，为安全守护个人隐私，请尽情虚构，绝不推荐填写任何您的现实敏感地址。
            </p>
            <div className="mt-2 text-[9px] font-bold uppercase tracking-widest text-[#b4281e] bg-[#fff0ee] px-2.5 py-0.5 rounded-full border border-[#e2beb9]/30 inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#b4281e]" />
              <span>保护隐私 · 尽情虚构 / SECURED</span>
            </div>
          </div>
        </section>

        {/* Form controls */}
        <section className="space-y-4">
          {/* One click magic button */}
          <button 
            onClick={handleOneClickGenerate}
            className="w-full h-12 border border-dashed border-[#e2beb9] hover:border-[#b4281e] text-[#b4281e] bg-[#fff0ee]/40 hover:bg-[#fff0ee]/60 rounded-full font-bold font-mono uppercase tracking-widest text-xs transition-all active:scale-[0.98] flex items-center justify-center gap-1.5"
          >
            <Wand2 className={`w-4 h-4 ${isGenerated ? "animate-spin" : ""}`} />
            一键生成废废地址 / GENERATE
          </button>

          <div className="bg-white border border-[#e2beb9]/20 rounded-2xl p-4 space-y-4 shadow-sm">
            {/* Nickname input */}
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono uppercase tracking-wider text-[#5a413d]/50 ml-1">收货人昵称 / RECIPIENT</label>
              <div className="bg-[#FFFDF9] rounded-xl px-3.5 py-2.5 border border-[#e2beb9]/40 focus-within:border-[#ff5e4d]/30 transition-all">
                <input 
                  type="text"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  placeholder="如何称呼您？ (如: 摸鱼专家)" 
                  className="w-full bg-transparent border-none p-0 focus:ring-0 text-xs text-[#261816] placeholder:text-[#5a413d]/30 font-bold"
                />
              </div>
            </div>

            {/* Mobile input */}
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono uppercase tracking-wider text-[#5a413d]/50 ml-1">虚拟手机号 / MOBILE (OPTIONAL)</label>
              <div className="bg-[#FFFDF9] rounded-xl px-3.5 py-2.5 border border-[#e2beb9]/40 focus-within:border-[#ff5e4d]/30 transition-all">
                <input 
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="建议填写搞笑虚构号码" 
                  className="w-full bg-transparent border-none p-0 focus:ring-0 text-xs text-[#261816] placeholder:text-[#5a413d]/30 font-bold"
                />
              </div>
            </div>

            {/* Region select mock */}
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono uppercase tracking-wider text-[#5a413d]/50 ml-1">所在地区 / REGION</label>
              <div 
                onClick={() => {
                  const reg = MOCK_FUNNY_REGIONS[Math.floor(Math.random() * MOCK_FUNNY_REGIONS.length)];
                  setRegion(reg);
                }}
                className="bg-[#FFFDF9] rounded-xl px-3.5 py-2.5 border border-[#e2beb9]/40 hover:border-[#e2beb9]/60 flex justify-between items-center cursor-pointer transition-all"
              >
                <span className={`text-xs font-bold ${region === "点击选择地区" ? "text-[#5a413d]/30" : "text-[#261816]"}`}>
                  {region}
                </span>
                <Sparkles className="w-3.5 h-3.5 text-[#ff5e4d]" />
              </div>
            </div>

            {/* Detailed Address */}
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono uppercase tracking-wider text-[#5a413d]/50 ml-1">详细地址 / DETAIL ADDRESS</label>
              <div className="bg-[#FFFDF9] rounded-xl px-3.5 py-2.5 border border-[#e2beb9]/40 focus-within:border-[#ff5e4d]/30 transition-all">
                <textarea 
                  value={detail}
                  onChange={(e) => setDetail(e.target.value)}
                  placeholder="填写街道、门牌号（虚构越假，钱包越暖）" 
                  rows={2}
                  className="w-full bg-transparent border-none p-0 focus:ring-0 text-xs text-[#261816] placeholder:text-[#5a413d]/30 font-bold resize-none leading-relaxed"
                />
              </div>
            </div>

            {/* Address labels tags */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono uppercase tracking-wider text-[#5a413d]/50 ml-1">地址标签 / TAG</label>
              <div className="flex flex-wrap gap-2">
                {["家", "公司", "学校"].map(tg => {
                  const isActive = selectedTag === tg;
                  return (
                    <button 
                      key={tg}
                      onClick={() => setSelectedTag(tg)}
                      className={`px-3.5 py-1.5 border text-[9px] font-bold uppercase tracking-wider transition-all rounded-full ${
                        isActive 
                          ? "bg-[#b4281e] text-white border-transparent shadow-md" 
                          : "bg-white text-[#5a413d]/70 border-[#e2beb9]/30 hover:bg-[#fff0ee]/40 font-semibold"
                      }`}
                    >
                      {tg}
                    </button>
                  );
                })}
                <button 
                  onClick={() => setSelectedTag("废废星球")}
                  className={`px-3.5 py-1.5 border text-[9px] font-bold uppercase tracking-wider flex items-center gap-1 transition-all rounded-full ${
                    selectedTag === "废废星球"
                      ? "bg-gradient-to-r from-[#FF7F6B] to-[#FF5E4D] text-white border-transparent scale-105 shadow-md font-extrabold"
                      : "bg-white text-[#5a413d]/70 border-[#e2beb9]/30 hover:bg-[#fff0ee]/40 font-semibold"
                  }`}
                >
                  <Rocket className="w-3 h-3" />
                  <span>废废星球</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Additional decorative detail card */}
        <div className="border border-dashed border-[#e2beb9]/40 bg-white/50 rounded-2xl p-4 text-center">
          <h3 className="text-xs font-mono uppercase tracking-widest text-[#b4281e] font-extrabold mb-1">关于“废废星球”云地址 / CLOUD DESTINATION</h3>
          <p className="text-[10px] text-[#5a413d]/70 leading-relaxed font-semibold">
            这里是存放“白日梦物欲”的秘密自留地。您的虚拟宝贝将永久封存在美好的云端，净化购物冲动，没有快递盒累赘，意念即刻签收！
          </p>
        </div>
      </main>

      {/* Save action floating bar footer */}
      <div className="fixed bottom-0 left-0 w-full p-4 bg-white/95 backdrop-blur-md border-t border-[#e2beb9]/20 z-40 pb-6 shadow-lg">
        <button 
          onClick={handleSave}
          disabled={!recipient || recipient.trim() === ""}
          className={`w-full h-12 text-xs font-extrabold tracking-widest uppercase shadow-sm transition-all flex items-center justify-center gap-1.5 border ${
            !recipient || recipient.trim() === ""
              ? "bg-[#5a413d]/5 border-[#e2beb9]/20 text-[#5a413d]/30 cursor-not-allowed rounded-full"
              : "bg-gradient-to-r from-[#FF7F6B] to-[#FF5E4D] text-white border-transparent hover:opacity-90 rounded-full shadow-md"
          }`}
        >
          <Check className="w-4 h-4 stroke-[2]" />
          <span>保存虚拟地址 / SAVE ADDRESS</span>
        </button>
      </div>
    </div>
  );
}
