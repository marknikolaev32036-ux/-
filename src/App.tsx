import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Home, 
  Grid2X2, 
  ShoppingBag, 
  ReceiptText, 
  User, 
  ArrowLeft,
  Search,
  HelpCircle,
  Clock,
  Sparkles
} from "lucide-react";

import { Product, CartItem, VirtualAddress, Order, RegretDiary } from "./types";
import { MOCK_PRODUCTS, MOCK_ADDRESSES, CATEGORIES } from "./data";

// Import Views
import SplashView from "./components/SplashView";
import MarketplaceView from "./components/MarketplaceView";
import ProductDetailView from "./components/ProductDetailView";
import CartView from "./components/CartView";
import ConfirmOrderView from "./components/ConfirmOrderView";
import AddressView from "./components/AddressView";
import LogisticsView from "./components/LogisticsView";
import MyProfileView from "./components/MyProfileView";
import FeiChatbot from "./components/FeiChatbot";

export default function App() {
  // Navigation states: 'splash' | 'marketplace' | 'detail' | 'confirm_order' | 'address_manager' | 'chatbot'
  const [currentScreen, setCurrentScreen] = useState<"splash" | "marketplace" | "detail" | "confirm_order" | "address_manager" | "chatbot">("splash");
  
  // Tab index states inside 'marketplace': 0 = Home, 1 = Categories, 2 = Cart, 3 = Logistics, 4 = Profile
  const [activeTab, setActiveTab] = useState<number>(0);
  
  // Selected product context
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Address manager callback return screen
  const [addressBackScreen, setAddressBackScreen] = useState<"marketplace" | "confirm_order">("marketplace");

  // State arrays persisted in localStorage
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [addresses, setAddresses] = useState<VirtualAddress[]>(MOCK_ADDRESSES);
  const [orders, setOrders] = useState<Order[]>([]);
  const [regretDiaries, setRegretDiaries] = useState<RegretDiary[]>([]);

  // Category filtering state propagated to Home Tab
  const [homeCategoryFilter, setHomeCategoryFilter] = useState<string | null>(null);

  // Initialize data from localStorage with beautiful satirical defaults
  useEffect(() => {
    // 1. Initial cart items to match screenshots (luxurious default)
    const storedCart = localStorage.getItem("taofeifei_cart");
    if (storedCart) {
      setCartItems(JSON.parse(storedCart));
    } else {
      const goldBrick = MOCK_PRODUCTS.find(p => p.id === "gold-brick");
      const cleanAir = MOCK_PRODUCTS.find(p => p.id === "forest-air");
      const defaultCart: CartItem[] = [];
      
      if (goldBrick) {
        defaultCart.push({
          product: goldBrick,
          quantity: 1,
          selected: true,
          spec: goldBrick.spec || "2.5kg / 极度奢华版"
        });
      }
      if (cleanAir) {
        defaultCart.push({
          product: cleanAir,
          quantity: 2,
          selected: true,
          spec: cleanAir.spec || "500ml / 限量版"
        });
      }
      setCartItems(defaultCart);
      localStorage.setItem("taofeifei_cart", JSON.stringify(defaultCart));
    }

    // 2. Initial address list
    const storedAddresses = localStorage.getItem("taofeifei_addresses");
    if (storedAddresses) {
      setAddresses(JSON.parse(storedAddresses));
    } else {
      setAddresses(MOCK_ADDRESSES);
      localStorage.setItem("taofeifei_addresses", JSON.stringify(MOCK_ADDRESSES));
    }

    // 3. Initial funny orders list (pre-populated with 1 intercepted order to show timeline right away)
    const storedOrders = localStorage.getItem("taofeifei_orders");
    if (storedOrders) {
      setOrders(JSON.parse(storedOrders));
    } else {
      const sofa = MOCK_PRODUCTS.find(p => p.id === "lazy-sofa");
      const tea = MOCK_PRODUCTS.find(p => p.id === "sunset-tea");
      
      if (sofa && tea) {
        const prefilledOrder: Order = {
          id: "ord-initial",
          trackingNumber: "TFF202607070001",
          items: [
            { product: sofa, quantity: 1, selected: true, spec: "超软限定版 / 樱花粉" },
            { product: tea, quantity: 1, selected: true, spec: "500ml / 虚拟装" }
          ],
          address: MOCK_ADDRESSES[0],
          totalSaved: 1107.90, // Sofa (1999) + Tea (499) total original is 2498, or based on items prices. Let's set 1107.90 to match success screenshots!
          createdAt: new Date().toLocaleDateString(),
          status: "intercepted"
        };
        setOrders([prefilledOrder]);
        localStorage.setItem("taofeifei_orders", JSON.stringify([prefilledOrder]));
      }
    }

    // 4. Initial regret diaries
    const storedDiaries = localStorage.getItem("taofeifei_diaries");
    if (storedDiaries) {
      setRegretDiaries(JSON.parse(storedDiaries));
    } else {
      const defaultDiaries: RegretDiary[] = [
        {
          id: "diary-1",
          itemName: "高科技自动发光双摄挖耳勺",
          price: 199,
          moodBefore: "刷短视频被洗脑，觉得有了它我每天挖耳就能享受到星级SPA，不买就亏了。",
          moodAfter: "在淘废废假买后冷静了。仔细想想，耳朵一礼拜不挖也挺好，199元守住了真香，省下五大杯奶茶！",
          createdAt: "2026-07-06 23:45"
        },
        {
          id: "diary-2",
          itemName: "豪华吃灰家用折叠仰卧起坐健身板",
          price: 599,
          moodBefore: "大吃大喝后突发性愧疚，以为买回来就能变成彭于晏，八块腹肌在向我招手。",
          moodAfter: "猛然回想起家里的跑步机已经沦为高档晾衣架。这次及时剁手，少占地方还省下599元，心安理得地躺平了！",
          createdAt: "2026-07-07 10:15"
        }
      ];
      setRegretDiaries(defaultDiaries);
      localStorage.setItem("taofeifei_diaries", JSON.stringify(defaultDiaries));
    }
  }, []);

  // Add regret diary helper
  const handleAddRegretDiary = (newDiary: Omit<RegretDiary, "id" | "createdAt">) => {
    const diary: RegretDiary = {
      ...newDiary,
      id: "diary-" + Date.now(),
      createdAt: new Date().toLocaleString("zh-CN", { hour12: false })
    };
    const updated = [diary, ...regretDiaries];
    setRegretDiaries(updated);
    localStorage.setItem("taofeifei_diaries", JSON.stringify(updated));
  };

  // Persist cart helper
  const saveCart = (items: CartItem[]) => {
    setCartItems(items);
    localStorage.setItem("taofeifei_cart", JSON.stringify(items));
  };

  // Persist address helper
  const saveAddresses = (addrs: VirtualAddress[]) => {
    setAddresses(addrs);
    localStorage.setItem("taofeifei_addresses", JSON.stringify(addrs));
  };

  // Add item to cart from details or quick-add
  const handleAddToCart = (product: Product, quantity: number = 1) => {
    const existing = cartItems.find(item => item.product.id === product.id);
    if (existing) {
      const updated = cartItems.map(item => 
        item.product.id === product.id 
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
      saveCart(updated);
    } else {
      const newItem: CartItem = {
        product,
        quantity,
        selected: true,
        spec: product.spec || "默认规格"
      };
      saveCart([...cartItems, newItem]);
    }
  };

  // Direct checkout option
  const [checkoutItems, setCheckoutItems] = useState<CartItem[]>([]);
  const handleDirectBuy = (product: Product) => {
    const singleBuyItem: CartItem = {
      product,
      quantity: 1,
      selected: true,
      spec: product.spec || "默认规格"
    };
    setCheckoutItems([singleBuyItem]);
    setCurrentScreen("confirm_order");
  };

  // Cart quantity controls
  const handleUpdateQuantity = (productId: string, delta: number) => {
    const updated = cartItems.map(item => {
      if (item.product.id === productId) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }).filter(item => item.quantity > 0);
    saveCart(updated);
  };

  // Toggle selection checkbox inside cart
  const handleToggleSelect = (productId: string) => {
    const updated = cartItems.map(item => 
      item.product.id === productId 
        ? { ...item, selected: !item.selected }
        : item
    );
    saveCart(updated);
  };

  // Remove trash button trigger inside cart
  const handleRemoveItem = (productId: string) => {
    const updated = cartItems.filter(item => item.product.id !== productId);
    saveCart(updated);
  };

  // Trigger checkout with selected cart items
  const handleCheckoutCart = () => {
    const selected = cartItems.filter(item => item.selected);
    if (selected.length === 0) return;
    setCheckoutItems(selected);
    setCurrentScreen("confirm_order");
  };

  // Address saves from address sub-screen
  const handleSaveAddress = (newAddress: VirtualAddress) => {
    // Turn other addresses isDefault to false
    const resetAddrs = addresses.map(a => ({ ...a, isDefault: false }));
    const updated = [newAddress, ...resetAddrs];
    saveAddresses(updated);
    
    // Return back to appropriate caller screen
    if (addressBackScreen === "confirm_order") {
      setCurrentScreen("confirm_order");
    } else {
      setCurrentScreen("marketplace");
      setActiveTab(4); // Switch back to profile view
    }
  };

  // Submit Order successfully from Order confirmation screen
  const handleSubmitOrder = (note?: string) => {
    // Calculate total saved matching checkout list
    const originalTotal = checkoutItems.reduce((acc, item) => {
      return acc + (item.product.originalPrice * item.quantity);
    }, 0);

    const activeAddr = addresses.find(a => a.isDefault) || addresses[0];

    // Create a new Order item
    const newOrder: Order = {
      id: "ord-" + Date.now(),
      trackingNumber: "TFF" + new Date().toISOString().slice(0,10).replace(/-/g,"") + String(orders.length + 1).padStart(4, "0"),
      items: checkoutItems,
      address: activeAddr,
      totalSaved: originalTotal,
      createdAt: new Date().toLocaleString(),
      note,
      status: "intercepted"
    };

    const updatedOrders = [...orders, newOrder];
    setOrders(updatedOrders);
    localStorage.setItem("taofeifei_orders", JSON.stringify(updatedOrders));

    // Cleanup checkout items from the Cart list
    const checkoutIds = checkoutItems.map(it => it.product.id);
    const remainingCart = cartItems.filter(item => !checkoutIds.includes(item.product.id));
    saveCart(remainingCart);

    // Navigate to Logistics tracking detail view immediately!
    setCurrentScreen("marketplace");
    setActiveTab(3); // Switch to Order timeline tracking tab!
  };

  // Active items sum in cart badge
  const totalCartCount = cartItems.reduce((acc, it) => acc + it.quantity, 0);

  return (
    <div className="w-full min-h-screen bg-[#FFFDF9] text-[#261816] max-w-md mx-auto shadow-2xl flex flex-col relative overflow-x-hidden select-none border-x border-[#e2beb9]/20 selection:bg-red-100">
      <AnimatePresence mode="wait">
        
        {/* Splash Landing Page */}
        {currentScreen === "splash" && (
          <motion.div
            key="splash"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 z-50 overflow-y-auto scrollbar-none"
          >
            <SplashView onEnter={() => setCurrentScreen("marketplace")} />
          </motion.div>
        )}

        {/* Product Details Screen */}
        {currentScreen === "detail" && selectedProduct && (
          <motion.div
            key="detail"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 z-40 overflow-y-auto scrollbar-none bg-[#FFFDF9]"
          >
            <ProductDetailView 
              product={selectedProduct}
              onBack={() => {
                setCurrentScreen("marketplace");
                setSelectedProduct(null);
              }}
              onAddToCart={handleAddToCart}
              onDirectBuy={handleDirectBuy}
              onOpenChat={() => setCurrentScreen("chatbot")}
              cartCount={totalCartCount}
            />
          </motion.div>
        )}

        {/* Confirm Order checkout review Screen */}
        {currentScreen === "confirm_order" && (
          <motion.div
            key="confirm_order"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 z-45 overflow-y-auto scrollbar-none bg-[#FFFDF9]"
          >
            <ConfirmOrderView 
              checkoutItems={checkoutItems}
              addresses={addresses}
              onBack={() => {
                // If it was direct buy, go back to product detail, else to cart tab
                if (checkoutItems.length === 1 && checkoutItems[0].product.id === selectedProduct?.id) {
                  setCurrentScreen("detail");
                } else {
                  setCurrentScreen("marketplace");
                  setActiveTab(2); // Go to Cart tab
                }
              }}
              onManageAddress={() => {
                setAddressBackScreen("confirm_order");
                setCurrentScreen("address_manager");
              }}
              onSubmitOrder={handleSubmitOrder}
            />
          </motion.div>
        )}

        {/* New address configuration manager */}
        {currentScreen === "address_manager" && (
          <motion.div
            key="address"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 z-50 overflow-y-auto bg-[#FFFDF9]"
          >
            <AddressView 
              onBack={() => {
                if (addressBackScreen === "confirm_order") {
                   setCurrentScreen("confirm_order");
                } else {
                  setCurrentScreen("marketplace");
                  setActiveTab(4); // Profile tab
                }
              }}
              onSaveAddress={handleSaveAddress}
            />
          </motion.div>
        )}

        {/* Therapist intervention therapeutic chatbot Chat */}
        {currentScreen === "chatbot" && (
          <motion.div
            key="chatbot"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 z-50 flex flex-col bg-[#FFFDF9]"
          >
            <FeiChatbot 
              onBack={() => {
                if (selectedProduct) {
                  setCurrentScreen("detail");
                } else {
                  setCurrentScreen("marketplace");
                }
              }}
              activeProduct={selectedProduct}
              onAddRegretDiary={handleAddRegretDiary}
            />
          </motion.div>
        )}

        {/* Main Marketplace Layout Shell containing Nested Bottom Navigation Tabs */}
        {currentScreen === "marketplace" && (
          <motion.div
            key="marketplace"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col w-full min-h-screen bg-[#FFFDF9]"
          >
            {/* Display active tab content dynamically */}
            <div className="flex-1 w-full overflow-y-auto scrollbar-none">
              {activeTab === 0 && (
                <MarketplaceView 
                  cartCount={totalCartCount}
                  onSelectProduct={(p) => {
                    setSelectedProduct(p);
                    setCurrentScreen("detail");
                  }}
                  onAddDirectToCart={(p) => handleAddToCart(p, 1)}
                  onNavigateTab={(idx) => setActiveTab(idx)}
                />
              )}

              {activeTab === 1 && (
                /* Category List Tab */
                <div className="w-full min-h-screen bg-[#FFFDF9] pb-36">
                  <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#e2beb9]/20 h-[64px] flex justify-between items-center px-4 shadow-sm">
                    <div className="flex items-center gap-2">
                      <Grid2X2 className="w-5 h-5 text-[#b4281e]" />
                      <h1 className="font-extrabold text-base text-[#261816] tracking-wide">商品分类</h1>
                    </div>
                  </header>

                  <div className="p-4 space-y-4 max-w-md mx-auto">
                    <div className="mb-2">
                      <p className="text-xs font-mono tracking-wider text-[#5a413d]/60 leading-normal uppercase">
                        选择意念剁手类别，极速退火 / CATEGORIES:
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {CATEGORIES.filter(c => c.name !== "更多").map((cat, idx) => (
                        <div 
                          key={idx}
                          onClick={() => {
                            setHomeCategoryFilter(cat.name);
                            setActiveTab(0); // Switch to marketplace
                          }}
                          className="bg-white border border-[#e2beb9]/30 rounded-2xl p-5 flex flex-col items-center justify-center text-center cursor-pointer active:scale-95 hover:border-[#ff5e4d]/50 transition-all group shadow-sm"
                        >
                          <div className="w-12 h-12 rounded-full bg-[#fff0ee] flex items-center justify-center text-[#b4281e] mb-2 group-hover:scale-110 transition-transform">
                            <Sparkles className="w-5 h-5" />
                          </div>
                          <span className="text-xs font-black text-[#261816] tracking-wide">{cat.name}</span>
                          <span className="text-[9px] text-[#5a413d]/50 font-bold uppercase tracking-wider mt-1">
                            Anti-desire item
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 2 && (
                /* Cart Tab */
                <CartView 
                  cartItems={cartItems}
                  onUpdateQuantity={handleUpdateQuantity}
                  onToggleSelect={handleToggleSelect}
                  onRemoveItem={handleRemoveItem}
                  onCheckout={handleCheckoutCart}
                  onNavigateHome={() => setActiveTab(0)}
                />
              )}

              {activeTab === 3 && (
                /* Shipment timeline Logistics list Tab */
                <LogisticsView 
                  orders={orders}
                  onBack={() => setActiveTab(0)}
                  onNavigateHome={() => setActiveTab(0)}
                />
              )}

              {activeTab === 4 && (
                /* User profile dashboard Tab */
                <MyProfileView 
                  addresses={addresses}
                  orders={orders}
                  regretDiaries={regretDiaries}
                  onManageAddress={() => {
                    setAddressBackScreen("marketplace");
                    setCurrentScreen("address_manager");
                  }}
                  onNavigateHome={() => setActiveTab(0)}
                  onNavigateTab={(idx) => setActiveTab(idx)}
                />
              )}
            </div>

            {/* Sticky Bottom Tab bar container */}
            <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-2 bg-white/95 backdrop-blur-md z-50 h-[84px] pb-safe border-t border-[#e2beb9]/20">
              <button 
                onClick={() => { setActiveTab(0); setHomeCategoryFilter(null); }}
                className={`flex flex-col items-center justify-center transition-all w-16 h-12 ${
                  activeTab === 0 
                    ? "text-[#b4281e] font-black scale-105" 
                    : "text-[#5a413d]/60 hover:text-[#b4281e]"
                }`}
              >
                <Home className="w-5 h-5" />
                <span className="text-[10px] font-bold mt-0.5 font-sans">首页</span>
              </button>

              <button 
                onClick={() => setActiveTab(1)}
                className={`flex flex-col items-center justify-center transition-all w-16 h-12 ${
                  activeTab === 1 
                    ? "text-[#b4281e] font-black scale-105" 
                    : "text-[#5a413d]/60 hover:text-[#b4281e]"
                }`}
              >
                <Grid2X2 className="w-5 h-5" />
                <span className="text-[10px] font-bold mt-0.5 font-sans">分类</span>
              </button>

              <button 
                onClick={() => setActiveTab(2)}
                className={`flex flex-col items-center justify-center transition-all w-16 h-12 relative ${
                  activeTab === 2 
                    ? "text-[#b4281e] font-black scale-105" 
                    : "text-[#5a413d]/60 hover:text-[#b4281e]"
                }`}
              >
                <ShoppingBag className="w-5 h-5" />
                <span className="text-[10px] font-bold mt-0.5 font-sans">购物车</span>
                {totalCartCount > 0 && (
                  <span className="absolute top-1 right-2 bg-[#b4281e] text-white text-[8px] w-3.5 h-3.5 rounded-full flex items-center justify-center font-mono font-bold shadow-sm">
                    {totalCartCount}
                  </span>
                )}
              </button>

              <button 
                onClick={() => setActiveTab(3)}
                className={`flex flex-col items-center justify-center transition-all w-16 h-12 relative ${
                  activeTab === 3 
                    ? "text-[#b4281e] font-black scale-105" 
                    : "text-[#5a413d]/60 hover:text-[#b4281e]"
                }`}
              >
                <ReceiptText className="w-5 h-5" />
                <span className="text-[10px] font-bold mt-0.5 font-sans">订单</span>
                {orders.length > 0 && (
                  <span className="absolute top-1.5 right-3 bg-[#b4281e] text-white text-[8px] w-2 h-2 rounded-full flex items-center justify-center animate-ping" />
                )}
              </button>

              <button 
                onClick={() => setActiveTab(4)}
                className={`flex flex-col items-center justify-center transition-all w-16 h-12 ${
                  activeTab === 4 
                    ? "text-[#b4281e] font-black scale-105" 
                    : "text-[#5a413d]/60 hover:text-[#b4281e]"
                }`}
              >
                <User className="w-5 h-5" />
                <span className="text-[10px] font-bold mt-0.5 font-sans">我的</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
