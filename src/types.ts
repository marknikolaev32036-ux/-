export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  wasteIndex: number; // e.g., 95 for 95%
  category: string; // e.g., "深夜冲动"
  salesCount: string; // e.g., "2.4w人已买"
  description: string;
  badges: string[]; // e.g., ["不扣钱", "不发货", "不占空间"]
  detailImages: string[];
  isFlashSale?: boolean;
  tag?: string; // e.g., "健身幻觉 +100", "深夜必备", "假装很有钱"
  spec?: string; // default spec details
}

export interface CartItem {
  product: Product;
  quantity: number;
  selected: boolean;
  spec: string;
}

export interface VirtualAddress {
  id: string;
  recipient: string;
  phone: string;
  region: string;
  detail: string;
  tag: string; // "家" | "公司" | "学校" | "废废星球"
  isDefault: boolean;
}

export interface Order {
  id: string;
  items: CartItem[];
  address: VirtualAddress;
  totalSaved: number;
  createdAt: string;
  trackingNumber: string;
  note?: string;
  status: "processing" | "intercepted" | "delayed" | "completed";
}

export interface ChatMessage {
  id: string;
  sender: "user" | "feifei";
  text: string;
  timestamp: string;
}

export interface RegretDiary {
  id: string;
  itemName: string;          // 冲动买下的物品
  price: number;             // 预算/价格
  moodBefore: string;        // 冲动购买时的心理状态
  moodAfter: string;         // 冷静反思后的觉醒感受
  createdAt: string;         // 记录时间
}
