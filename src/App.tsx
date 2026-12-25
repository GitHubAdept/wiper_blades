import { useState, useMemo, useCallback } from 'react';
import { Search, ShoppingCart, X, Plus, Minus, Trash2, Filter, ChevronDown, Truck, Shield, Zap, Star, Check, ArrowLeft, Package } from 'lucide-react';

// Types
interface Product {
  id: number;
  name: string;
  brand: string;
  type: string;
  size: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  description: string;
  features: string[];
  image: string;
  badge?: string;
  material: string;
  compatibility: string;
}

interface CartItem {
  product: Product;
  quantity: number;
}

// Product data
const products: Product[] = [
  {
    id: 1,
    name: "IRON STORM 650",
    brand: "Iron Blade",
    type: "Бескаркасные",
    size: "650 мм",
    price: 2490,
    oldPrice: 3200,
    rating: 4.9,
    reviews: 342,
    description: "Легендарные бескаркасные стеклоочистители для экстремальных условий. Стальная пружина выдерживает давление до 12 кг. Работают в лютый мороз и адскую жару.",
    features: ["Стальной каркас", "Графитовое покрытие", "Работают до -50°C", "Срок службы 18 месяцев"],
    image: "🔩",
    badge: "ХИТ ПРОДАЖ",
    material: "Сталь + Графит",
    compatibility: "Универсальные"
  },
  {
    id: 2,
    name: "THUNDER WIPER X",
    brand: "StormTech",
    type: "Зимние",
    size: "600 мм",
    price: 3190,
    rating: 4.8,
    reviews: 218,
    description: "Зимние стеклоочистители в прочном резиновом чехле. Не боятся наледи, снега и мороза. Созданы для русских зим.",
    features: ["Резиновый чехол", "Защита от наледи", "Морозостойкие до -60°C", "Усиленная пружина"],
    image: "❄️",
    badge: "ЗИМНИЙ БОЕЦ",
    material: "Резина + Сталь",
    compatibility: "Универсальные"
  },
  {
    id: 3,
    name: "PREDATOR HYBRID",
    brand: "Iron Blade",
    type: "Гибридные",
    size: "550 мм",
    price: 2890,
    oldPrice: 3500,
    rating: 4.7,
    reviews: 156,
    description: "Гибридная конструкция сочетает лучшее от каркасных и бескаркасных. Аэродинамический спойлер для скорости до 220 км/ч.",
    features: ["Аэроспойлер", "Гибридный каркас", "Тихая работа", "Универсальный крепёж"],
    image: "⚡",
    badge: "НОВИНКА",
    material: "Пластик + Сталь",
    compatibility: "Универсальные"
  },
  {
    id: 4,
    name: "STEEL FANG 700",
    brand: "BruteForce",
    type: "Каркасные",
    size: "700 мм",
    price: 1890,
    rating: 4.5,
    reviews: 489,
    description: "Классические каркасные щётки из закалённой стали. Проверены временем и тысячами километров. Надёжность как автомат Калашникова.",
    features: ["Закалённая сталь", "Классический каркас", "8 точек прижима", "Бюджетная цена"],
    image: "🔧",
    material: "Сталь",
    compatibility: "Крючок (Hook)"
  },
  {
    id: 5,
    name: "DARK HORSE 480",
    brand: "StormTech",
    type: "Бескаркасные",
    size: "480 мм",
    price: 1990,
    rating: 4.6,
    reviews: 275,
    description: "Компактные бескаркасные щётки для городских условий. Чёрное хромовое покрытие. Стиль и функциональность.",
    features: ["Хромовое покрытие", "Компактный размер", "Тихий ход", "Лёгкая установка"],
    image: "🖤",
    material: "Хром + Резина",
    compatibility: "Универсальные"
  },
  {
    id: 6,
    name: "TITAN GRIP 900",
    brand: "BruteForce",
    type: "Гибридные",
    size: "900 мм",
    price: 4290,
    oldPrice: 5100,
    rating: 4.9,
    reviews: 87,
    description: "Максимальный размер для больших внедорожников и коммерческого транспорта. Выдерживают ураганный ветер и ливень.",
    features: ["Увеличенный размер", "Усиленный прижим", "Для внедорожников", "Всепогодные"],
    image: "🏔️",
    badge: "ДЛЯ ВНЕДОРОЖНИКОВ",
    material: "Сталь + Силикон",
    compatibility: "Bayonet (Bay)"
  },
  {
    id: 7,
    name: "BLACK MAMBA 500",
    brand: "Iron Blade",
    type: "Зимние",
    size: "500 мм",
    price: 2690,
    rating: 4.7,
    reviews: 193,
    description: "Зимние щётки премиум-класса. Силиконовая лента не примерзает к стеклу. Встроенный нагревательный элемент.",
    features: ["Силиконовая лента", "Антиобледенение", "Гибкий чехол", "Премиум качество"],
    image: "🐍",
    material: "Силикон + Сталь",
    compatibility: "Универсальные"
  },
  {
    id: 8,
    name: "WARHAMMER 620",
    brand: "BruteForce",
    type: "Каркасные",
    size: "620 мм",
    price: 1490,
    oldPrice: 1990,
    rating: 4.4,
    reviews: 612,
    description: "Надёжные каркасные щётки по доступной цене. Металлический каркас с антикоррозийным покрытием. Рабочая лошадка.",
    features: ["Антикоррозия", "Металлический каркас", "Низкая цена", "Проверенное качество"],
    image: "🔨",
    badge: "ВЫГОДНО",
    material: "Сталь с покрытием",
    compatibility: "Крючок (Hook)"
  },
  {
    id: 9,
    name: "NIGHT HAWK 580",
    brand: "StormTech",
    type: "Бескаркасные",
    size: "580 мм",
    price: 3490,
    rating: 4.8,
    reviews: 134,
    description: "Бескаркасные щётки с LED-подсветкой для ночной видимости. Уникальная технология для тех, кто не боится темноты.",
    features: ["LED-подсветка", "Ночная видимость", "Премиум резина", "Уникальный дизайн"],
    image: "🦅",
    badge: "УНИКАЛЬНО",
    material: "Алюминий + LED",
    compatibility: "Push Button"
  }
];

// Filter options
const types = ["Все", "Бескаркасные", "Зимние", "Гибридные", "Каркасные"];
const brands = ["Все", "Iron Blade", "StormTech", "BruteForce"];
const sizes = ["Все", "480 мм", "500 мм", "550 мм", "580 мм", "600 мм", "620 мм", "650 мм", "700 мм", "900 мм"];
const priceRanges = [
  { label: "Все", min: 0, max: Infinity },
  { label: "До 2000₽", min: 0, max: 2000 },
  { label: "2000-3000₽", min: 2000, max: 3000 },
  { label: "3000-4000₽", min: 3000, max: 4000 },
  { label: "От 4000₽", min: 4000, max: Infinity }
];

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('Все');
  const [selectedBrand, setSelectedBrand] = useState('Все');
  const [selectedSize, setSelectedSize] = useState('Все');
  const [selectedPriceRange, setSelectedPriceRange] = useState(0);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'form' | 'success'>('cart');
  const [orderForm, setOrderForm] = useState({ name: '', phone: '', address: '', comment: '' });

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = searchQuery === '' ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.type.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = selectedType === 'Все' || p.type === selectedType;
      const matchesBrand = selectedBrand === 'Все' || p.brand === selectedBrand;
      const matchesSize = selectedSize === 'Все' || p.size === selectedSize;
      const priceRange = priceRanges[selectedPriceRange];
      const matchesPrice = p.price >= priceRange.min && p.price < priceRange.max;
      return matchesSearch && matchesType && matchesBrand && matchesSize && matchesPrice;
    });
  }, [searchQuery, selectedType, selectedBrand, selectedSize, selectedPriceRange]);

  // Cart functions
  const addToCart = useCallback((product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((productId: number) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === productId) {
        const newQty = item.quantity + delta;
        if (newQty <= 0) return item;
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  }, []);

  const cartTotal = useMemo(() =>
    cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart]
  );

  const cartCount = useMemo(() =>
    cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const handleCheckout = () => {
    setCheckoutStep('form');
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutStep('success');
    setCart([]);
  };

  const closeProductDetail = () => {
    setSelectedProduct(null);
  };

  const closeCart = () => {
    setIsCartOpen(false);
    setCheckoutStep('cart');
  };

  // Render star rating
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={14}
        className={i < Math.floor(rating) ? "fill-carbon text-carbon" : "text-border-light"}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-surface">
      {/* Header */}
      <header className="carbon-pattern border-b-2 border-carbon sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-3xl">⚙️</div>
            <div>
              <h1 className="font-heading text-xl md:text-2xl font-bold text-white tracking-wider">
                IRON BLADE
              </h1>
              <p className="text-xs text-accent-silver hidden md:block tracking-widest uppercase">
                Стеклоочистители для настоящих мужчин
              </p>
            </div>
          </div>

          {/* Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-6">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
              <input
                type="text"
                placeholder="Поиск щёток..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-carbon-darker border-2 border-carbon-light text-white placeholder-text-muted focus:border-accent-silver focus:outline-none font-body"
              />
            </div>
          </div>

          {/* Cart button */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-2 bg-carbon hover:bg-carbon-light text-white px-4 py-2 font-heading font-bold tracking-wider transition-colors border border-carbon-lighter"
          >
            <ShoppingCart size={20} />
            <span className="hidden md:inline">КОРЗИНА</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent-silver text-carbon-darker text-xs font-bold w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {/* Mobile search */}
        <div className="md:hidden px-4 pb-3">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
            <input
              type="text"
              placeholder="Поиск щёток..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-carbon-darker border-2 border-carbon-light text-white placeholder-text-muted focus:border-accent-silver focus:outline-none font-body"
            />
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="bg-surface-warm border-b-2 border-carbon">
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-12 flex flex-col md:flex-row items-center gap-6">
          <div className="flex-1">
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-text-primary mb-3 leading-tight">
              ЧИСТОТА ПОД <br />
              <span className="text-carbon">КОНТРОЛЕМ</span>
            </h2>
            <p className="text-text-secondary text-lg mb-4 max-w-lg">
              Бескомпромиссные стеклоочистители для тех, кто не привык отступать перед стихией.
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2 text-text-primary">
                <Truck size={18} className="text-carbon" />
                <span>Доставка по РФ</span>
              </div>
              <div className="flex items-center gap-2 text-text-primary">
                <Shield size={18} className="text-carbon" />
                <span>Гарантия качества</span>
              </div>
              <div className="flex items-center gap-2 text-text-primary">
                <Zap size={18} className="text-carbon" />
                <span>Быстрая установка</span>
              </div>
            </div>
          </div>
          <div className="text-8xl md:text-9xl opacity-80">
            🚗
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Filter toggle for mobile */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="md:hidden flex items-center gap-2 bg-card border-2 border-border-light text-text-primary px-4 py-2 mb-4 font-heading tracking-wider"
        >
          <Filter size={16} />
          ФИЛЬТРЫ
          <ChevronDown size={16} className={`transition-transform ${showFilters ? 'rotate-180' : ''}`} />
        </button>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Filters Sidebar */}
          <aside className={`md:w-64 md:block ${showFilters ? 'block' : 'hidden'}`}>
            <div className="bg-card border-2 border-border-light p-4 space-y-5 sticky top-24">
              <h3 className="font-heading text-lg font-bold text-text-primary flex items-center gap-2">
                <Filter size={18} className="text-carbon" />
                ФИЛЬТРЫ
              </h3>

              {/* Type filter */}
              <div>
                <label className="text-sm text-text-secondary font-bold uppercase tracking-wider mb-2 block">Тип</label>
                <div className="space-y-1">
                  {types.map(type => (
                    <button
                      key={type}
                      onClick={() => setSelectedType(type)}
                      className={`block w-full text-left px-3 py-1.5 text-sm transition-colors ${
                        selectedType === type
                          ? 'bg-carbon text-white font-bold'
                          : 'text-text-secondary hover:bg-surface-warm'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Brand filter */}
              <div>
                <label className="text-sm text-text-secondary font-bold uppercase tracking-wider mb-2 block">Бренд</label>
                <div className="space-y-1">
                  {brands.map(brand => (
                    <button
                      key={brand}
                      onClick={() => setSelectedBrand(brand)}
                      className={`block w-full text-left px-3 py-1.5 text-sm transition-colors ${
                        selectedBrand === brand
                          ? 'bg-carbon text-white font-bold'
                          : 'text-text-secondary hover:bg-surface-warm'
                      }`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size filter */}
              <div>
                <label className="text-sm text-text-secondary font-bold uppercase tracking-wider mb-2 block">Размер</label>
                <select
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="w-full bg-surface-light border-2 border-border-light text-text-primary px-3 py-2 text-sm focus:border-carbon focus:outline-none"
                >
                  {sizes.map(size => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
              </div>

              {/* Price filter */}
              <div>
                <label className="text-sm text-text-secondary font-bold uppercase tracking-wider mb-2 block">Цена</label>
                <div className="space-y-1">
                  {priceRanges.map((range, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedPriceRange(idx)}
                      className={`block w-full text-left px-3 py-1.5 text-sm transition-colors ${
                        selectedPriceRange === idx
                          ? 'bg-carbon text-white font-bold'
                          : 'text-text-secondary hover:bg-surface-warm'
                      }`}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reset */}
              <button
                onClick={() => {
                  setSelectedType('Все');
                  setSelectedBrand('Все');
                  setSelectedSize('Все');
                  setSelectedPriceRange(0);
                  setSearchQuery('');
                }}
                className="w-full bg-surface-warm hover:bg-border-light text-text-primary px-3 py-2 text-sm font-heading tracking-wider transition-colors"
              >
                СБРОСИТЬ ВСЁ
              </button>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-4">
              <p className="text-text-secondary text-sm">
                Найдено: <span className="text-text-primary font-bold">{filteredProducts.length}</span> товаров
              </p>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">🔍</div>
                <p className="text-text-primary text-lg font-heading">НИЧЕГО НЕ НАЙДЕНО</p>
                <p className="text-text-muted text-sm mt-2">Попробуйте изменить параметры поиска</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredProducts.map((product, index) => (
                  <div
                    key={product.id}
                    className="bg-card border-2 border-border-light hover:border-carbon transition-all group fade-up"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    {/* Badge */}
                    {product.badge && (
                      <div className="carbon-pattern-light text-white text-xs font-bold px-2 py-1 tracking-wider">
                        {product.badge}
                      </div>
                    )}

                    {/* Product image area */}
                    <div
                      className="h-36 flex items-center justify-center bg-gradient-to-b from-surface-light to-surface-warm cursor-pointer"
                      onClick={() => setSelectedProduct(product)}
                    >
                      <span className="text-6xl group-hover:scale-110 transition-transform">{product.image}</span>
                    </div>

                    {/* Product info */}
                    <div className="p-4">
                      <p className="text-xs text-text-muted uppercase tracking-wider">{product.brand}</p>
                      <h3
                        className="font-heading text-lg font-bold text-text-primary mt-1 cursor-pointer hover:text-carbon transition-colors"
                        onClick={() => setSelectedProduct(product)}
                      >
                        {product.name}
                      </h3>

                      <div className="flex items-center gap-1 mt-1">
                        {renderStars(product.rating)}
                        <span className="text-xs text-text-muted ml-1">({product.reviews})</span>
                      </div>

                      <div className="flex items-center gap-2 mt-2 text-xs text-text-secondary">
                        <span className="bg-surface-warm px-2 py-0.5">{product.type}</span>
                        <span className="bg-surface-warm px-2 py-0.5">{product.size}</span>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        <div>
                          <span className="text-xl font-bold text-text-primary">{product.price.toLocaleString()}₽</span>
                          {product.oldPrice && (
                            <span className="text-sm text-text-muted line-through ml-2">
                              {product.oldPrice.toLocaleString()}₽
                            </span>
                          )}
                        </div>
                        <button
                          onClick={() => addToCart(product)}
                          className="bg-carbon hover:bg-carbon-light text-white p-2 transition-colors"
                          title="В корзину"
                        >
                          <ShoppingCart size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60" onClick={closeProductDetail}>
          <div
            className="bg-card border-2 border-carbon max-w-2xl w-full max-h-[90vh] overflow-y-auto slide-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b-2 border-border-light">
              <h2 className="font-heading text-xl font-bold text-text-primary">{selectedProduct.name}</h2>
              <button onClick={closeProductDetail} className="text-text-muted hover:text-text-primary">
                <X size={24} />
              </button>
            </div>

            <div className="p-6">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="md:w-1/3 flex items-center justify-center bg-surface-warm h-48 md:h-64">
                  <span className="text-8xl">{selectedProduct.image}</span>
                </div>
                <div className="md:w-2/3">
                  <p className="text-sm text-text-muted uppercase tracking-wider">{selectedProduct.brand}</p>
                  <h3 className="font-heading text-2xl font-bold text-text-primary mt-1">{selectedProduct.name}</h3>

                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex">{renderStars(selectedProduct.rating)}</div>
                    <span className="text-sm text-text-muted">{selectedProduct.rating} ({selectedProduct.reviews} отзывов)</span>
                  </div>

                  <div className="mt-4">
                    <span className="text-3xl font-bold text-text-primary">{selectedProduct.price.toLocaleString()}₽</span>
                    {selectedProduct.oldPrice && (
                      <span className="text-lg text-text-muted line-through ml-3">
                        {selectedProduct.oldPrice.toLocaleString()}₽
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => {
                      addToCart(selectedProduct);
                      closeProductDetail();
                    }}
                    className="mt-4 w-full bg-carbon hover:bg-carbon-light text-white py-3 font-heading font-bold text-lg tracking-wider transition-colors flex items-center justify-center gap-2"
                  >
                    <ShoppingCart size={20} />
                    ДОБАВИТЬ В КОРЗИНУ
                  </button>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <h4 className="font-heading text-lg font-bold text-carbon mb-2">ОПИСАНИЕ</h4>
                  <p className="text-text-secondary leading-relaxed">{selectedProduct.description}</p>
                </div>

                <div>
                  <h4 className="font-heading text-lg font-bold text-carbon mb-2">ХАРАКТЕРИСТИКИ</h4>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-surface-light p-2 border border-border-light">
                      <span className="text-xs text-text-muted">Тип</span>
                      <p className="text-text-primary font-bold">{selectedProduct.type}</p>
                    </div>
                    <div className="bg-surface-light p-2 border border-border-light">
                      <span className="text-xs text-text-muted">Размер</span>
                      <p className="text-text-primary font-bold">{selectedProduct.size}</p>
                    </div>
                    <div className="bg-surface-light p-2 border border-border-light">
                      <span className="text-xs text-text-muted">Материал</span>
                      <p className="text-text-primary font-bold">{selectedProduct.material}</p>
                    </div>
                    <div className="bg-surface-light p-2 border border-border-light">
                      <span className="text-xs text-text-muted">Крепление</span>
                      <p className="text-text-primary font-bold">{selectedProduct.compatibility}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-heading text-lg font-bold text-carbon mb-2">ОСОБЕННОСТИ</h4>
                  <ul className="space-y-1">
                    {selectedProduct.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-text-secondary">
                        <Check size={14} className="text-carbon flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cart Sidebar */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50" onClick={closeCart}>
          <div
            className="bg-card w-full max-w-md h-full overflow-y-auto slide-in border-l-2 border-carbon"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 carbon-pattern border-b-2 border-carbon p-4 flex items-center justify-between z-10">
              <h2 className="font-heading text-xl font-bold text-white flex items-center gap-2">
                <ShoppingCart size={20} className="text-accent-silver" />
                {checkoutStep === 'cart' && 'КОРЗИНА'}
                {checkoutStep === 'form' && 'ОФОРМЛЕНИЕ'}
                {checkoutStep === 'success' && 'ГОТОВО'}
              </h2>
              <button onClick={closeCart} className="text-accent-silver hover:text-white">
                <X size={24} />
              </button>
            </div>

            {/* Cart View */}
            {checkoutStep === 'cart' && (
              <div className="p-4">
                {cart.length === 0 ? (
                  <div className="text-center py-16">
                    <Package size={48} className="text-text-muted mx-auto mb-4" />
                    <p className="text-text-primary font-heading text-lg">КОРЗИНА ПУСТА</p>
                    <p className="text-text-muted text-sm mt-2">Добавьте товары для оформления заказа</p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-3">
                      {cart.map(item => (
                        <div key={item.product.id} className="bg-surface-light border border-border-light p-3 flex gap-3">
                          <div className="w-14 h-14 bg-surface-warm flex items-center justify-center flex-shrink-0">
                            <span className="text-2xl">{item.product.image}</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-heading text-sm font-bold text-text-primary truncate">{item.product.name}</h4>
                            <p className="text-xs text-text-muted">{item.product.brand} • {item.product.size}</p>
                            <div className="flex items-center justify-between mt-2">
                              <div className="flex items-center gap-1">
                                <button
                                  onClick={() => updateQuantity(item.product.id, -1)}
                                  className="w-7 h-7 bg-surface-warm hover:bg-border-light flex items-center justify-center text-text-primary transition-colors"
                                >
                                  <Minus size={14} />
                                </button>
                                <span className="w-8 text-center text-text-primary font-bold">{item.quantity}</span>
                                <button
                                  onClick={() => updateQuantity(item.product.id, 1)}
                                  className="w-7 h-7 bg-surface-warm hover:bg-border-light flex items-center justify-center text-text-primary transition-colors"
                                >
                                  <Plus size={14} />
                                </button>
                              </div>
                              <span className="text-text-primary font-bold text-sm">
                                {(item.product.price * item.quantity).toLocaleString()}₽
                              </span>
                            </div>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-text-muted hover:text-carbon self-start"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))}
                    </div>

                    {/* Total */}
                    <div className="mt-6 pt-4 border-t-2 border-carbon">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-text-secondary font-heading text-lg">ИТОГО:</span>
                        <span className="text-2xl font-bold text-text-primary">{cartTotal.toLocaleString()}₽</span>
                      </div>
                      <button
                        onClick={handleCheckout}
                        className="w-full bg-carbon hover:bg-carbon-light text-white py-3 font-heading font-bold text-lg tracking-wider transition-colors btn-pulse"
                      >
                        ОФОРМИТЬ ЗАКАЗ
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Checkout Form */}
            {checkoutStep === 'form' && (
              <div className="p-4">
                <button
                  onClick={() => setCheckoutStep('cart')}
                  className="flex items-center gap-2 text-text-muted hover:text-text-primary mb-4 text-sm"
                >
                  <ArrowLeft size={16} />
                  Вернуться в корзину
                </button>

                <form onSubmit={handleSubmitOrder} className="space-y-4">
                  <div>
                    <label className="text-sm text-text-secondary font-bold uppercase tracking-wider mb-1 block">Имя *</label>
                    <input
                      type="text"
                      required
                      value={orderForm.name}
                      onChange={(e) => setOrderForm({ ...orderForm, name: e.target.value })}
                      className="w-full bg-surface-light border-2 border-border-light text-text-primary px-3 py-2 focus:border-carbon focus:outline-none"
                      placeholder="Иван Громов"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-text-secondary font-bold uppercase tracking-wider mb-1 block">Телефон *</label>
                    <input
                      type="tel"
                      required
                      value={orderForm.phone}
                      onChange={(e) => setOrderForm({ ...orderForm, phone: e.target.value })}
                      className="w-full bg-surface-light border-2 border-border-light text-text-primary px-3 py-2 focus:border-carbon focus:outline-none"
                      placeholder="+7 (999) 123-45-67"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-text-secondary font-bold uppercase tracking-wider mb-1 block">Адрес доставки *</label>
                    <textarea
                      required
                      value={orderForm.address}
                      onChange={(e) => setOrderForm({ ...orderForm, address: e.target.value })}
                      className="w-full bg-surface-light border-2 border-border-light text-text-primary px-3 py-2 focus:border-carbon focus:outline-none resize-none h-20"
                      placeholder="г. Москва, ул. Стальная, д. 13, кв. 7"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-text-secondary font-bold uppercase tracking-wider mb-1 block">Комментарий</label>
                    <textarea
                      value={orderForm.comment}
                      onChange={(e) => setOrderForm({ ...orderForm, comment: e.target.value })}
                      className="w-full bg-surface-light border-2 border-border-light text-text-primary px-3 py-2 focus:border-carbon focus:outline-none resize-none h-16"
                      placeholder="Домофон не работает, звонить"
                    />
                  </div>

                  <div className="bg-surface-warm border border-border-light p-3">
                    <div className="flex justify-between text-sm text-text-secondary">
                      <span>Товаров:</span>
                      <span>{cartCount} шт.</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold text-text-primary mt-1">
                      <span>К оплате:</span>
                      <span>{cartTotal.toLocaleString()}₽</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-carbon hover:bg-carbon-light text-white py-3 font-heading font-bold text-lg tracking-wider transition-colors"
                  >
                    ПОДТВЕРДИТЬ ЗАКАЗ
                  </button>
                </form>
              </div>
            )}

            {/* Success */}
            {checkoutStep === 'success' && (
              <div className="p-4 text-center py-16">
                <div className="w-20 h-20 bg-carbon flex items-center justify-center mx-auto mb-6">
                  <Check size={40} className="text-white" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-text-primary mb-2">ЗАКАЗ ПРИНЯТ!</h3>
                <p className="text-text-secondary mb-2">Номер заказа: <span className="text-text-primary font-bold">#IB-{Math.floor(Math.random() * 90000 + 10000)}</span></p>
                <p className="text-text-muted text-sm mb-6">
                  Мы свяжемся с вами в ближайшее время для подтверждения доставки.
                </p>
                <button
                  onClick={closeCart}
                  className="bg-surface-warm hover:bg-border-light text-text-primary px-6 py-3 font-heading tracking-wider transition-colors"
                >
                  ПРОДОЛЖИТЬ ПОКУПКИ
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="carbon-pattern border-t-2 border-carbon mt-12">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-heading text-lg font-bold text-white mb-3 flex items-center gap-2">
                <span>⚙️</span> IRON BLADE
              </h4>
              <p className="text-accent-silver text-sm">
                Лучшие стеклоочистители для суровых условий. Работаем с 2010 года. Доставка по всей России.
              </p>
            </div>
            <div>
              <h4 className="font-heading text-lg font-bold text-white mb-3">КОНТАКТЫ</h4>
              <ul className="space-y-1 text-sm text-accent-silver">
                <li>📞 8-800-555-IRON</li>
                <li>📧 steel@ironblade.ru</li>
                <li>📍 Москва, ул. Стальная, 13</li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading text-lg font-bold text-white mb-3">ГАРАНТИИ</h4>
              <ul className="space-y-1 text-sm text-accent-silver">
                <li className="flex items-center gap-2"><Shield size={14} className="text-accent-silver" /> Гарантия 12 месяцев</li>
                <li className="flex items-center gap-2"><Truck size={14} className="text-accent-silver" /> Доставка 1-3 дня</li>
                <li className="flex items-center gap-2"><Zap size={14} className="text-accent-silver" /> Возврат 14 дней</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-carbon-light mt-6 pt-4 text-center text-sm text-accent-silver">
            © 2024 IRON BLADE. Все права защищены. Сделано из стали.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
