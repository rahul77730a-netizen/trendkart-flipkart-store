import { ArrowLeft, ExternalLink, Heart, ShieldCheck, Star } from "lucide-react";
import { Link, useLocation, useRoute } from "wouter";
import { formatPrice, formatReviews, products } from "@/data/products";

export default function Product() {
  const [, params] = useRoute("/product/:id");
  const [, navigate] = useLocation();
  const product = products.find((item) => item.id === params?.id && item.published);

  if (!product) {
    navigate("/404");
    return null;
  }

  const title = `${product.name} | TrendKart Flipkart Deals`;
  const description = `${product.name} in ${product.category}. See price, rating, highlights and the Flipkart shopping link on TrendKart.`;
  document.title = title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", description);

  return (
    <div className="app-shell detail-shell">
      <header className="topbar container"><Link href="/" className="back-link" aria-label="Back to home"><ArrowLeft size={21} /></Link><Link href="/" className="wordmark"><span className="sparkle">✦</span> TrendKart</Link><button type="button" className="icon-button" aria-label={`Save ${product.name}`}><Heart size={20} /></button></header>
      <main className="container product-detail">
        <div className="detail-image-wrap"><img src={product.image} alt={product.name} /><span className="discount-pill">-{product.discount}%</span></div>
        <div className="detail-content"><div className="detail-kicker">{product.category} · {product.audience}</div><h1>{product.name}</h1><div className="detail-rating"><Star size={16} fill="currentColor" /> {product.rating} <span>({formatReviews(product.reviewCount)} reviews)</span></div><div className="detail-price"><strong>{formatPrice(product.price)}</strong><del>{formatPrice(product.originalPrice)}</del><span>{product.discount}% off</span></div><p className="detail-description">{product.shortDescription}</p><ul className="highlights">{product.highlights.map((highlight) => <li key={highlight}><ShieldCheck size={16} /> {highlight}</li>)}</ul><div className="affiliate-action"><p>Flipkart shopping link</p><a className="buy-button" href={product.flipkartUrl} target="_blank" rel="noopener noreferrer">Buy now on Flipkart <ExternalLink size={17} /></a><small>Affiliate disclosure: Is link se purchase karne par hume commission mil sakta hai.</small></div></div>
      </main>
      <footer className="site-footer container"><p><span className="sparkle">✦</span> TrendKart</p><small>Product price, size availability and delivery details Flipkart checkout par verify karein.</small></footer>
    </div>
  );
}
