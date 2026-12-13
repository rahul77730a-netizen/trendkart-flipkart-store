import { useMemo, useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowRight, Bell, ChevronRight, Flame, Grid2X2, Heart, Home as HomeIcon, Menu, Search, ShoppingBag, Sparkles, Star, Tag, X } from "lucide-react";
import { categories, formatPrice, formatReviews, products, type Product } from "@/data/products";

const heroImage = "/manus-storage/public/async-images/25rGxFBPj4dnxUMShxHmj7/image-1.webp";
const categoryImages: Record<string, string> = {
  Women: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=400&q=80",
  Men: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=400&q=80",
  Kids: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=400&q=80",
  Dresses: products[0].image,
  Tops: products[1].image,
  Jeans: products[7].image,
  Hoodies: products[6].image,
  Sneakers: products[2].image,
  Accessories: products[3].image,
  Beauty: products[5].image,
};

function setMeta(title: string, description: string) {
  document.title = title;
  const desc = document.querySelector('meta[name="description"]');
  desc?.setAttribute("content", description);
}

function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.id}`} className="product-card group">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="discount-pill">-{product.discount}%</span>
        <button type="button" className="heart-button" aria-label={`Save ${product.name}`} onClick={(event) => event.preventDefault()}>
          <Heart size={17} />
        </button>
      </div>
      <div className="product-copy">
        <div className="product-rating"><Star size={13} fill="currentColor" /> {product.rating} <span>({formatReviews(product.reviewCount)})</span></div>
        <h3>{product.name}</h3>
        <div className="price-row"><strong>{formatPrice(product.price)}</strong><del>{formatPrice(product.originalPrice)}</del></div>
      </div>
    </Link>
  );
}

export default function Home() {
  const [location] = useLocation();
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [dealOnly, setDealOnly] = useState(location === "/deals");

  const filteredProducts = useMemo(() => {
    const normalized = query.toLowerCase().trim();
    return products.filter((product) => {
      const matchesCategory = activeCategory === "All" || product.category === activeCategory || product.audience === activeCategory;
      const matchesQuery = !normalized || `${product.name} ${product.category} ${product.audience}`.toLowerCase().includes(normalized);
      return product.published && matchesCategory && matchesQuery && (!dealOnly || product.isDeal);
    });
  }, [activeCategory, dealOnly, query]);

  const showSearch = location === "/search";
  const showCategories = location === "/categories";
  const pageTitle = dealOnly ? "Top deals" : showCategories ? "Browse categories" : "Smart picks for you";
  setMeta(`${pageTitle} | TrendKart`, "Discover fashion and beauty products with clear Flipkart affiliate links on TrendKart.");

  return (
    <div className="app-shell">
      <header className="topbar container">
        <Link href="/" className="wordmark"><span className="sparkle">✦</span> TrendKart</Link>
        <div className="top-actions">
          <button type="button" className="icon-button" aria-label="Notifications"><Bell size={20} /></button>
          <button type="button" className="icon-button" aria-label="Open menu" onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </header>

      {menuOpen && <div className="mobile-menu container"><Link href="/">Home</Link><Link href="/deals">Top deals</Link><Link href="/categories">All categories</Link><a href="#affiliate-note">Affiliate disclosure</a></div>}

      <main>
        {!showSearch && !showCategories && !dealOnly && (
          <section className="hero container">
            <img src={heroImage} alt="Editorial fashion look" />
            <div className="hero-overlay" />
            <div className="hero-copy"><p className="eyebrow"><Sparkles size={14} /> TRENDING NOW</p><h1>Trending fashion<br /><span>up to 70% off</span></h1><p>Handpicked styles, clean links, easy shopping.</p><Link href="/deals" className="primary-button">Explore now <ArrowRight size={17} /></Link></div>
          </section>
        )}

        <section className="container section-block">
          <div className="section-heading"><div><p className="eyebrow">DISCOVER</p><h2>{pageTitle}</h2></div>{!showCategories && <Link href="/categories" className="text-link">View all <ChevronRight size={16} /></Link>}</div>
          <div className="category-rail">
            {(showCategories ? categories.slice(1) : categories.slice(0, 9)).map((category) => (
              <button type="button" key={category} className={`category-chip ${activeCategory === category ? "active" : ""}`} onClick={() => { setActiveCategory(category); setDealOnly(false); }}>
                <span className="category-icon"><img src={categoryImages[category] || categoryImages.Women} alt="" /></span><span>{category}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="container search-strip">
          <Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search tops, kurtis, sneakers..." aria-label="Search products" /><Link href="/search" aria-label="Open search"><ArrowRight size={18} /></Link>
        </section>

        <section className="container section-block products-section">
          <div className="section-heading"><div><p className="eyebrow"><Flame size={14} /> CURATED FOR YOU</p><h2>{filteredProducts.length ? "Top picks" : "No matching products"}</h2></div><button type="button" className={`filter-button ${dealOnly ? "selected" : ""}`} onClick={() => setDealOnly((value) => !value)}><Tag size={15} /> Deals</button></div>
          <div className="product-grid">{filteredProducts.map((product) => <ProductCard product={product} key={product.id} />)}</div>
        </section>

        <section className="container disclosure-card" id="affiliate-note"><div className="disclosure-icon"><ShoppingBag size={19} /></div><div><strong>Shopping on Flipkart</strong><p>TrendKart ke Buy Now links Flipkart par le jaate hain. Is link se purchase karne par hume commission mil sakta hai.</p></div></section>
      </main>

      <nav className="bottom-nav"><Link href="/" className={location === "/" ? "active" : ""}><HomeIcon size={20} /><span>Home</span></Link><Link href="/search" className={location === "/search" ? "active" : ""}><Search size={20} /><span>Search</span></Link><Link href="/deals" className={dealOnly ? "active" : ""}><Flame size={20} /><span>Deals</span></Link><Link href="/categories" className={showCategories ? "active" : ""}><Grid2X2 size={20} /><span>Categories</span></Link></nav>

      <footer className="site-footer container"><p><span className="sparkle">✦</span> TrendKart</p><small>Affiliate disclosure: Is link se purchase karne par hume commission mil sakta hai. Prices and availability Flipkart par change ho sakte hain.</small><small>© 2026 TrendKart. Product checkout Flipkart par hota hai.</small></footer>
    </div>
  );
}
