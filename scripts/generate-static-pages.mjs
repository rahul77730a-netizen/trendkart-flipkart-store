import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const output = path.join(root, "dist/public");
const origin = (process.env.SITE_ORIGIN || "").replace(/\/$/, "");

const products = [
  { id: "women-printed-rayon-kurti-001", name: "Printed Rayon Kurti", category: "Dresses", price: "₹499", image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=900&q=85", description: "A relaxed printed rayon kurti for everyday styling and easy layering." },
  { id: "women-cream-knit-top-002", name: "Cream Knit Top", category: "Tops", price: "₹599", image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85", description: "A clean cream knit top that works with denim, trousers, and layered looks." },
  { id: "women-retro-sneakers-003", name: "Women’s Retro Street Sneakers", category: "Footwear", price: "₹899", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85", description: "Everyday women’s sneakers with a low-profile shape for casual streetwear outfits." },
  { id: "women-square-sunglasses-004", name: "Square Frame Sunglasses", category: "Sunglasses", price: "₹399", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85", description: "Statement square frames with a lightweight look for sunny days." },
  { id: "women-mini-crossbody-bag-005", name: "Mini Crossbody Bag", category: "Bags", price: "₹349", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85", description: "A compact crossbody bag for daily essentials and quick outings." },
  { id: "women-matte-lipstick-006", name: "Matte Lip Color", category: "Makeup", price: "₹299", image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=85", description: "A richly pigmented matte lip color for an easy everyday beauty look." },
  { id: "women-relaxed-hoodie-007", name: "Women’s Relaxed Hoodie", category: "Hoodies", price: "₹699", image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=900&q=85", description: "A relaxed women’s hoodie for cool evenings, travel days, and casual layering." },
  { id: "women-high-rise-denim-008", name: "High-Rise Straight Denim", category: "Jeans", price: "₹799", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=85", description: "Straight-fit denim with a clean high-rise shape for daily outfits." },
];

const escapeHtml = (value) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const source = await readFile(path.join(output, "index.html"), "utf8");

for (const product of products) {
  const pageDir = path.join(output, "product", product.id);
  await mkdir(pageDir, { recursive: true });
  const canonical = origin ? `${origin}/product/${product.id}` : "";
  const canonicalTag = canonical ? `<link rel="canonical" href="${canonical}" />` : "";
  const ogUrl = canonical ? `<meta property="og:url" content="${canonical}" />` : "";
  const fallback = `<main class="seo-fallback"><p>${escapeHtml(product.category)} · Flipkart product</p><h1>${escapeHtml(product.name)}</h1><p>${escapeHtml(product.description)}</p><p>Price: ${escapeHtml(product.price)}</p><p>Affiliate disclosure: Is link se purchase karne par hume commission mil sakta hai.</p></main>`;
  const page = source.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(product.name)} | TrendKart Flipkart Deals</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${escapeHtml(product.description)} See price, highlights and the Flipkart shopping link on TrendKart." />`)
    .replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${escapeHtml(product.name)} | TrendKart" />`)
    .replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${escapeHtml(product.description)}" />`)
    .replace(/<meta property="og:image"[^>]*>/, `<meta property="og:image" content="${product.image}" />`)
    .replace(/<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${escapeHtml(product.name)} | TrendKart" />`)
    .replace(/<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${escapeHtml(product.description)}" />`)
    .replace(/<meta name="twitter:image"[^>]*>/, `<meta name="twitter:image" content="${product.image}" />`)
    .replace("    <title>", `    ${canonicalTag}\n    ${ogUrl}\n    <title>`)
    .replace(/<div id="root">[\s\S]*?<\/div>/, `<div id="root">${fallback}</div>`);
  await writeFile(path.join(pageDir, "index.html"), page);
}

const robots = ["User-agent: *", "Allow: /", "Disallow: /api/", origin ? `Sitemap: ${origin}/sitemap.xml` : ""].filter(Boolean).join("\n") + "\n";
await writeFile(path.join(output, "robots.txt"), robots);

if (origin) {
  const urls = ["/", "/deals", "/categories", ...products.map((product) => `/product/${product.id}`)];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${origin}${url}</loc></url>`).join("\n")}\n</urlset>\n`;
  await writeFile(path.join(output, "sitemap.xml"), sitemap);
} else {
  await rm(path.join(output, "sitemap.xml"), { force: true });
}

console.log(`Generated ${products.length} static product pages${origin ? ` for ${origin}` : "; canonical and sitemap omitted until SITE_ORIGIN is configured"}.`);
