
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Search, ShoppingBag, Heart, Menu, X, ArrowLeft,
  Plus, Minus, SlidersHorizontal, ChevronLeft,
  ChevronRight, Star, Check, Trash2, Truck,
  ShieldCheck, RefreshCw, Sparkles, SearchX, Scale
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  colors: { name: string; hex: string }[];
  sizes: string[];
  images: string[];
  tag?: string;
  rating: number;
  description: string;
  fabric: string;
};

type CartItem = {
  product: Product;
  quantity: number;
  size: string;
  color: string;
};

const products: Product[] = [
  {
    id: 1,
    name: "پیراهن ساتن آریانا",
    category: "پیراهن",
    price: 1890000,
    oldPrice: 2390000,
    colors: [
      { name: "مشکی", hex: "#171717" },
      { name: "کرم", hex: "#d8c5aa" },
      { name: "زرشکی", hex: "#702b3a" },
    ],
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=900",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=900",
      "https://images.unsplash.com/photo-1566206091558-7f218b696731?w=900",
    ],
    tag: "پرفروش",
    rating: 4.9,
    description: "پیراهنی ظریف و چشم‌نواز با پارچه ساتن لطیف و برش خاص. انتخابی جذاب برای مهمانی‌ها و موقعیت‌های خاص.",
    fabric: "ساتن درجه یک",
  },
  {
    id: 2,
    name: "مانتو لینن آوین",
    category: "مانتو",
    price: 2150000,
    colors: [
      { name: "شیری", hex: "#e9dfcf" },
      { name: "مشکی", hex: "#222222" },
    ],
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=900",
      "https://images.unsplash.com/photo-1548624149-f7d1a5e6c2c7?w=900",
    ],
    tag: "جدید",
    rating: 4.8,
    description: "مانتوی لینن با طراحی مینیمال، مناسب استایل روزمره و نیمه‌رسمی.",
    fabric: "لینن پنبه‌ای",
  },
  {
    id: 3,
    name: "شومیز کلاسیک لونا",
    category: "شومیز",
    price: 1250000,
    oldPrice: 1590000,
    colors: [
      { name: "سفید", hex: "#f5f3ef" },
      { name: "صورتی", hex: "#d9a8ac" },
    ],
    sizes: ["S", "M", "L"],
    images: [
      "https://images.unsplash.com/photo-1608234807905-4466023792f5?w=900",
      "https://images.unsplash.com/photo-1604578762246-41134e37f9cc?w=900",
    ],
    tag: "تخفیف",
    rating: 4.7,
    description: "شومیز خوش‌دوخت با یقه کلاسیک و فرم آزاد برای استایلی شیک و راحت.",
    fabric: "کرپ لطیف",
  },
  {
    id: 4,
    name: "کت زنانه الیزه",
    category: "کت",
    price: 2790000,
    colors: [
      { name: "مشکی", hex: "#171717" },
      { name: "طوسی", hex: "#969696" },
    ],
    sizes: ["S", "M", "L"],
    images: [
      "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=900",
      "https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=900",
    ],
    rating: 4.9,
    description: "کت ساختارمند با فرم مدرن و برش دقیق؛ مناسب استایل رسمی و مینیمال.",
    fabric: "مازراتی",
  },
  {
    id: 5,
    name: "دامن میدی سلین",
    category: "دامن",
    price: 1490000,
    colors: [
      { name: "مشکی", hex: "#1a1a1a" },
      { name: "کرم", hex: "#d8c4a9" },
    ],
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=900",
      "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=900",
    ],
    tag: "جدید",
    rating: 4.8,
    description: "دامن میدی با فرم زیبا و پارچه خوش‌حالت برای ساختن استایل‌های متفاوت.",
    fabric: "کرپ مازراتی",
  },
  {
    id: 6,
    name: "ست مجلسی آدریانا",
    category: "ست",
    price: 3250000,
    oldPrice: 3690000,
    colors: [
      { name: "مشکی", hex: "#171717" },
      { name: "زرشکی", hex: "#702b3a" },
    ],
    sizes: ["S", "M", "L"],
    images: [
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=900",
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900",
    ],
    tag: "ویژه",
    rating: 5,
    description: "یک ست خاص و چشم‌نواز برای کسانی که دوست دارند متفاوت دیده شوند.",
    fabric: "پارچه کرپ لوکس",
  },
  {
    id: 7,
    name: "تاپ مینیمال نوا",
    category: "تاپ",
    price: 890000,
    colors: [
      { name: "سفید", hex: "#f5f3ef" },
      { name: "مشکی", hex: "#171717" },
    ],
    sizes: ["S", "M", "L"],
    images: [
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=900",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=900",
    ],
    rating: 4.6,
    description: "تاپ مینیمال با طراحی ساده و کاربردی برای ترکیب با آیتم‌های مختلف.",
    fabric: "نخ پنبه",
  },
  {
    id: 8,
    name: "پیراهن مجلسی ویکتوریا",
    category: "پیراهن",
    price: 2890000,
    colors: [
      { name: "مشکی", hex: "#171717" },
      { name: "قرمز", hex: "#9d343c" },
    ],
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=900",
    ],
    tag: "جدید",
    rating: 4.9,
    description: "پیراهن مجلسی با سیلوئت جذاب و طراحی ظریف برای لحظه‌های فراموش‌نشدنی.",
    fabric: "ساتن ابریشمی",
  },
];

const categories = [
  { name: "همه محصولات", value: "همه", image: "" },
  {
    name: "پیراهن",
    value: "پیراهن",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=500",
  },
  {
    name: "مانتو",
    value: "مانتو",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500",
  },
  {
    name: "شومیز",
    value: "شومیز",
    image: "https://images.unsplash.com/photo-1608234807905-4466023792f5?w=500",
  },
  {
    name: "کت",
    value: "کت",
    image: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=500",
  },
  {
    name: "دامن",
    value: "دامن",
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=500",
  },
];

const formatPrice = (price: number) =>
  new Intl.NumberFormat("fa-IR").format(price) + " تومان";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [activeCategory, setActiveCategory] = useState("همه");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  const [mobileMenu, setMobileMenu] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [favoriteOpen, setFavoriteOpen] = useState(false);
  const [compareIds, setCompareIds] = useState<number[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);

  const [toast, setToast] = useState("");
  const [newsletter, setNewsletter] = useState("");
  const [newsletterDone, setNewsletterDone] = useState(false);

  // Filter state
  const [showFilters, setShowFilters] = useState(false);
  const [maxPrice, setMaxPrice] = useState(5000000);
  const [onlyDiscount, setOnlyDiscount] = useState(false);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("hamix-cart");
      const savedFavorites = localStorage.getItem("hamix-favorites");

      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedFavorites) setFavorites(JSON.parse(savedFavorites));
    } catch {
      console.error("Storage error");
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("hamix-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("hamix-favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  const allColors = useMemo(
    () =>
      Array.from(
        new Map(
          products
            .flatMap((product) => product.colors)
            .map((color) => [color.name, color])
        ).values()
      ),
    []
  );

  const allSizes = useMemo(
    () => Array.from(new Set(products.flatMap((product) => product.sizes))),
    []
  );

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (activeCategory !== "همه") {
      result = result.filter((p) => p.category === activeCategory);
    }

    if (search.trim()) {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    result = result.filter((p) => p.price <= maxPrice);

    if (onlyDiscount) {
      result = result.filter((p) => Boolean(p.oldPrice));
    }

    if (selectedColors.length) {
      result = result.filter((p) =>
        p.colors.some((color) => selectedColors.includes(color.name))
      );
    }

    if (selectedSizes.length) {
      result = result.filter((p) =>
        p.sizes.some((size) => selectedSizes.includes(size))
      );
    }

    if (sort === "cheap") result.sort((a, b) => a.price - b.price);
    if (sort === "expensive") result.sort((a, b) => b.price - a.price);
    if (sort === "popular") result.sort((a, b) => b.rating - a.rating);
    if (sort === "new") {
      result.sort((a, b) => Number(Boolean(b.tag)) - Number(Boolean(a.tag)));
    }

    return result;
  }, [
    activeCategory,
    search,
    sort,
    maxPrice,
    onlyDiscount,
    selectedColors,
    selectedSizes,
  ]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const favoriteProducts = products.filter((p) => favorites.includes(p.id));
  const compareProducts = products.filter((p) => compareIds.includes(p.id));

  const toggleCompare = (id: number) => {
    if (compareIds.includes(id)) {
      setCompareIds((prev) => prev.filter((item) => item !== id));
      setToast("محصول از لیست مقایسه حذف شد");
      return;
    }

    if (compareIds.length >= 3) {
      setToast("حداکثر ۳ محصول را می‌توانی مقایسه کنی");
      return;
    }

    setCompareIds((prev) => [...prev, id]);
    setToast("محصول به لیست مقایسه اضافه شد");
  };

  const activeFilterCount =
    Number(activeCategory !== "همه") +
    Number(maxPrice < 5000000) +
    Number(onlyDiscount) +
    selectedColors.length +
    selectedSizes.length;

  const resetFilters = () => {
    setActiveCategory("همه");
    setMaxPrice(5000000);
    setOnlyDiscount(false);
    setSelectedColors([]);
    setSelectedSizes([]);
    setSort("default");
  };

  const addToCart = (
    product: Product,
    size = "M",
    color = product.colors[0].name,
    amount = 1
  ) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) =>
          item.product.id === product.id &&
          item.size === size &&
          item.color === color
      );

      if (existing) {
        return prev.map((item) =>
          item === existing
            ? { ...item, quantity: item.quantity + amount }
            : item
        );
      }

      return [...prev, { product, size, color, quantity: amount }];
    });

    // فقط پیام نمایش داده می‌شود؛ سبد خرید خودکار باز نمی‌شود.
    setToast("محصول به سبد خرید اضافه شد");
    setSelectedProduct(null);
  };

  const removeFromCart = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const changeQuantity = (index: number, delta: number) => {
    setCart((prev) =>
      prev.map((item, i) =>
        i === index
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => {
      const exists = prev.includes(id);
      setToast(
        exists
          ? "از علاقه‌مندی‌ها حذف شد"
          : "به علاقه‌مندی‌ها اضافه شد"
      );
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  const openProduct = (product: Product) => {
    setSelectedProduct(product);
    setSelectedImage(0);
    setSelectedSize(product.sizes[1] || product.sizes[0]);
    setSelectedColor(product.colors[0].name);
    setQuantity(1);
  };

  return (
    <main
      className="min-h-screen overflow-x-clip bg-[#faf9f7] text-[#24211f]"
      dir="rtl"
    >
      <style jsx global>{`
        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
          scroll-padding-top: 112px;
        }

        :focus-visible {
          outline: 2px solid #a77d73;
          outline-offset: 3px;
        }

        @media (max-width: 768px) {
          html { scroll-padding-top: 88px; }
        }

        body {
          margin: 0;
          font-family: "Vazirmatn", sans-serif;
          background: #faf9f7;
        }

        button,
        input,
        select {
          font: inherit;
        }

        button {
          cursor: pointer;
        }

        ::selection {
          background: #d8b8b0;
          color: #241c1a;
        }

        .hamix-container {
          width: min(1320px, calc(100% - 64px));
          margin-inline: auto;
        }

        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }

        .hide-scrollbar {
          scrollbar-width: none;
        }

        .modal-scroll::-webkit-scrollbar {
          width: 4px;
        }

        .modal-scroll::-webkit-scrollbar-thumb {
          background: #c5aaa0;
          border-radius: 20px;
        }

        .luxury-button {
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .luxury-button::before {
          content: "";
          position: absolute;
          inset: 0;
          background: rgba(255, 255, 255, 0.12);
          transform: translateX(-110%);
          transition: transform 0.4s ease;
        }

        .luxury-button:hover::before {
          transform: translateX(0);
        }

        .soft-control {
          border-radius: 14px;
          transition: border-color 0.25s ease, background 0.25s ease,
            transform 0.25s ease;
        }

        .soft-control:active {
          transform: scale(0.98);
        }

        .product-card {
          border-radius: 24px;
          transition: transform 0.45s cubic-bezier(0.2, 0.7, 0.2, 1),
            box-shadow 0.45s ease;
        }

        .product-card:hover {
          transform: translateY(-6px);
        }

        .product-media {
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 8px 24px rgba(42, 34, 29, 0.045);
        }

        .product-image {
          transition: transform 0.7s cubic-bezier(0.2, 0.7, 0.2, 1);
        }

        .product-card:hover .product-image {
          transform: scale(1.065);
        }

        .compare-tray {
          box-shadow: 0 18px 60px rgba(35, 27, 23, .2);
          backdrop-filter: blur(22px);
        }

        .category-media {
          border-radius: 22px;
          overflow: hidden;
        }

        .editorial-panel {
          border-radius: 30px;
          overflow: hidden;
        }

        .filter-sheet {
          box-shadow: 0 -24px 80px rgba(35, 27, 23, 0.18);
          border: 1px solid rgba(255, 255, 255, 0.75);
        }

        @media (max-width: 768px) {
          .hamix-container {
            width: calc(100% - 32px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            scroll-behavior: auto !important;
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* Announcement */}
      <div className="bg-[#282321] py-2.5 text-center text-[10px] tracking-[1px] text-white md:text-[11px]">
        ارسال رایگان برای سفارش‌های بالای ۳ میلیون تومان
        <span className="mx-2 text-[#c9a89e]">✦</span>
        تجربه‌ای متفاوت از انتخاب استایل
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-[60] border-b border-[#ece8e3]/80 bg-[#faf9f7]/95 shadow-[0_8px_28px_rgba(42,34,29,.055)] backdrop-blur-2xl">
        <div className="hamix-container">
          <div className="relative flex h-[72px] items-center justify-between gap-5 md:h-[78px]">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setMobileMenu(true)}
                className="rounded-full p-2 transition hover:bg-[#f0ebe6] lg:hidden"
                aria-label="منو"
              >
                <Menu size={22} strokeWidth={1.5} />
              </button>

              <nav className="hidden items-center gap-8 text-[12px] text-[#625b56] lg:flex">
                <a href="#home" className="transition hover:text-[#a47770]">
                  خانه
                </a>
                <a
                  href="#categories"
                  className="transition hover:text-[#a47770]"
                >
                  دسته‌بندی‌ها
                </a>
                <a
                  href="#products"
                  className="transition hover:text-[#a47770]"
                >
                  فروشگاه
                </a>
                <a href="#story" className="transition hover:text-[#a47770]">
                  درباره HAMIX
                </a>
              </nav>
            </div>

            <a
              href="#home"
              className="absolute left-1/2 -translate-x-1/2 text-center"
            >
              <div className="text-[29px] font-black leading-none tracking-[5px] md:text-[34px]">
                HAMIX<span className="text-[#bd9184]">.</span>
              </div>
              <div className="mt-1.5 text-[8px] tracking-[4px] text-[#8d817a]">
                OWN YOUR ELEGANCE
              </div>
            </a>

            <div className="flex items-center gap-1 md:gap-3">
              <button
                onClick={() =>
                  document.getElementById("search-box")?.focus()
                }
                className="hidden rounded-full p-2.5 transition hover:bg-[#f0ebe6] md:flex"
                aria-label="جستجو"
              >
                <Search size={19} strokeWidth={1.5} />
              </button>

              <button
                onClick={() => setFavoriteOpen(true)}
                className="relative rounded-full p-2.5 transition hover:bg-[#f0ebe6]"
                aria-label="علاقه‌مندی‌ها"
              >
                <Heart size={19} strokeWidth={1.5} />
                {favorites.length > 0 && (
                  <span className="absolute right-0 top-0 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#b78b81] px-1 text-[9px] text-white">
                    {favorites.length.toLocaleString("fa-IR")}
                  </span>
                )}
              </button>

              <button
                onClick={() => setCartOpen(true)}
                className="relative rounded-full p-2.5 transition hover:bg-[#f0ebe6]"
                aria-label="سبد خرید"
              >
                <ShoppingBag size={20} strokeWidth={1.5} />
                {cartCount > 0 && (
                  <span className="absolute right-0 top-0 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#b78b81] px-1 text-[9px] text-white">
                    {cartCount.toLocaleString("fa-IR")}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenu && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenu(false)}
              className="fixed inset-0 z-50 bg-black/40"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28 }}
              className="fixed bottom-0 right-0 top-0 z-[51] w-[290px] max-w-[85%] bg-[#faf9f7] p-7 shadow-2xl"
            >
              <div className="mb-12 flex items-center justify-between">
                <span className="text-2xl font-black tracking-[4px]">
                  HAMIX.
                </span>
                <button
                  onClick={() => setMobileMenu(false)}
                  className="rounded-full bg-white p-2"
                >
                  <X />
                </button>
              </div>

              <nav className="flex flex-col gap-7 text-sm">
                {[
                  ["خانه", "#home"],
                  ["دسته‌بندی‌ها", "#categories"],
                  ["فروشگاه", "#products"],
                  ["درباره ما", "#story"],
                ].map(([label, link]) => (
                  <a
                    key={link}
                    href={link}
                    onClick={() => setMobileMenu(false)}
                    className="border-b border-[#e8e0d9] pb-4"
                  >
                    {label}
                  </a>
                ))}
              </nav>

              <div className="absolute bottom-8 right-7 text-xs text-[#a49a91]">
                OWN YOUR ELEGANCE
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Hero — editorial campaign */}
      <section id="home" className="hamix-container pt-4 md:pt-7">
        <div className="group relative isolate min-h-[570px] overflow-hidden rounded-[28px] bg-[#b6a398] shadow-[0_28px_90px_rgba(48,37,30,.16)] md:min-h-[690px] md:rounded-[40px]">
          <img
            src="https://yourimageshare.com/ib/2T7wFcDAWA.jpg"
            alt="کالکشن جدید HAMIX"
            fetchPriority="high"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_38%] transition-transform duration-[1400ms] group-hover:scale-[1.035]"
          />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(270deg,rgba(20,16,15,.78)_0%,rgba(20,16,15,.48)_38%,rgba(20,16,15,.08)_78%,rgba(20,16,15,.12)_100%)]" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/35 via-transparent to-black/10" />

          <div className="relative flex min-h-[570px] flex-col justify-center px-7 py-16 text-white md:min-h-[690px] md:px-16 lg:px-20">
            <div className="max-w-[590px]">
              <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#e7b9a9] shadow-[0_0_12px_#e7b9a9]" />
                <span className="text-[9px] tracking-[3px] text-white/90 md:text-[10px]">HAMIX · THE NEW COLLECTION</span>
              </div>

              <p className="mb-3 text-[13px] font-light tracking-wide text-[#f0d9cf] md:text-[16px]">استایل، امضای توست.</p>
              <h1 className="text-[43px] font-light leading-[1.35] tracking-tight md:text-[76px] lg:text-[88px]">
                متفاوت باش،
                <br />
                <span className="font-black">بی‌تکرار بمان.</span>
              </h1>
              <p className="mt-6 max-w-[390px] text-[11px] leading-[2.3] text-white/80 md:text-[14px]">
                انتخاب‌هایی با جزئیات حساب‌شده برای ساختن استایلی که به‌جای دنبال کردن ترندها، شخصیت تو را روایت می‌کند.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a href="#products" className="luxury-button inline-flex items-center gap-5 rounded-full bg-white px-7 py-4 text-[11px] font-bold text-[#29221e] shadow-xl transition hover:-translate-y-1 md:px-9 md:py-[18px] md:text-xs">
                  کشف کالکشن <ArrowLeft size={16} />
                </a>
                <a href="#categories" className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/5 px-6 py-4 text-[10px] text-white backdrop-blur-sm transition hover:bg-white/15 md:py-[18px] md:text-[11px]">
                  دسته‌بندی‌ها <ChevronLeft size={15} />
                </a>
              </div>
            </div>

            <div className="mt-14 flex items-end justify-between border-t border-white/25 pt-5 md:absolute md:bottom-9 md:left-12 md:right-12 md:mt-0 md:pt-5">
              <div>
                <span className="block text-[8px] tracking-[3px] text-white/60">DESIGNED TO BE YOURS</span>
                <span className="mt-2 block text-[10px] text-white/90 md:text-[11px]">جزئیاتی که تفاوت می‌سازند</span>
              </div>
              <div className="text-left">
                <span className="block text-[8px] tracking-[3px] text-white/60">COLLECTION</span>
                <span className="mt-1 block text-[19px] font-light tracking-[5px] md:text-[23px]">۲۰۲۶</span>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute left-7 top-8 hidden text-[8px] tracking-[5px] text-white/65 [writing-mode:vertical-rl] md:block">OWN YOUR ELEGANCE · HAMIX</div>
        </div>
      </section>

      {/* Trust */}
      <section className="hamix-container border-b border-[#eae5df] py-8 md:py-10">
        <div className="grid grid-cols-3 gap-3 md:gap-8">
          {[
            { icon: Truck, title: "ارسال سریع", desc: "به سراسر کشور" },
            { icon: ShieldCheck, title: "خرید مطمئن", desc: "تضمین کیفیت کالا" },
            { icon: RefreshCw, title: "تعویض آسان", desc: "طبق شرایط فروشگاه" },
          ].map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center gap-2 text-center md:flex-row md:gap-4 md:text-right"
            >
              <item.icon
                size={23}
                strokeWidth={1.3}
                className="text-[#a98177]"
              />
              <div>
                <div className="text-[10px] font-bold md:text-[12px]">
                  {item.title}
                </div>
                <div className="mt-1 text-[9px] text-[#9b9189] md:text-[10px]">
                  {item.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="hamix-container py-16 md:py-24">
        <div className="mb-8 flex items-end justify-between md:mb-12">
          <div>
            <span className="text-[9px] tracking-[3px] text-[#ae867c]">
              EXPLORE YOUR STYLE
            </span>
            <h2 className="mt-3 text-[23px] font-bold md:text-[32px]">
              دنیای استایل تو
            </h2>
          </div>
          <a
            href="#products"
            className="flex items-center gap-2 text-[10px] text-[#82746c] md:text-xs"
          >
            همه محصولات <ArrowLeft size={15} />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-5">
          {categories
            .filter((c) => c.value !== "همه")
            .map((category, i) => (
              <motion.button
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                key={category.value}
                onClick={() => {
                  setActiveCategory(category.value);
                  document
                    .getElementById("products")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group text-right"
              >
                <div className="category-media relative aspect-[4/5] bg-[#eee9e3]">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/10" />
                  <div className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2.5 text-[11px] shadow-sm">
                    {category.name}
                    <ArrowLeft size={13} />
                  </div>
                </div>
              </motion.button>
            ))}
        </div>
      </section>

      {/* Editorial */}
      <section className="hamix-container">
        <div className="editorial-panel grid min-h-[360px] bg-[#eee8e1] md:grid-cols-2">
          <div className="order-2 flex flex-col items-start justify-center p-8 md:order-1 md:p-16">
            <span className="text-[9px] tracking-[3px] text-[#a77d73]">
              THE ART OF BEING YOU
            </span>
            <h2 className="mt-5 text-[28px] font-light leading-[1.7] md:text-[40px]">
              هر روز،
              <br />
              <span className="font-black">نسخه خاص خودت باش.</span>
            </h2>
            <p className="mt-4 max-w-[340px] text-xs leading-8 text-[#81766e]">
              استایل تو فقط یک انتخاب نیست؛ بخشی از داستان توست. با HAMIX
              داستانت را متفاوت روایت کن.
            </p>
            <a
              href="#products"
              className="mt-7 flex items-center gap-4 border-b border-[#85746b] pb-2 text-xs"
            >
              کشف استایل جدید <ArrowLeft size={15} />
            </a>
          </div>
          <div className="order-1 h-[320px] overflow-hidden md:order-2 md:h-auto">
            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1000&q=85"
              alt="استایل اختصاصی HAMIX"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="hamix-container py-20 md:py-28">
        <div className="mb-9 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-[9px] tracking-[3px] text-[#ae867c]">
              CURATED FOR YOU
            </span>
            <h2 className="mt-3 text-[25px] font-bold md:text-[34px]">
              انتخاب‌های خاص
            </h2>
            <p className="mt-2 text-[11px] text-[#938981]">
              قطعاتی برای ساختن استایلی که فقط متعلق به توست.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative min-w-0 flex-1 md:w-[240px] md:flex-none">
              <Search
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9c918a]"
                size={16}
              />
              <input
                id="search-box"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="دنبال چی می‌گردی؟"
                className="soft-control w-full border border-[#eae5df] bg-white py-3 pl-3 pr-10 text-[11px] outline-none transition focus:border-[#b38b80]"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute left-3 top-1/2 -translate-y-1/2"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <button
              onClick={() => setShowFilters(true)}
              className="soft-control flex items-center gap-2 border border-[#eae5df] bg-white px-4 py-3 text-[10px] transition hover:border-[#b38b80]"
            >
              <SlidersHorizontal size={15} />
              فیلتر
              {activeFilterCount > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#a77d73] text-[9px] text-white">
                  {activeFilterCount.toLocaleString("fa-IR")}
                </span>
              )}
            </button>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="soft-control border border-[#eae5df] bg-white px-3 py-3 text-[10px] outline-none"
            >
              <option value="default">مرتب‌سازی</option>
              <option value="new">جدیدترین</option>
              <option value="cheap">ارزان‌ترین</option>
              <option value="expensive">گران‌ترین</option>
              <option value="popular">محبوب‌ترین</option>
            </select>
          </div>
        </div>

        {/* Category tabs */}
        <div className="hide-scrollbar mb-4 flex items-center gap-2 overflow-x-auto border-b border-[#ece6e0] pb-5">
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => setActiveCategory(category.value)}
              className={`whitespace-nowrap rounded-full px-5 py-2.5 text-[10px] transition ${
                activeCategory === category.value
                  ? "bg-[#292321] text-white"
                  : "border border-[#eae5df] bg-white text-[#77706a] hover:border-[#b38b80]"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="mb-6 flex items-center justify-between">
          <span className="text-[10px] text-[#9a9088]">
            نمایش {filteredProducts.length.toLocaleString("fa-IR")} محصول
          </span>
          {(search || activeFilterCount > 0) && (
            <button
              onClick={() => {
                setSearch("");
                resetFilters();
              }}
              className="text-[10px] text-[#a77d73] underline"
            >
              پاک کردن فیلترها
            </button>
          )}
        </div>

        {filteredProducts.length ? (
          <div className="grid grid-cols-2 gap-x-3 gap-y-9 md:gap-x-6 md:gap-y-12 lg:grid-cols-4">
            {filteredProducts.map((product, i) => (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: (i % 4) * 0.06 }}
                className="product-card group min-w-0"
              >
                <div className="product-media relative aspect-[3/4] bg-[#eee9e3]">
                  <button
                    onClick={() => openProduct(product)}
                    className="relative block h-full w-full overflow-hidden"
                    aria-label={`مشاهده ${product.name}`}
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="product-image absolute inset-0 h-full w-full object-cover"
                      loading="lazy"
                    />
                  </button>

                  {product.tag && (
                    <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-[9px] shadow-sm">
                      {product.tag}
                    </span>
                  )}

                  <button
                    onClick={() => toggleFavorite(product.id)}
                    aria-label="افزودن به علاقه‌مندی‌ها"
                    className={`absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition ${
                      favorites.includes(product.id)
                        ? "bg-[#a77d73] text-white"
                        : "bg-white/90 text-[#333]"
                    }`}
                  >
                    <Heart
                      size={16}
                      fill={
                        favorites.includes(product.id)
                          ? "currentColor"
                          : "none"
                      }
                    />
                  </button>

                  {product.oldPrice && (
                    <span className="absolute bottom-3 right-3 rounded-full bg-[#292321]/90 px-3 py-2 text-[9px] font-bold text-white backdrop-blur-md">
                      {Math.round((1 - product.price / product.oldPrice) * 100).toLocaleString("fa-IR")}٪ تخفیف
                    </span>
                  )}

                  <button
                    onClick={() => toggleCompare(product.id)}
                    aria-label={compareIds.includes(product.id) ? "حذف از مقایسه" : "افزودن به مقایسه"}
                    title={compareIds.includes(product.id) ? "حذف از مقایسه" : "مقایسه محصول"}
                    className={`absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-full shadow-lg backdrop-blur-md transition ${
                      compareIds.includes(product.id)
                        ? "bg-[#a77d73] text-white"
                        : "bg-white/95 text-[#292321] hover:bg-[#292321] hover:text-white"
                    }`}
                  >
                    <Scale size={16} />
                  </button>
                </div>

                <div className="px-1 pt-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[9px] text-[#a18d82]">
                      {product.category}
                    </span>
                    <span className="flex items-center gap-1 text-[9px] text-[#a18d82]">
                      <Star size={11} fill="#c49b70" strokeWidth={0} />
                      {product.rating.toLocaleString("fa-IR")}
                    </span>
                  </div>

                  <button
                    onClick={() => openProduct(product)}
                    className="mt-2 block w-full truncate text-right text-[11px] font-bold transition hover:text-[#a77d73] md:text-[13px]"
                  >
                    {product.name}
                  </button>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-bold md:text-[13px]">
                      {formatPrice(product.price)}
                    </span>
                    {product.oldPrice && (
                      <span className="text-[9px] text-[#a49b95] line-through">
                        {formatPrice(product.oldPrice)}
                      </span>
                    )}
                  </div>

                  <div className="mt-3 flex gap-1.5">
                    {product.colors.map((color) => (
                      <span
                        key={color.name}
                        title={color.name}
                        className="h-3.5 w-3.5 rounded-full border border-black/10"
                        style={{ background: color.hex }}
                      />
                    ))}
                  </div>

                  {/* Mobile and desktop add-to-cart */}
                  <button
                    onClick={() =>
                      addToCart(
                        product,
                        product.sizes[1] || product.sizes[0],
                        product.colors[0].name
                      )
                    }
                    className="soft-control mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#292321] px-3 py-3.5 text-[10px] text-white transition hover:bg-[#a77d73] md:text-[11px]"
                  >
                    <ShoppingBag size={14} />
                    افزودن به سبد خرید
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            <SearchX
              size={38}
              className="mx-auto text-[#c6b5a9]"
              strokeWidth={1}
            />
            <h3 className="mt-5 text-sm font-bold">محصولی پیدا نشد!</h3>
            <p className="mt-2 text-[11px] text-[#968b83]">
              جستجو یا فیلترها را تغییر بده.
            </p>
            <button
              onClick={() => {
                setSearch("");
                resetFilters();
              }}
              className="mt-5 rounded-full bg-[#292321] px-6 py-3 text-[10px] text-white"
            >
              نمایش همه محصولات
            </button>
          </div>
        )}
      </section>

      {/* Campaign */}
      <section className="relative mx-4 h-[400px] max-w-[1440px] overflow-hidden rounded-[26px] md:mx-auto md:h-[530px] md:rounded-[38px]">
        <img
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1800&q=90"
          alt="کمپین فشن HAMIX"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 flex items-center justify-center px-5 text-center text-white">
          <div>
            <span className="text-[10px] tracking-[5px]">BE BOLD. BE YOU.</span>
            <h2 className="mt-5 text-[36px] font-black tracking-[3px] md:text-[65px]">
              HAMIX
            </h2>
            <p className="mt-3 text-xs text-white/90 md:text-sm">
              برای خاص بودن نیازی به شبیه کسی بودن نیست.
            </p>
            <a
              href="#products"
              className="mt-8 inline-flex items-center gap-4 rounded-full border border-white/70 px-7 py-3.5 text-[11px] transition hover:bg-white hover:text-black"
            >
              انتخاب استایل تو <ArrowLeft size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* Story */}
      <section id="story" className="hamix-container py-20 md:py-28">
        <div className="mx-auto max-w-[700px] text-center">
          <span className="text-[9px] tracking-[4px] text-[#ae867c]">
            A LITTLE ABOUT US
          </span>
          <h2 className="mt-5 text-[28px] font-black md:text-[40px]">
            خاص بودن، انتخاب توست.
          </h2>
          <p className="mt-7 text-[12px] leading-[2.5] text-[#847a72] md:text-[14px]">
            ما در HAMIX باور داریم هر زن داستان خودش را دارد. داستانی از
            اعتمادبه‌نفس، زیبایی و انتخاب‌های متفاوت. ما اینجاییم تا لباس‌هایی
            را کنار هم قرار دهیم که به تو کمک کنند خود واقعی‌ات را با جسارت
            بیشتری نشان بدهی.
          </p>
          <div className="mt-10 text-[26px] font-black tracking-[5px] text-[#b58c80]">
            HAMIX.
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-[#eee8e2] py-16 md:py-20">
        <div className="hamix-container max-w-[700px] text-center">
          <Sparkles size={22} className="mx-auto text-[#a77d73]" />
          <h2 className="mt-5 text-[22px] font-bold md:text-[30px]">
            در دنیای HAMIX بمان
          </h2>
          <p className="mt-3 text-[11px] leading-7 text-[#887d75]">
            از جدیدترین کالکشن‌ها و پیشنهادهای ویژه زودتر باخبر شو.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (newsletter.trim()) {
                setNewsletterDone(true);
                setNewsletter("");
              }
            }}
            className="mx-auto mt-7 flex max-w-[430px] rounded-full bg-white p-1.5"
          >
            <input
              type="email"
              required
              value={newsletter}
              onChange={(e) => setNewsletter(e.target.value)}
              placeholder="آدرس ایمیل تو..."
              className="min-w-0 flex-1 bg-transparent px-4 text-[11px] outline-none"
            />
            <button className="rounded-full bg-[#292321] px-5 py-3 text-[10px] text-white">
              عضویت
            </button>
          </form>
          {newsletterDone && (
            <p className="mt-4 text-[11px] text-green-700">
              درخواست عضویت ثبت شد.
            </p>
          )}
          <p className="mt-3 text-[9px] text-[#a49a92]">
            این بخش در حال حاضر نمایشی است.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#292321] pb-7 pt-14 text-white">
        <div className="hamix-container">
          <div className="grid grid-cols-2 gap-9 border-b border-white/10 pb-12 md:grid-cols-4 md:gap-10">
            <div className="col-span-2 md:col-span-1">
              <div className="text-[31px] font-black tracking-[5px]">
                HAMIX.
              </div>
              <p className="mt-5 max-w-[230px] text-[10px] leading-8 text-white/50">
                دنیایی برای زنانی که متفاوت فکر می‌کنند و جسورانه انتخاب
                می‌کنند.
              </p>
            </div>

            <div>
              <h3 className="mb-5 text-[12px] font-bold">دسترسی سریع</h3>
              <div className="flex flex-col gap-4 text-[10px] text-white/55">
                <a href="#home" className="hover:text-white">خانه</a>
                <a href="#categories" className="hover:text-white">دسته‌بندی‌ها</a>
                <a href="#products" className="hover:text-white">فروشگاه</a>
                <a href="#story" className="hover:text-white">درباره ما</a>
              </div>
            </div>

            <div>
              <h3 className="mb-5 text-[12px] font-bold">راهنمای خرید</h3>
              <div className="flex flex-col gap-4 text-[10px] text-white/55">
                <a href="#products" className="hover:text-white">راهنمای سایزبندی</a>
                <a href="#products" className="hover:text-white">روش ثبت سفارش</a>
                <a href="#story" className="hover:text-white">قوانین و مقررات</a>
                <a href="#story" className="hover:text-white">شرایط بازگشت</a>
              </div>
            </div>

            <div>
              <h3 className="mb-5 text-[12px] font-bold">ارتباط با ما</h3>
              <div className="flex flex-col gap-4 text-[10px] text-white/55">
                <span>پشتیبانی مشتریان</span>
                <span>هر روز، ۹ تا ۱۸</span>
                <span>hello@hamix.ir</span>
                <span>اینستاگرام HAMIX</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 pt-7 text-[9px] text-white/40 md:flex-row">
            <span>© ۲۰۲۶ HAMIX. تمامی حقوق محفوظ است.</span>
            <span className="tracking-[3px]">OWN YOUR ELEGANCE.</span>
          </div>
        </div>
      </footer>

      {/* Filter Bottom Sheet */}
      <AnimatePresence>
        {showFilters && (
          <div className="fixed inset-0 z-[90] flex items-end justify-center">
            <motion.button
              aria-label="بستن فیلترها"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowFilters(false)}
              className="absolute inset-0 bg-[#211b18]/45 backdrop-blur-[3px]"
            />

            <motion.div
              initial={{ y: "100%", opacity: 0.8 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0.8 }}
              transition={{ type: "spring", damping: 30, stiffness: 280 }}
              className="filter-sheet relative z-10 max-h-[88dvh] w-full max-w-[760px] overflow-y-auto rounded-t-[30px] bg-[#faf9f7] px-5 pb-6 pt-4 md:rounded-t-[34px] md:px-9 md:pb-8"
            >
              <div className="mx-auto mb-5 h-1 w-11 rounded-full bg-[#d8cbc2] md:hidden" />

              <div className="flex items-center justify-between border-b border-[#e9e2dc] pb-5">
                <div>
                  <span className="text-[9px] tracking-[3px] text-[#ae867c]">
                    REFINE YOUR STYLE
                  </span>
                  <h3 className="mt-1.5 text-[19px] font-bold md:text-[22px]">
                    فیلترهای هوشمند
                  </h3>
                  <p className="mt-1 text-[10px] text-[#9a9088]">
                    انتخابت رو دقیق‌تر کن و استایل دلخواهت رو پیدا کن.
                  </p>
                </div>
                <button
                  onClick={() => setShowFilters(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#eee7e1] bg-white transition hover:bg-[#f0e9e3]"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="grid gap-x-10 gap-y-7 py-6 md:grid-cols-2">
                {/* Category */}
                <div className="md:col-span-2">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[11px] font-bold">دسته‌بندی</span>
                    <span className="text-[9px] text-[#a3978e]">CATEGORY</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                      <button
                        key={category.value}
                        onClick={() => setActiveCategory(category.value)}
                        className={`soft-control border px-4 py-2.5 text-[10px] ${
                          activeCategory === category.value
                            ? "border-[#292321] bg-[#292321] text-white"
                            : "border-[#e9e2dc] bg-white text-[#70665f] hover:border-[#b38b80]"
                        }`}
                      >
                        {category.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price */}
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-[11px] font-bold">محدوده قیمت</span>
                    <span className="text-[9px] text-[#a3978e]">PRICE RANGE</span>
                  </div>
                  <div className="mb-4 flex items-center justify-between rounded-2xl border border-[#eee7e1] bg-white px-4 py-3">
                    <span className="text-[10px] text-[#9a9088]">
                      حداکثر قیمت
                    </span>
                    <strong className="text-[11px]">
                      {formatPrice(maxPrice)}
                    </strong>
                  </div>
                  <input
                    type="range"
                    min="500000"
                    max="5000000"
                    step="100000"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-[#a77d73]"
                  />
                  <div className="mt-2 flex justify-between text-[9px] text-[#a79c93]">
                    <span>۵۰۰ هزار</span>
                    <span>۵ میلیون تومان</span>
                  </div>
                </div>

                {/* Colors */}
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-[11px] font-bold">رنگ‌بندی</span>
                    <span className="text-[9px] text-[#a3978e]">COLORS</span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {allColors.map((color) => {
                      const active = selectedColors.includes(color.name);
                      return (
                        <button
                          key={color.name}
                          onClick={() =>
                            setSelectedColors((prev) =>
                              active
                                ? prev.filter((item) => item !== color.name)
                                : [...prev, color.name]
                            )
                          }
                          className={`flex items-center gap-2 rounded-full border px-3 py-2 text-[10px] transition ${
                            active
                              ? "border-[#a77d73] bg-[#f2e9e4]"
                              : "border-[#e9e2dc] bg-white"
                          }`}
                        >
                          <span
                            className="h-4 w-4 rounded-full border border-black/10"
                            style={{ background: color.hex }}
                          />
                          {color.name}
                          {active && (
                            <Check size={12} className="text-[#a77d73]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Sizes */}
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[11px] font-bold">سایزبندی</span>
                    <span className="text-[9px] text-[#a3978e]">SIZES</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {allSizes.map((size) => (
                      <button
                        key={size}
                        onClick={() =>
                          setSelectedSizes((prev) =>
                            prev.includes(size)
                              ? prev.filter((item) => item !== size)
                              : [...prev, size]
                          )
                        }
                        className={`soft-control h-11 w-11 border text-[10px] ${
                          selectedSizes.includes(size)
                            ? "border-[#292321] bg-[#292321] text-white"
                            : "border-[#e9e2dc] bg-white hover:border-[#a77d73]"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sort */}
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[11px] font-bold">مرتب‌سازی</span>
                    <span className="text-[9px] text-[#a3978e]">SORT BY</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      ["default", "پیشنهادی"],
                      ["new", "جدیدترین"],
                      ["cheap", "ارزان‌ترین"],
                      ["expensive", "گران‌ترین"],
                      ["popular", "محبوب‌ترین"],
                    ].map(([value, label]) => (
                      <button
                        key={value}
                        onClick={() => setSort(value)}
                        className={`soft-control border px-3 py-3 text-[10px] ${
                          sort === value
                            ? "border-[#292321] bg-[#292321] text-white"
                            : "border-[#e9e2dc] bg-white hover:border-[#a77d73]"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Discount */}
                <button
                  onClick={() => setOnlyDiscount((value) => !value)}
                  className={`rounded-2xl border p-4 text-right transition md:col-span-2 ${
                    onlyDiscount
                      ? "border-[#b58c80] bg-[#f3eae5]"
                      : "border-[#e9e2dc] bg-white"
                  }`}
                >
                  <span className="flex items-center justify-between">
                    <span>
                      <strong className="block text-[11px]">
                        فقط محصولات تخفیف‌دار
                      </strong>
                      <span className="mt-1 block text-[9px] text-[#9a9088]">
                        نمایش انتخاب‌هایی که قیمت ویژه دارند
                      </span>
                    </span>
                    <span
                      className={`h-6 w-11 rounded-full p-1 transition ${
                        onlyDiscount ? "bg-[#a77d73]" : "bg-[#ddd5ce]"
                      }`}
                    >
                      <span
                        className={`block h-4 w-4 rounded-full bg-white transition-transform ${
                          onlyDiscount ? "-translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </span>
                  </span>
                </button>
              </div>

              {/* Filter actions */}
              <div className="sticky bottom-0 flex items-center gap-3 border-t border-[#e9e2dc] bg-[#faf9f7]/95 pt-4 backdrop-blur-xl">
                <button
                  onClick={resetFilters}
                  className="rounded-2xl border border-[#e4dcd5] bg-white px-5 py-4 text-[10px] text-[#786e66] transition hover:border-[#b58c80]"
                >
                  پاک‌سازی
                </button>
                <button
                  onClick={() => setShowFilters(false)}
                  className="luxury-button flex-1 rounded-2xl bg-[#292321] py-4 text-[11px] font-bold text-white shadow-[0_10px_24px_rgba(41,35,33,.16)]"
                >
                  نمایش {filteredProducts.length.toLocaleString("fa-IR")} محصول
                  <ArrowLeft size={15} className="mr-2 inline" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Product Details Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-3 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-black/55 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              className="modal-scroll relative z-10 max-h-[92vh] w-full max-w-[1000px] overflow-y-auto rounded-[26px] bg-[#faf9f7] shadow-2xl md:rounded-[32px]"
            >
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute left-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm"
              >
                <X size={20} />
              </button>

              <div className="grid md:grid-cols-2">
                <div className="p-3 md:p-6">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-[#eee9e3]">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={selectedProduct.images[selectedImage]}
                        initial={{ opacity: 0.5 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0.5 }}
                        src={selectedProduct.images[selectedImage]}
                        alt={selectedProduct.name}
                        className="h-full w-full object-cover"
                      />
                    </AnimatePresence>

                    {selectedProduct.images.length > 1 && (
                      <>
                        <button
                          onClick={() =>
                            setSelectedImage(
                              (i) =>
                                (i - 1 + selectedProduct.images.length) %
                                selectedProduct.images.length
                            )
                          }
                          className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90"
                        >
                          <ChevronRight size={18} />
                        </button>
                        <button
                          onClick={() =>
                            setSelectedImage(
                              (i) => (i + 1) % selectedProduct.images.length
                            )
                          }
                          className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90"
                        >
                          <ChevronLeft size={18} />
                        </button>
                      </>
                    )}
                  </div>

                  <div className="hide-scrollbar mt-3 flex gap-2 overflow-x-auto">
                    {selectedProduct.images.map((image, i) => (
                      <button
                        key={image}
                        onClick={() => setSelectedImage(i)}
                        className={`h-[80px] w-[65px] flex-shrink-0 overflow-hidden rounded-xl border-2 ${
                          selectedImage === i
                            ? "border-[#a77d73]"
                            : "border-transparent"
                        }`}
                      >
                        <img
                          src={image}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col p-5 md:p-9">
                  <span className="text-[10px] text-[#a77d73]">
                    {selectedProduct.category} / HAMIX COLLECTION
                  </span>
                  <h2 className="mt-3 text-[22px] font-bold md:text-[28px]">
                    {selectedProduct.name}
                  </h2>

                  <div className="mt-4 flex items-center gap-2">
                    <Star size={14} fill="#c49b70" strokeWidth={0} />
                    <span className="text-[11px]">
                      {selectedProduct.rating.toLocaleString("fa-IR")}
                    </span>
                    <span className="text-[10px] text-[#a39a92]">
                      (امتیاز محصول)
                    </span>
                  </div>

                  <div className="mt-6 flex items-center gap-3">
                    <span className="text-[18px] font-bold">
                      {formatPrice(selectedProduct.price)}
                    </span>
                    {selectedProduct.oldPrice && (
                      <span className="text-[12px] text-[#a69c95] line-through">
                        {formatPrice(selectedProduct.oldPrice)}
                      </span>
                    )}
                  </div>

                  <div className="my-6 h-px bg-[#e9e2dc]" />

                  <p className="text-[12px] leading-8 text-[#81776f]">
                    {selectedProduct.description}
                  </p>

                  <div className="mt-7">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-[11px] font-bold">انتخاب رنگ</span>
                      <span className="text-[10px] text-[#938981]">
                        {selectedColor}
                      </span>
                    </div>

                    <div className="flex gap-3">
                      {selectedProduct.colors.map((color) => (
                        <button
                          key={color.name}
                          onClick={() => setSelectedColor(color.name)}
                          title={color.name}
                          className={`flex h-8 w-8 items-center justify-center rounded-full border ${
                            selectedColor === color.name
                              ? "border-[#a77d73] p-1"
                              : "border-transparent"
                          }`}
                        >
                          <span
                            className="h-full w-full rounded-full border border-black/10"
                            style={{ background: color.hex }}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-[11px] font-bold">انتخاب سایز</span>
                      <button className="text-[10px] text-[#a77d73] underline">
                        راهنمای سایز
                      </button>
                    </div>

                    <div className="flex gap-2">
                      {selectedProduct.sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`h-11 w-11 rounded-xl border text-[11px] transition ${
                            selectedSize === size
                              ? "border-[#292321] bg-[#292321] text-white"
                              : "border-[#e4dcd5] bg-white hover:border-[#a77d73]"
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex items-center justify-between">
                    <span className="text-[11px] font-bold">تعداد</span>
                    <div className="flex items-center rounded-xl border border-[#e4dcd5] bg-white">
                      <button
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="flex h-10 w-10 items-center justify-center"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-9 text-center text-xs">
                        {quantity.toLocaleString("fa-IR")}
                      </span>
                      <button
                        onClick={() => setQuantity((q) => q + 1)}
                        className="flex h-10 w-10 items-center justify-center"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      addToCart(
                        selectedProduct,
                        selectedSize,
                        selectedColor,
                        quantity
                      )
                    }
                    className="luxury-button mt-7 flex w-full items-center justify-center gap-3 rounded-full bg-[#292321] py-4 text-[12px] text-white"
                  >
                    <ShoppingBag size={17} />
                    افزودن به سبد خرید
                  </button>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-[#f0ece7] p-3 text-center">
                      <span className="block text-[10px] font-bold">
                        جنس پارچه
                      </span>
                      <span className="mt-2 block text-[10px] text-[#938981]">
                        {selectedProduct.fabric}
                      </span>
                    </div>
                    <div className="rounded-2xl bg-[#f0ece7] p-3 text-center">
                      <span className="block text-[10px] font-bold">
                        کد محصول
                      </span>
                      <span className="mt-2 block text-[10px] text-[#938981]">
                        HX-{selectedProduct.id.toString().padStart(4, "0")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              className="fixed inset-0 z-[80] bg-black/40"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28 }}
              className="fixed bottom-0 right-0 top-0 z-[81] flex w-full flex-col bg-[#faf9f7] shadow-2xl sm:w-[430px] sm:rounded-l-[28px]"
            >
              <div className="flex items-center justify-between border-b border-[#eae5df] p-5">
                <div>
                  <h2 className="text-base font-bold">سبد خرید تو</h2>
                  <span className="mt-1 block text-[10px] text-[#9b9189]">
                    {cartCount.toLocaleString("fa-IR")} آیتم در سبد
                  </span>
                </div>
                <button
                  onClick={() => setCartOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="modal-scroll flex-1 overflow-y-auto p-5">
                {cart.length ? (
                  <div className="flex flex-col gap-5">
                    {cart.map((item, index) => (
                      <div
                        key={`${item.product.id}-${item.size}-${item.color}`}
                        className="flex gap-4 border-b border-[#eae5df] pb-5"
                      >
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="h-[120px] w-[95px] rounded-xl bg-[#eee9e3] object-cover"
                        />
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-[12px] font-bold">
                              {item.product.name}
                            </h3>
                            <button
                              onClick={() => removeFromCart(index)}
                              className="text-[#b18b80]"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>

                          <p className="mt-2 text-[10px] text-[#948980]">
                            سایز: {item.size} | رنگ: {item.color}
                          </p>

                          <span className="mt-3 text-[11px] font-bold">
                            {formatPrice(item.product.price)}
                          </span>

                          <div className="mt-auto flex w-fit items-center rounded-xl border border-[#e4dcd5] bg-white">
                            <button
                              onClick={() => changeQuantity(index, -1)}
                              className="flex h-8 w-8 items-center justify-center"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="w-7 text-center text-[10px]">
                              {item.quantity.toLocaleString("fa-IR")}
                            </span>
                            <button
                              onClick={() => changeQuantity(index, 1)}
                              className="flex h-8 w-8 items-center justify-center"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <ShoppingBag
                      size={45}
                      strokeWidth={1}
                      className="text-[#c5b4a8]"
                    />
                    <h3 className="mt-5 text-sm font-bold">
                      سبدت هنوز خالیه!
                    </h3>
                    <p className="mt-2 text-[10px] text-[#978b82]">
                      وقتشه یه انتخاب خاص داشته باشی.
                    </p>
                    <button
                      onClick={() => setCartOpen(false)}
                      className="mt-6 rounded-full bg-[#292321] px-7 py-3 text-[10px] text-white"
                    >
                      مشاهده محصولات
                    </button>
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="border-t border-[#eae5df] p-5">
                  <div className="mb-4 flex justify-between text-[11px]">
                    <span className="text-[#8f857d]">مجموع سبد خرید</span>
                    <strong>{formatPrice(cartTotal)}</strong>
                  </div>
                  <button
                    onClick={() =>
                      setToast("تسویه حساب در نسخه نمایشی فعال نیست")
                    }
                    className="w-full rounded-full bg-[#292321] py-4 text-[11px] text-white"
                  >
                    ادامه فرایند خرید
                    <ArrowLeft size={15} className="mr-3 inline" />
                  </button>
                  <p className="mt-3 text-center text-[9px] text-[#a49a92]">
                    هزینه ارسال در مرحله بعد محاسبه می‌شود.
                  </p>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Favorites Drawer */}
      <AnimatePresence>
        {favoriteOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFavoriteOpen(false)}
              className="fixed inset-0 z-[80] bg-black/40"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              className="fixed bottom-0 right-0 top-0 z-[81] flex w-full flex-col bg-[#faf9f7] shadow-2xl sm:w-[400px] sm:rounded-l-[28px]"
            >
              <div className="flex items-center justify-between border-b border-[#eae5df] p-5">
                <h2 className="text-sm font-bold">علاقه‌مندی‌های من</h2>
                <button
                  onClick={() => setFavoriteOpen(false)}
                  className="rounded-full bg-white p-2"
                >
                  <X />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5">
                {favoriteProducts.length ? (
                  <div className="grid grid-cols-2 gap-4">
                    {favoriteProducts.map((product) => (
                      <div key={product.id}>
                        <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#eee9e3]">
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="h-full w-full object-cover"
                          />
                          <button
                            onClick={() => toggleFavorite(product.id)}
                            className="absolute left-2 top-2 rounded-full bg-white p-2"
                          >
                            <X size={14} />
                          </button>
                        </div>
                        <button
                          onClick={() => {
                            setFavoriteOpen(false);
                            openProduct(product);
                          }}
                          className="mt-3 text-right text-[11px] font-bold"
                        >
                          {product.name}
                        </button>
                        <div className="mt-2 text-[10px]">
                          {formatPrice(product.price)}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <Heart
                      size={40}
                      strokeWidth={1}
                      className="text-[#c5b4a8]"
                    />
                    <p className="mt-5 text-xs">
                      هنوز محصولی رو ذخیره نکردی.
                    </p>
                  </div>
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Product comparison tray */}
      <AnimatePresence>
        {compareIds.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 35 }}
            className="compare-tray fixed bottom-5 left-1/2 z-[85] flex w-[calc(100%-24px)] max-w-[560px] -translate-x-1/2 items-center justify-between gap-3 rounded-[22px] border border-white/70 bg-[#292321]/95 p-3 text-white"
          >
            <div className="min-w-0">
              <span className="block text-[11px] font-bold">مقایسه محصولات</span>
              <span className="mt-1 block text-[9px] text-white/60">
                {compareIds.length.toLocaleString("fa-IR")} از ۳ محصول انتخاب شده
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCompareIds([])}
                className="rounded-full px-3 py-2 text-[9px] text-white/65 transition hover:bg-white/10 hover:text-white"
              >
                پاک کردن
              </button>
              <button
                onClick={() => setCompareOpen(true)}
                disabled={compareIds.length < 2}
                className="rounded-full bg-white px-5 py-3 text-[10px] font-bold text-[#292321] transition hover:bg-[#eadbd3] disabled:cursor-not-allowed disabled:opacity-40"
              >
                مقایسه کن
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Product comparison modal */}
      <AnimatePresence>
        {compareOpen && (
          <div className="fixed inset-0 z-[95] flex items-center justify-center p-3 md:p-6">
            <motion.button
              aria-label="بستن مقایسه"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCompareOpen(false)}
              className="absolute inset-0 bg-[#211b18]/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 24, scale: .97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: .98 }}
              className="modal-scroll relative z-10 max-h-[88dvh] w-full max-w-[980px] overflow-auto rounded-[26px] bg-[#faf9f7] p-5 shadow-2xl md:rounded-[34px] md:p-8"
            >
              <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[9px] tracking-[3px] text-[#a77d73]">FIND YOUR MATCH</span>
                  <h2 className="mt-2 text-xl font-black md:text-2xl">مقایسه انتخاب‌ها</h2>
                  <p className="mt-1 text-[10px] text-[#948980]">جزئیات محصولات را کنار هم ببین و انتخاب دقیق‌تری داشته باش.</p>
                </div>
                <button onClick={() => setCompareOpen(false)} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white transition hover:bg-[#eee8e2]">
                  <X size={18} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
                {compareProducts.map((product) => (
                  <div key={product.id} className="min-w-0 overflow-hidden rounded-[20px] border border-[#ebe4dd] bg-white">
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#eee9e3]">
                      <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover" />
                      <button onClick={() => setCompareIds((prev) => prev.filter((id) => id !== product.id))} className="absolute left-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#292321]">
                        <X size={14} />
                      </button>
                    </div>
                    <div className="p-3 md:p-4">
                      <span className="text-[9px] text-[#a77d73]">{product.category}</span>
                      <h3 className="mt-1 min-h-[38px] text-[11px] font-bold leading-6 md:text-[13px]">{product.name}</h3>
                      <strong className="mt-2 block text-[11px] md:text-[13px]">{formatPrice(product.price)}</strong>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 overflow-hidden rounded-[18px] border border-[#ebe4dd] bg-white">
                {[
                  { label: "امتیاز", value: (p: Product) => `${p.rating.toLocaleString("fa-IR")} از ۵` },
                  { label: "جنس پارچه", value: (p: Product) => p.fabric },
                  { label: "سایزبندی", value: (p: Product) => p.sizes.join("، ") },
                  { label: "رنگ‌ها", value: (p: Product) => p.colors.map((c) => c.name).join("، ") },
                ].map((row) => (
                  <div key={row.label} className="grid grid-cols-[88px_repeat(3,minmax(0,1fr))] border-b border-[#f0ebe6] last:border-0">
                    <div className="bg-[#f6f2ee] px-3 py-3 text-[9px] font-bold text-[#746960] md:px-4 md:text-[10px]">{row.label}</div>
                    {Array.from({ length: 3 }).map((_, index) => (
                      <div key={index} className="min-w-0 px-2 py-3 text-center text-[9px] leading-5 text-[#5e554f] md:px-4 md:text-[10px]">
                        {compareProducts[index] ? row.value(compareProducts[index]) : "—"}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap justify-end gap-2">
                <button onClick={() => { setCompareIds([]); setCompareOpen(false); }} className="rounded-full border border-[#e5ddd5] px-5 py-3 text-[10px] text-[#776d65]">پاک کردن مقایسه</button>
                <button onClick={() => setCompareOpen(false)} className="rounded-full bg-[#292321] px-6 py-3 text-[10px] text-white">ادامه خرید</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-6 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full bg-[#292321] px-5 py-4 text-[11px] text-white shadow-2xl"
          >
            <Check size={16} className="text-[#c7a398]" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
