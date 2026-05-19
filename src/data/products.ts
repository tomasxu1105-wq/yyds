export type Category = "智慧手串";

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  originalPrice?: number;
  category: Category;
  material: string;
  beads?: number;
  gradient: string;
  image?: string;
  emoji: string;
  description: string;
  features: string[];
  inStock: boolean;
  featured?: boolean;
  smart?: boolean;
}

export const categories: { id: Category | "全部"; label: string }[] = [
  { id: "全部", label: "全部" },
  { id: "智慧手串", label: "智慧手串" },
];

export const products: Product[] = [
  {
    id: "w1",
    name: "智慧联网佛珠手串",
    subtitle: "15颗 · 红玛瑙 · 莲花佛头 · 智能诵经",
    price: 698,
    originalPrice: 898,
    category: "智慧手串",
    material: "天然红玛瑙 · 黑曜石佛头 · 智能模组",
    beads: 15,
    image: "/images/smart-wifi-beads.png",
    gradient: "linear-gradient(135deg, #c41e3a, #8b0000, #ffd700)",
    emoji: "📿",
    smart: true,
    description:
      "德聚宝科技出品的智慧手串。天然红玛瑙珠粒饱满光亮，黑曜石佛头镌刻金莲，内置智能模组可连接播放诵经祈福音频。",
    features: ["智能诵经祈福", "WiFi/蓝牙连接", "天然红玛瑙", "莲花金饰佛头", "附赠锦袋"],
    inStock: true,
    featured: true,
  },
  {
    id: "w2",
    name: "多宝玛瑙智慧手串",
    subtitle: "七彩玛瑙 · 一戴静心福慧双全",
    price: 888,
    originalPrice: 1088,
    category: "智慧手串",
    material: "天然多彩玛瑙 · 木质莲花佛头",
    beads: 18,
    image: "/images/duobao-agate.png",
    gradient: "linear-gradient(135deg, #ff6b9d, #4d9fff, #4dffb8, #ffd700)",
    emoji: "💎",
    smart: true,
    description:
      "会诵经念咒的多宝玛瑙智慧手串。红、黑、蓝、绿、灰、白等多色玛瑙珠交相辉映，木质莲花佛头古朴庄严。",
    features: ["多宝天然玛瑙", "内置诵经功能", "虹彩珠光", "莲花佛头", "礼盒可选"],
    inStock: true,
    featured: true,
  },
  {
    id: "w3",
    name: "智慧手串礼盒套装",
    subtitle: "尊享礼盒 · 送礼典藏",
    price: 1280,
    category: "智慧手串",
    material: "红玛瑙手串 · 高档礼盒包装",
    beads: 15,
    image: "/images/gift-box-set.png",
    gradient: "linear-gradient(135deg, #c41e3a, #ffd700, #8b4513)",
    emoji: "🎁",
    smart: true,
    description:
      "iHAPPY 我乐智慧手串礼盒装。红色锦盒烫金「智慧手串」字样，内衬丝绒稳固护珠，送礼、供奉、自戴皆宜。",
    features: ["高档礼盒包装", "多彩玛瑙配珠", "诵经智能款", "丝绒内衬", "适合送礼"],
    inStock: true,
    featured: true,
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function formatPrice(n: number): string {
  return `¥${n.toLocaleString("zh-CN")}`;
}
