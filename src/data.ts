import { Product, VirtualAddress } from "./types";

// Curated products that the applet features and references
const CURATED_PRODUCTS: Product[] = [
  {
    id: "storage-box",
    name: "高级感透明收纳盒 12 件套",
    price: 129.90,
    originalPrice: 599.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCismVcHTj79Modi8bMhLQ2qm4wlE7-IBTfm33nF0c04_so2vrQiYnUWMj-0YplC3JiqINbJkatqj4J-eeqc8kKv8kN5cAdXomK3k4I0k_AU1UlsZb83KpCh_rZaAtwKmZu-DEU0GJOAjBsSQVLtRJV8QxNeC8U9F_EmE9AY9iOZfgmFmnY1yhSlX6WfU25RHRjfQPGQShfo3Y-jPDxkjRBmxJICidZFAfmSaBsvOwTSPpL5TlMt0eiU3amVt-_AhH32eNanEEEuFqy",
    wasteIndex: 95,
    category: "收纳幻觉",
    salesCount: "1.2w人已买",
    description: "这不是一个普通收纳盒，这是你试图重新掌控人生的第 27 次努力。",
    badges: ["不扣钱", "不发货", "不占空间"],
    spec: "高级透明款 12 件套",
    detailImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA9i2gcnX8qnw8FeRka6cCxVkekQY9J64gS2CwPpp6GIignjOqqPhiv7stlHAl76pp1CAyCVsMvIewdMxbm2V_FmPsiPZSN1nMrU022W4Y1jID91eHTOzCZXWKaqRXg0DLMh43HtfwfVeZnPfwhuO2hszGxlBFeMLUP_Om9_ORzSGSM534--NM1a2NLBrjhT_L5ocxAJmBIG70-HU4pO0KH6LQXO_UARexAQ1ORmsqmkLjS9jNSYdw0Y62X0QwvBa7s2wx9NOKiRqqr",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD6wAzfLj7Snbu2ut7rl2ogr7R1Wul5nxe56Z4_17kRJU9Y5kRlB3RFHtPJnwJJyJ9AiJx3fpzedZqprVAlI94U5tgbe-OpL0RTdDDZhh4mNHWsPnusarySTzEWE8mNemJlr2bjXY1uC4GWIWptkzZaQl9crfNpvchXG7gZYP3XUaNUE-ugoLLyZ-HzW7DFS-oygwOs5TzXP0plACIXCrbnmMR8QJRHpV0dynLy1Wi6c_IDy7XIp2UfqLURAuQ6filqhRxAOgdNmGp3"
    ]
  },
  {
    id: "mint-kettle",
    name: "极简莫兰迪色冷翠壶",
    price: 58.00,
    originalPrice: 299.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBP_TdGpYzF-IFIz5KgPJDh9AUKVnA_RJZBwTqZts93LwzRbQrNHmq0PnEGwlWM6_mNvlnyKvv7kF5wninWUf1DGmeU3g_pwaEzQ3r_YGHOzHZvLZNUq2zjhkNZU2yQoh9MPIWezd3Att6kiaWj5_-mswrqh_hkM50xvT6J9jSzJ9l55_zThzIwHLN6hgZ08vnWCBMsjGkDyGLpbtb1rvk5peQSopTYBtVBeDL_1uu6eFImfiKF6YYBTYGB1TTnDEJSYj68S4vK_3ro",
    wasteIndex: 88,
    category: "精致生活",
    salesCount: "8200+人已买",
    description: "清晨第一杯仪式感，极简莫兰迪色系。主要用来摆拍，冷泡茶需等待 12 小时，预计等你洗壶时已过赏味期限。",
    badges: ["零碳排", "高颜值", "落灰预备"],
    spec: "莫兰迪绿冷翠壶 800ml",
    detailImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBP_TdGpYzF-IFIz5KgPJDh9AUKVnA_RJZBwTqZts93LwzRbQrNHmq0PnEGwlWM6_mNvlnyKvv7kF5wninWUf1DGmeU3g_pwaEzQ3r_YGHOzHZvLZNUq2zjhkNZU2yQoh9MPIWezd3Att6kiaWj5_-mswrqh_hkM50xvT6J9jSzJ9l55_zThzIwHLN6hgZ08vnWCBMsjGkDyGLpbtb1rvk5peQSopTYBtVBeDL_1uu6eFImfiKF6YYBTYGB1TTnDEJSYj68S4vK_3ro"
    ]
  },
  {
    id: "panda-cushion",
    name: "解压巨型大熊猫靠垫",
    price: 199.00,
    originalPrice: 699.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC2b1vbFq7wtmVwAit6SxOzdKn7_EF1mA_G7vji0UpXeGOWfCShtgWgxyqquBmxHe1iP8ulWtD_mbhkRnO1tk-je7Lm9G2Dt-FV_p2ExFrLTz343YH3-9nwA4r1hBKjdJjrw0cCIgRPjandpVlNlVcsMEhKzIH-gBM3FRLQX94cJ05jy1Fp2VFidtNBDXZGXXdoAv5BSZta8ru0FZt7k-S65mpprOLb5s0ajuM1CmetxFo3zcLBWi6pMXNC6HI4WVi_dH5bESftS_cr",
    wasteIndex: 99,
    category: "深夜冲动",
    salesCount: "4.3w人已买",
    description: "抱着它就像抱着无尽的叹息。超级蓬松，占地 1.5 平方米，专为单身空虚寂寞冷设计的感官代偿物。",
    badges: ["超大体量", "软骨头专享", "静默陪伴"],
    spec: "懒人巨型熊猫（高 1.6m）",
    detailImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC2b1vbFq7wtmVwAit6SxOzdKn7_EF1mA_G7vji0UpXeGOWfCShtgWgxyqquBmxHe1iP8ulWtD_mbhkRnO1tk-je7Lm9G2Dt-FV_p2ExFrLTz343YH3-9nwA4r1hBKjdJjrw0cCIgRPjandpVlNlVcsMEhKzIH-gBM3FRLQX94cJ05jy1Fp2VFidtNBDXZGXXdoAv5BSZta8ru0FZt7k-S65mpprOLb5s0ajuM1CmetxFo3zcLBWi6pMXNC6HI4WVi_dH5bESftS_cr"
    ]
  },
  {
    id: "coffee-machine",
    name: "全自动复古拉花咖啡机 (幻想版)",
    price: 3299.00,
    originalPrice: 8999.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAYkTFinR7NJ-FFu_i_qxTDvQoCicYn03jz48JlfsQyN6hBuSuAKI5fzOADNrzhHgSeelpa8xdRvPF8rOmBUSGPY5nNxHt9xdME2z4lyk8vQkGxaiweXoKVKbbWcwfLnBWLLii5Fp7W84X2GVWzzhi47FSCJxjDS9XqJSz48YQm5Ed8hx350qoOqnAE17rU3PEsmr5vjrB5np7Q6LiyawtsCMWUksbwEhREq3aLRk7yLVoHDEWLFFRs4shkFN9CWE4_aHNcY-BmpjDi",
    wasteIndex: 98,
    category: "精致生活",
    salesCount: "2.4w人已买",
    description: "梦想中的精致早晨：手工磨豆、萃取、完美拉花。实际上的早晨：起不来，迟到了，便利店急急买杯冰美式。",
    badges: ["复古珊瑚红", "专业拉花", "积灰神机"],
    tag: "深夜冲动",
    spec: "珊瑚红复古幻想款",
    detailImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAYkTFinR7NJ-FFu_i_qxTDvQoCicYn03jz48JlfsQyN6hBuSuAKI5fzOADNrzhHgSeelpa8xdRvPF8rOmBUSGPY5nNxHt9xdME2z4lyk8vQkGxaiweXoKVKbbWcwfLnBWLLii5Fp7W84X2GVWzzhi47FSCJxjDS9XqJSz48YQm5Ed8hx350qoOqnAE17rU3PEsmr5vjrB5np7Q6LiyawtsCMWUksbwEhREq3aLRk7yLVoHDEWLFFRs4shkFN9CWE4_aHNcY-BmpjDi"
    ]
  },
  {
    id: "yoga-mat",
    name: "自律感应智能瑜伽垫",
    price: 480.00,
    originalPrice: 1280.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC-36ZHrCKmK1U5c66Of5iwY3_929k86WXVQ3hjC5Isk-9HCK3b_5KlFDrmk3UeL7uRHfPoRta0LXJpiJkgx-ghi9f9Dk_MjSwJNsa-ZXTfNfIIXDT8IqHObA_K9aQYV4NQTg-DZFMretR4cLZFOObK0CB10uY_MdVMzS2C8DcroYGGu1lUfw6pTEFCBPzUaw3Yrywstwy6m9-_N4TogZKyHibPnwvbNzu-PqjDd5dv3cDts6OoXsoH95jJ-c3E3rpXydzL4MHs1qJj",
    wasteIndex: 90,
    category: "健身三分钟",
    salesCount: "800+人已买",
    description: "搭载高精度发光运动路线。由于健身卡只去过一次，此垫在家中绝大多数时间充当猫抓板与跨年躺平床垫垫底。",
    badges: ["黑科技感应", "智能矫正", "优质猫抓板"],
    tag: "健身幻觉 +100",
    spec: "智能荧光自律款 180x60cm",
    detailImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC-36ZHrCKmK1U5c66Of5iwY3_929k86WXVQ3hjC5Isk-9HCK3b_5KlFDrmk3UeL7uRHfPoRta0LXJpiJkgx-ghi9f9Dk_MjSwJNsa-ZXTfNfIIXDT8IqHObA_K9aQYV4NQTg-DZFMretR4cLZFOObK0CB10uY_MdVMzS2C8DcroYGGu1lUfw6pTEFCBPzUaw3Yrywstwy6m9-_N4TogZKyHibPnwvbNzu-PqjDd5dv3cDts6OoXsoH95jJ-c3E3rpXydzL4MHs1qJj"
    ]
  },
  {
    id: "mechanical-switches",
    name: "静谧之声定制机械轴体",
    price: 29.90,
    originalPrice: 99.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDaCcEEoaaTb6TLJRv06Kpe0H7EgXNn72Az0Gk-3gNgi3vMbE8eM3Zi2N5vUG5Jy9PvuxHeGOBLRf3ncsCJq2kjQXkTHLaL8tUSskycV9aN8qNcZT3kiizTaiOozUeuv48013aUHxq2sdLFaBu1MMAfK11tWk3IBgzIVi1hHwzeTFv1Rvnt0bqHEuJT4HYR3sMoXMjBUMU096IWSeZ4wwSJ9nTlhTERTMBc5CuDPQB5cfdJ0tqRRq-UA-j0CgZHg2Wv6WKNuxBChnUv",
    wasteIndex: 92,
    category: "电子幻想",
    salesCount: "5000+人已买",
    description: "追求极致的解压手感。静音轴，敲击感极爽。其实你天天用手机和Mac触控板，机械键盘买来后用得两只手数得过来。",
    badges: ["段落感极强", "超级消音", "极客之选"],
    tag: "深夜必备",
    spec: "静音轻抚轴 x90颗",
    detailImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDaCcEEoaaTb6TLJRv06Kpe0H7EgXNn72Az0Gk-3gNgi3vMbE8eM3Zi2N5vUG5Jy9PvuxHeGOBLRf3ncsCJq2kjQXkTHLaL8tUSskycV9aN8qNcZT3kiizTaiOozUeuv48013aUHxq2sdLFaBu1MMAfK11tWk3IBgzIVi1hHwzeTFv1Rvnt0bqHEuJT4HYR3sMoXMjBUMU096IWSeZ4wwSJ9nTlhTERTMBc5CuDPQB5cfdJ0tqRRq-UA-j0CgZHg2Wv6WKNuxBChnUv"
    ]
  },
  {
    id: "scented-candle",
    name: "荒野之息手工香薰蜡烛",
    price: 188.00,
    originalPrice: 488.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAYSPoUR3dh-Qkxkq5x_VoHQ7tl2HB5RcQpruRshzceOreYPk6DsXkxmKI9PKDL2htBjvIZQmX_-hF1I_y7LZlhVRZDGXL8eNWM6Z9A8ZfjbjqaXYwqgTAfv5vsCs4cs43kTdYXDSrx9yMKKhExvnUY5FTBltmDkfp1Q-VogbSyqxZWQYpcHUyjZkgmhF7aqmfS5xQjKb0mGnMhsWEtYIczaIjswRUy-8Z-NIgR95NSC1AJOgfmhvGO2o0UmZr4aw6ti7kJZ2Zc0elc",
    wasteIndex: 85,
    category: "深夜冲动",
    salesCount: "1.2w人已买",
    description: "散发着清晨苔藓与冷冷木香的伪中产解压利器。点燃它需要特意的关灯与舒缓音乐。多在吃完螺蛳粉后充当除味剂使用。",
    badges: ["天然大豆蜡", "荒野冷木调", "假装有钱"],
    tag: "假装很有钱",
    spec: "特级泥炭荒野罐装 350g",
    detailImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAYSPoUR3dh-Qkxkq5x_VoHQ7tl2HB5RcQpruRshzceOreYPk6DsXkxmKI9PKDL2htBjvIZQmX_-hF1I_y7LZlhVRZDGXL8eNWM6Z9A8ZfjbjqaXYwqgTAfv5vsCs4cs43kTdYXDSrx9yMKKhExvnUY5FTBltmDkfp1Q-VogbSyqxZWQYpcHUyjZkgmhF7aqmfS5xQjKb0mGnMhsWEtYIczaIjswRUy-8Z-NIgR95NSC1AJOgfmhvGO2o0UmZr4aw6ti7kJZ2Zc0elc"
    ]
  },
  {
    id: "gold-brick",
    name: "纯金打造的「无用板砖」",
    price: 888.00,
    originalPrice: 8888.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCg0gam8e0Thy4kkPByLyEtzZ4wKc8i1CoH-nHZklBXZCDOWhk_k58hwIVGrNkoKnSDDPwqTqTaUBNAU4n7Gnz1mPiIFCS_4DzV0a-FNNibNLqWH0kOJgIywy8zMOyJLk7Z-Cu-SGAw5fprwWfJOrHTaK_XdKk4_z5WfhG2jvNlGVIhBIZ0qiNH152mx1rCSxGTVzUR4y10klXre2IlCdn26HS9pq-24xH__1rVSW6sY6L3-wZwTHMvNERZnlQ-qqlRiHBpiZlrgcH1",
    wasteIndex: 100,
    category: "打工人幻想",
    salesCount: "99+人已买",
    description: "用纯金打造，极尽奢华的板砖。可用于：压试卷、在职场中保持理智、防身、以及发财白日梦的最佳实体承载物。",
    badges: ["2.5kg", "极度奢华", "职场理智器"],
    tag: "极度奢华版",
    spec: "纯金板砖 2.5kg",
    detailImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCg0gam8e0Thy4kkPByLyEtzZ4wKc8i1CoH-nHZklBXZCDOWhk_k58hwIVGrNkoKnSDDPwqTqTaUBNAU4n7Gnz1mPiIFCS_4DzV0a-FNNibNLqWH0kOJgIywy8zMOyJLk7Z-Cu-SGAw5fprwWfJOrHTaK_XdKk4_z5WfhG2jvNlGVIhBIZ0qiNH152mx1rCSxGTVzUR4y10klXre2IlCdn26HS9pq-24xH__1rVSW6sY6L3-wZwTHMvNERZnlQ-qqlRiHBpiZlrgcH1"
    ]
  },
  {
    id: "forest-air",
    name: "纯净山间空气 (手工装瓶)",
    price: 219.90,
    originalPrice: 599.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDHY3Cq1Ea06Rhvd9T3ZyKnJ_48fMsMLpGoAxPXIA7zIaaDJSZP4Fry_mX_eCdZ1PQhLRjpg3ZzTWsSDaak4-Bt9_pN4ZldiVLUxzIEbm_oFas55lQeizChBbgp34kSbWum-xTyCaCGzbTaIbab_lJPF_UHoHTz-IJqUANhVmrGjHRM9wNhxlGK6X8QzKuZqQWpqTDDTcMnlvvTsvY5RTx-gLIzzOg0vQW-LIzTNEQfazm2bstcG8fEdhvJ_FA5duH4EO_e02RKEAox",
    wasteIndex: 99,
    category: "打工人幻想",
    salesCount: "3500+人已买",
    description: "采自静谧无人的清晨森林，由大师纯手工装瓶。开瓶即可享受一瞬间的森林氧吧，随后该瓶沦落为一个带贴纸的普通垃圾玻璃瓶。",
    badges: ["无色无味", "100%纯净", "智商鉴定器"],
    tag: "限量版",
    spec: "深山松落香 500ml",
    detailImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDHY3Cq1Ea06Rhvd9T3ZyKnJ_48fMsMLpGoAxPXIA7zIaaDJSZP4Fry_mX_eCdZ1PQhLRjpg3ZzTWsSDaak4-Bt9_pN4ZldiVLUxzIEbm_oFas55lQeizChBbgp34kSbWum-xTyCaCGzbTaIbab_lJPF_UHoHTz-IJqUANhVmrGjHRM9wNhxlGK6X8QzKuZqQWpqTDDTcMnlvvTsvY5RTx-gLIzzOg0vQW-LIzTNEQfazm2bstcG8fEdhvJ_FA5duH4EO_e02RKEAox"
    ]
  },
  {
    id: "lazy-sofa",
    name: "云朵摸鱼专用懒人沙发",
    price: 899.00,
    originalPrice: 1999.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDA78rWvE7YjuVGDI4LFJaKoFwWO5u_BRvnNgkUo39IVNpEZA1FAiAzPGbf9cR391ugiTJlDUn8sHLASQ9W-J1y4Px5Z1uS23GYlcujRxKakvKhVlPm7Yq_R1XtGKZ38Dt4_JuqpNJChwcXrM3uSi8INQSk1drJ1Dk-SSDlanfjFAME0k7VbivRDW2Xm6zEX0KfRk1JHOQ1GNNRx_WubcPI5rbIW-hGt-RNuS8n76wRBbTJKc4PYyEDdMBUhua-aUsz95Uv134Vb-QP",
    wasteIndex: 96,
    category: "打工人幻想",
    salesCount: "1.2w人已买",
    description: "专为高效摸鱼量身定制。坐下去的一瞬间，骨骼仿佛全部融化。彻底丧失社交与劳动能力的最佳媒介。",
    badges: ["秒速陷落", "零重力感", "极度慵懒"],
    tag: "超软限定版 / 樱花粉",
    spec: "超软限定版 / 樱花粉",
    detailImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDA78rWvE7YjuVGDI4LFJaKoFwWO5u_BRvnNgkUo39IVNpEZA1FAiAzPGbf9cR391ugiTJlDUn8sHLASQ9W-J1y4Px5Z1uS23GYlcujRxKakvKhVlPm7Yq_R1XtGKZ38Dt4_JuqpNJChwcXrM3uSi8INQSk1drJ1Dk-SSDlanfjFAME0k7VbivRDW2Xm6zEX0KfRk1JHOQ1GNNRx_WubcPI5rbIW-hGt-RNuS8n76wRBbTJKc4PYyEDdMBUhua-aUsz95Uv134Vb-QP"
    ]
  },
  {
    id: "sunset-tea",
    name: "过期不候·落日余晖茶",
    price: 208.90,
    originalPrice: 499.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA8ADhxMoTnvSKNl6iKG7Zf5EddJWEUvrv9Pgbotbmp6bl3PxJLOvgNR-pp9TrkXhST1g7lDTk9UkbNrXQ6rHhmDQiBpjLWLOtsM6mSEZOilb2niHX0G73rF_cnjnW8vvfcoyFsaohzocZ9BhALrmqU5qUV3-Vt6D_ctKSVNtr5CiipZXApdXGXsCF72Hp6-eNCthGdXMNAePgGw4RYMnaMmb2afvkiMQjnCQ19WVkd1U-fliXQs449f4uLUg3H52JtnYuM_47hF8n0",
    wasteIndex: 93,
    category: "玄学改命",
    salesCount: "1.5w人已买",
    description: "融合落日渐变色彩的奇幻茶。喝下去之后并没有获得超能力，只是尿液在接下来的几小时中呈现出淡淡的维生素黄。",
    badges: ["炫彩变色", "每日限定", "朋友圈利器"],
    tag: "虚拟装",
    spec: "500ml / 虚拟装",
    detailImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA8ADhxMoTnvSKNl6iKG7Zf5EddJWEUvrv9Pgbotbmp6bl3PxJLOvgNR-pp9TrkXhST1g7lDTk9UkbNrXQ6rHhmDQiBpjLWLOtsM6mSEZOilb2niHX0G73rF_cnjnW8vvfcoyFsaohzocZ9BhALrmqU5qUV3-Vt6D_ctKSVNtr5CiipZXApdXGXsCF72Hp6-eNCthGdXMNAePgGw4RYMnaMmb2afvkiMQjnCQ19WVkd1U-fliXQs449f4uLUg3H52JtnYuM_47hF8n0"
    ]
  },
  {
    id: "flash-keyboard",
    name: "不发货赛博朋克发光机械键盘",
    price: 1.90,
    originalPrice: 499.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDwjIUnvbvheGdqbM_AfuSC2hTqmnXsBCqYMfx0yJRSod1pSQlkrs6NojrwEyof7V39Xvr4FtjzI68uvcxOARUqjU3xp-EoFj1-58PqvtnrDUUXcCCX7u_jXSxxABYLtivOZ3iAHfMOyZHZ6xi01dPbVdRZ1qpNso5unIMqPM98cs7-fBdMawIp6v-rkq3BeBIHDTJvIiCAw-zbV-cSaAeJYlGt8vdHKh5izRQtdIjRS0S7TRi2kMWgX2L5kDI8ocJUALexLl1fXWr6",
    wasteIndex: 97,
    category: "电子幻想",
    salesCount: "2.1w人已抢",
    description: "超级闪耀的跑马灯，无极炫彩，令人眼花缭乱。只要一块九，买不了上当，因为它根本不会给你发货！",
    badges: ["绝美跑马灯", "限时秒杀", "防冲动利器"],
    isFlashSale: true,
    spec: "闪耀跑马灯 / 虚拟装",
    detailImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAa351CsWLUh6Hol9FdbND6nD-uEMD-CKSA9w33TOa5bDaFp6D1klrwy2ctDGv34APOV2WdfCF__G2mb5DNSw7HdHKux_3zdlIQ53FfWc6PSHXI9HoxzjigfoVen_1-JLXEFFopKYdU7YYCt7Mn7QoyTo-ZugNXso1Oqel9bnzAEmp5fORIvIbpTmTp67k-1aiZ5rdOsH3N8zFJEX-iqpJvmY5pT1Nbt4AAe89ayw1nEsRULjOujl0KzCamv6Ga-dpmOQU5Ml0vrIW9"
    ]
  }
];

const BASE_HOUSEHOLD_ITEMS = [
  {
    name: "无痕壁挂自动出液挤牙膏架",
    category: "收纳幻觉",
    description: "号称可以让你的洗漱台100%整洁。实际上，因为牙膏口经常被风干的牙膏皮堵住，你每次用力推它，它都会‘咔哒’一声，把整支牙膏和架子一起从劣质胶贴上扯下来，直接坠落进洗手池，摔出满池的惨白色牙膏泥。",
    basePrice: 19.9,
    originalPrice: 49,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=80",
    badges: ["免打孔安装", "定量出牙膏", "半夜高空坠物"],
    specTemplate: "象牙白 升级强粘款"
  },
  {
    name: "厨房不锈钢万能旋转多功能切菜器",
    category: "精致生活",
    description: "号称“8种刀片随心切换，10秒搞定沙拉”。实际上：安装这些尖锐的钢片需要你像外科医生一样小心，且每次切菜都会残留大批死角，事后清洗粘在刀片缝隙里的胡萝卜渣，会让你对做饭产生深深的绝望。",
    basePrice: 28,
    originalPrice: 79,
    image: "https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?auto=format&fit=crop&w=500&q=80",
    badges: ["8重刀片", "极速备菜", "手指终终者"],
    specTemplate: "北欧绿 多功能8件套"
  },
  {
    name: "日系纳米硅藻泥强吸水防滑速干地垫",
    category: "精致生活",
    description: "号称三秒速干的浴室吸水地垫。实际上：使用了两周之后，吸水性能就迅速退化，表面变得灰扑扑的而且极难清洗，稍微用力一折，就会“咔嚓”一声开裂成两半。",
    basePrice: 29.9,
    originalPrice: 99,
    image: "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&w=500&q=80",
    badges: ["秒速干爽", "防滑底纹", "死皮磁铁"],
    specTemplate: "水墨灰 40x60cm 经典厚款"
  },
  {
    name: "手摇省力蒜泥碎菜旋转拉蒜神器",
    category: "精致生活",
    description: "只要拉几下，大蒜瞬间变碎沫。实际用起来拉绳阻尼极大，经常卡死在半空中，且钢刀利刃清洗时极易割伤手指。最可悲的是，拉完蒜后塑料外壳会永久沾染大蒜馊味，怎么洗也洗不掉。",
    basePrice: 15,
    originalPrice: 49,
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=500&q=80",
    badges: ["手拉即碎", "料理帮手", "蒜臭持久不散"],
    specTemplate: "清新绿 迷你三刀头"
  },
  {
    name: "日式透明抽屉式亚克力化妆品收纳盒",
    category: "收纳幻觉",
    description: "给你的瓶瓶罐罐造个透亮高档的“水晶宫殿”。买回来装满后拍照发了个朋友圈，两星期后落满了灰尘，亚克力材质产生了大批无法清除的细小划痕，透亮变成毛糙，化妆台变得更像废品收购站。",
    basePrice: 48,
    originalPrice: 159,
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=500&q=80",
    badges: ["高清亚克力", "抽屉分格", "落灰重灾区"],
    specTemplate: "特大号 4层带镜子奢华版"
  },
  {
    name: "多功能不粘锅耐高温硅胶厨具五件套",
    category: "精致生活",
    description: "保护你昂贵的不粘锅涂层，厨艺大师必备。实际上，劣质硅胶在高温炒菜时会散发出一股若有若无的塑料焦煳味，让你随时怀疑自己是不是在慢性中毒，最后你还是默默拿起了旧铁铲。",
    basePrice: 42,
    originalPrice: 139,
    image: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=500&q=80",
    badges: ["耐热230℃", "婴儿级硅胶", "慢性异味怀疑者"],
    specTemplate: "薄荷绿 5件套（含铲勺油刷）"
  },
  {
    name: "宿舍办公室可折叠懒人护腰靠垫",
    category: "打工人幻想",
    description: "拯救你因天天加班、长久摸鱼而早已报废的腰椎。实际上靠垫填充物棉花极易塌陷，垫上去的三天后就缩成了一个干瘪的薄片，对你的腰部毫无支撑力，反而让你坐姿更加扭曲。",
    basePrice: 35,
    originalPrice: 110,
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e6?auto=format&fit=crop&w=500&q=80",
    badges: ["记忆棉回弹", "久坐不累", "三天扁平塌"],
    specTemplate: "极光灰 升级记忆棉加厚款"
  },
  {
    name: "ins风云朵防烫硅胶隔热杯垫",
    category: "精致生活",
    description: "拍照极具ins高级感的餐桌隔热垫。实际上非常容易吸附油烟和灰尘，且每次吃完饭后油汤滴在凹槽里极难擦拭，半个月后就变成了一个黏糊糊、沾满细小灰尘屑的硅胶垃圾。",
    basePrice: 12,
    originalPrice: 39,
    image: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=500&q=80",
    badges: ["耐热防烫", "云朵防滑", "吸灰粘毛贴"],
    specTemplate: "云朵白 4片超值装"
  },
  {
    name: "迷你小型多功能全自动电热便当盒",
    category: "打工人幻想",
    description: "梦想中在办公室能吃上热腾腾、营养健康的自制便当，彻底摆脱油腻的外卖。实际上：加热过程极其漫长且伴随着类似锅炉房的蒸汽啸叫声，且加热后菜叶发黄软烂，味道怪异，办公室同事都以为你带了生化武器。",
    basePrice: 69,
    originalPrice: 199,
    image: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=500&q=80",
    badges: ["双层大容量", "蒸汽循环", "锅炉啸叫器"],
    specTemplate: "奶油黄 智能定时双层版"
  },
  {
    name: "免抽气立体真空超厚羽绒服收纳袋",
    category: "收纳幻觉",
    description: "号称“用身体压一下就能排气”的超级收纳黑科技。结果你用尽全身力气跪在袋子上压了半小时，确实扁了。两周后拉开橱柜门，发现袋子正在像面包一样在衣柜里缓缓膨胀，直接把你的衣柜门给顶开了。",
    basePrice: 36,
    originalPrice: 109,
    image: "https://images.unsplash.com/photo-1558060370-d644479cb6f7?auto=format&fit=crop&w=500&q=80",
    badges: ["省力气排", "防潮防霉", "柜门毁灭者"],
    specTemplate: "特大号 4个装(免抽气泵)"
  },
  {
    name: "高粘度纳米重力万能双面防滑胶贴",
    category: "收纳幻觉",
    description: "号称“粘天粘地，撕下无痕”。粘了排插 and 遥控器在墙上，结果半夜接连坠毁，惊醒你的美梦。撕下来的时候还直接扯下了合租房价值500元的乳胶漆墙皮。",
    basePrice: 15,
    originalPrice: 49,
    image: "https://images.unsplash.com/photo-1603796846097-bee99e4a60c9?auto=format&fit=crop&w=500&q=80",
    badges: ["超强粘力", "水洗重用", "墙皮终结者"],
    specTemplate: "长5米 加宽3cm 超粘旗舰版"
  },
  {
    name: "手拧省力强吸附真空吸盘挂钩",
    category: "收纳幻觉",
    description: "号称“承重20斤，永久不掉落”。结果由于浴室墙面稍微有一点微不可察的水汽，洗澡时它就会突然发出爆裂的巨响脱落，你的高档洗面奶应声摔进马桶里。",
    basePrice: 18,
    originalPrice: 55,
    image: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=500&q=80",
    badges: ["真空强力", "免钻免钉", "半夜惊吓挂钩"],
    specTemplate: "炫酷银 (4只强承重装)"
  },
  {
    name: "智能重力自控宠物自动喂食器",
    category: "精致生活",
    description: "号称可以让你的爱宠实现高科技‘科学自律喂养’。实际：由于粮道太窄容易被冻干卡住，你的猫咪饿得嗷嗷叫，或者红外感应坏了直接一次性喷出一星期量的猫粮，把猫咪直接撑成了个球。最后你还是老老实实每天用手舀粮。",
    basePrice: 159,
    originalPrice: 499,
    image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=500&q=80",
    badges: ["科学定量", "防卡粮设计", "饿猫怨念制造机"],
    specTemplate: "Wi-Fi智联摄像头款 4.5L"
  },
  {
    name: "莫兰迪哑光陶瓷轻奢漱口杯",
    category: "精致生活",
    description: "看起来极具北欧极简奢华感，摆在浴室瞬间提升生活逼格。实际上：因为底座是哑光磨砂材质，极其容易滋生黄色水垢，且陶瓷材质非常脆，你刷牙时手滑一次，这个价值58元的杯子就和地砖同归于尽了。",
    basePrice: 28,
    originalPrice: 88,
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=500&q=80",
    badges: ["哑光高质感", "防滑手柄", "脆脆水垢收集器"],
    specTemplate: "莫兰迪灰 经典大号"
  },
  {
    name: "宿舍多功能单人小型炫彩电煮锅",
    category: "打工人幻想",
    description: "寄托了你深夜给自己煮一碗精致番茄排骨面的自律幻想。实际上：由于锅底极其容易粘锅，稍微火候一过就糊成黑炭，洗锅时又因为电源插口不能碰水，需要你像抱婴儿一样小心翼翼。用过一次后就沦为泡面碗的垫底货。",
    basePrice: 49,
    originalPrice: 159,
    image: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&w=500&q=80",
    badges: ["不粘涂层", "两档控温", "防泼洗地狱"],
    specTemplate: "自律奶油粉 带蒸笼1.5L"
  },
  {
    name: "无级阻尼超级解压无限按压泡泡",
    category: "电子幻想",
    description: "声称是解压神物，无限按压，手感爆棚。刚买到手你疯狂按了半小时，手指头按得生疼，随后该塑料玩具就静静地进入你的抽屉深处，和去年的指尖陀螺一起在黑暗中度过余生。",
    basePrice: 9.9,
    originalPrice: 39,
    image: "https://images.unsplash.com/photo-1626244661279-b2554a5764b7?auto=format&fit=crop&w=500&q=80",
    badges: ["声音清脆", "无限循环", "手指肌腱炎诱导器"],
    specTemplate: "马卡龙混色 10键基础版"
  },
  {
    name: "北欧风防泼水皮革桌面折叠收纳盘",
    category: "收纳幻觉",
    description: "幻想着把钥匙、零钱、耳机收拾得井井有条。买回来后，皮革盘子装满了，但你还是习惯性地把新拿回来的快递、外卖单、没吃完的糖果堆在它旁边。皮革材质极易粘满咖啡渍，擦也擦不干净，最后变身为一个油腻的杂物托盘。",
    basePrice: 19.9,
    originalPrice: 59,
    image: "https://images.unsplash.com/photo-1531844251246-9a1bfaae0d66?auto=format&fit=crop&w=500&q=80",
    badges: ["黄铜搭扣", "双面皮革", "咖啡渍吸盘"],
    specTemplate: "复古墨绿 中号"
  },
  {
    name: "复古英伦风桌面机械静音翻页钟",
    category: "打工人幻想",
    description: "伴随着清脆的翻页声，科学而充满仪式感地帮你进行番茄工作法。实际上：每一次翻页的声音在寂静的深夜都像在催命，震得你心惊肉跳，极度焦虑。翻页轴在使用了三个月后开始卡壳，时间从此永远停留在深夜的 02:14。",
    basePrice: 88,
    originalPrice: 249,
    image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=500&q=80",
    badges: ["复古轻奢", "金属底座", "熬夜催命铃"],
    specTemplate: "尊贵黑 自动齿轮驱动款"
  }
];

// Helper to programmatically generate additional items to reach ~420 items
function generateExtraProducts(): Product[] {
  const list: Product[] = [];
  const prefixes = [
    "网红推荐", "日式简素", "极简北欧", "自律神器", "懒人救星", 
    "中产精选", "高颜值", "黑科技", "免洗免打孔", "收纳克星"
  ];
  const suffixes = [
    "【经典款】", "【豪华两装】", "【特大号】", "【莫兰迪灰】", 
    "【奶油白】", "// 宇宙限量色", "【防潮升级版】", "【自律打卡专享】"
  ];
  const funBadges = [
    "买了吃灰", "占地神器", "交智商税", "拍照好看", "朋友圈必备", 
    "三分钟热度", "落灰备用", "退货重灾区", "真香警报"
  ];

  // We loop 20 times to expand 26 items into 520 items (26 * 20 = 520 generated)
  for (let loopIdx = 0; loopIdx < 20; loopIdx++) {
    for (let itemIdx = 0; itemIdx < BASE_HOUSEHOLD_ITEMS.length; itemIdx++) {
      const base = BASE_HOUSEHOLD_ITEMS[itemIdx];
      const id = `gen-item-${loopIdx}-${itemIdx}`;
      
      // Customize name
      const prefix = prefixes[(loopIdx + itemIdx) % prefixes.length];
      const suffix = suffixes[(loopIdx * 3 + itemIdx) % suffixes.length];
      const name = `${prefix}·${base.name}${suffix}`;
      
      // Calculate dynamic prices
      const priceFactor = 0.8 + (loopIdx % 5) * 0.1; // varying prices slightly
      const price = Math.round(base.basePrice * priceFactor * 10) / 10;
      const originalPrice = Math.round(price * (2.5 + (loopIdx % 3) * 0.5));
      
      // Generate unique sales number
      const salesVal = 1.1 + (loopIdx * 1.5 + itemIdx * 0.4) % 12;
      const salesCount = `${salesVal.toFixed(1)}w人已买`;
      
      // Build specific detail images and badging
      const customBadges = [
        base.badges[0],
        base.badges[1],
        funBadges[(loopIdx * 2 + itemIdx) % funBadges.length]
      ];
      
      const wasteIndex = Math.min(100, Math.max(70, 75 + ((loopIdx * 4 + itemIdx * 3) % 25)));
      
      // Humorous variation in descriptions
      const descAdditions = [
        " 摆在家里极具生活态度，目前静静地躺在杂物堆中吸尘。",
        " 虽然知道是收纳幻觉，但买的那一瞬间，你觉得自己拥有了全世界。",
        " 使用过一次后你对生活彻底妥协，让它在角落代替你保持精致吧。",
        " 虽然没用，但它真的在镜头里非常好看，摆拍发完朋友圈即可功成身退。",
        " 买来第二天就成功加入了你的“再也不想多看一眼”黑名单列表。",
        " 非常环保，因为它除了占用你家中的一平米空间外，绝不消耗任何能源。"
      ];
      const description = `${base.description}${descAdditions[(loopIdx + itemIdx) % descAdditions.length]}`;

      list.push({
        id,
        name,
        price,
        originalPrice,
        image: base.image,
        wasteIndex,
        category: base.category,
        salesCount,
        description,
        badges: customBadges,
        spec: `${base.specTemplate} (版本 v${loopIdx + 1})`,
        detailImages: [base.image]
      });
    }
  }
  return list;
}

export const MOCK_PRODUCTS: Product[] = [
  ...CURATED_PRODUCTS,
  ...generateExtraProducts()
];

export const MOCK_ADDRESSES: VirtualAddress[] = [
  {
    id: "default-addr",
    recipient: "废废本废",
    phone: "138-****-0000",
    region: "废废省 快乐市 摸鱼区",
    detail: "躺平街道 废废城 A座 99楼 纯白幻想办公室",
    tag: "理想居所",
    isDefault: true
  }
];

export const CATEGORIES = [
  { name: "深夜冲动", icon: "Moon" },
  { name: "打工人幻想", icon: "Briefcase" },
  { name: "收纳幻觉", icon: "Archive" },
  { name: "精致生活", icon: "Sparkles" },
  { name: "电子幻想", icon: "Smartphone" },
  { name: "健身三分钟", icon: "Dumbbell" },
  { name: "玄学改命", icon: "Award" },
  { name: "更多", icon: "Grid" }
];

export const LOGISTIC_PHASES = [
  { time: "次日 09:00", text: "预计送达时间已自动延期至永远", icon: "Clock", isSystem: false },
  { time: "18:30", text: "系统提醒：你已省下 ￥1,107.90", icon: "Ban", isSystem: true, highlight: true },
  { time: "13:14", text: "包裹因“买了也没用”被系统拦截", icon: "ShieldAlert", isSystem: false },
  { time: "11:08", text: "快递员正在绕远路保护你的钱包", icon: "Compass", isSystem: false },
  { time: "10:45", text: "包裹抵达冲动消费中转站", icon: "MapPin", isSystem: false },
  { time: "10:29", text: "废废快递已揽收", icon: "PackageCheck", isSystem: false },
  { time: "10:23", text: "商家正在假装打包", icon: "Box", isSystem: false },
  { time: "10:21", text: "订单已进入废废系统", icon: "FileText", isSystem: false }
];

export const FEIFEI_QUOTES = [
  "哎呀，别戳我！再戳我也不会给你发货的！( ˘ω˘ )",
  "今天你又忍住冲动，成功省下一笔巨款，为你点赞！",
  "我的肚子这么圆，因为里面塞满了大家假买省下的钱！",
  "买快乐不花钱，才是最高级的消费主义！",
  "钱包守护者勋章在向你招手，快去把购物车假结算了吧！",
  "生活不易，假买解压，让那些买了落灰的东西留在云端吧！",
  "零碳排、不花钱、不占空间，这绝对是宇宙第一环保的消费方式！"
];
