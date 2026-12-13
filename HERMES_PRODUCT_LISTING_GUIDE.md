# Hermes product listing guide for TrendKart

## Goal

Maintain a Flipkart-only product catalog for TrendKart. Hermes may prepare and validate product data, but it must never publish an unchecked item.

## Required product fields

Every item must have:

- `id`: lowercase stable slug such as `women-printed-rayon-kurti-001`.
- `name`: clear product name without fake claims or keyword stuffing.
- `category`: one approved category from the list below.
- `audience`: always `women`. Men, kids, and unisex products must be rejected.
- `price`: current displayed price as a number in INR.
- `originalPrice`: optional higher reference price only when the Flipkart page supports it.
- `discount`: calculated percentage, not copied blindly from an untrusted source.
- `rating`: numeric value between 0 and 5.
- `reviewCount`: non-negative integer.
- `image`: HTTPS image URL or a repository asset with permission to use it.
- `flipkartUrl`: the approved EarnKaro Flipkart affiliate URL.
- `shortDescription`: one useful sentence.
- `highlights`: three to five factual bullet points.
- `isDeal`: boolean.
- `published`: boolean.

## Approved categories

Use one primary category per product:

`Dresses`, `Tops`, `Jeans`, `Hoodies`, `Sweatshirts`, `Co-ords`, `Footwear`, `Accessories`, `Bags`, `Sunglasses`, `Watches`, `Beauty`, `Makeup`, `Skincare`, `Hair Care`, `Cosmetics`, `Fragrances`, `Other`.

Use `searchTags` for additional terms such as `kurti`, `cotton`, `party wear`, or `running shoes`. Do not create near-duplicate category names such as `ladies fashion`, `women clothing`, and `womenswear`.

## Validation before publish

1. Reject a row if the ID is missing, duplicated, or changes for an existing product.
2. Accept only HTTPS `flipkartUrl` values from the approved EarnKaro domain or the exact affiliate format configured for the project.
3. Never accept JavaScript URLs, data URLs, shortened links from unknown providers, or links containing credentials.
4. Confirm the final URL reaches a Flipkart product page and is not broken. Do not bypass CAPTCHA, login, robots rules, or private APIs.
5. Keep price, discount, rating, and stock language factual. Do not write “guaranteed lowest price” or “always in stock”.
6. Remove products that are unavailable, discontinued, or have a broken affiliate redirect.
7. Do not copy long descriptions or images from a merchant page without permission. Use short factual summaries and permitted assets.
8. Check that every image loads over HTTPS and has a meaningful `alt` description.
9. Reject excessive repeated keywords. Titles should read naturally for shoppers.
10. Run duplicate checks against product ID, normalized name, and final Flipkart URL.
11. Set `published: false` until all checks pass.
12. Produce a review report listing added, changed, rejected, and removed items before the repository commit.

## SEO rules

- One product gets one stable detail URL: `/product/<id>`.
- Title format: `<Product name> | TrendKart Flipkart Deals`.
- Description: 50–160 characters, useful and specific.
- Use one natural H1 matching the product name.
- Keep the product body visible in initial HTML when static pages are generated.
- Do not create pages that contain only a keyword and a Buy button.
- Do not publish doorway pages for every spelling variation.
- Keep `/sitemap.xml` limited to real published category and product pages.
- Do not promise Google ranking. Helpful content, valid metadata, fast pages, and legitimate links improve discoverability but cannot guarantee a top result.

## Publish workflow

```text
source CSV/Sheet
  -> normalize fields
  -> validate fields and links
  -> duplicate check
  -> create review report
  -> human approval
  -> update products data
  -> run typecheck/build
  -> commit to the repository
  -> verify preview
```

Hermes must not expose repository tokens, EarnKaro API keys, provider tokens, or private credentials in product JSON, logs, screenshots, or commit messages. Keep secrets in the platform secret store or Termux environment, never in public Git files.

## Product post copy

Use a short factual caption for WhatsApp/YouTube handoff:

```text
<Product name>
Price: ₹<price>
Category: <category>

Details: <TrendKart product URL>

Affiliate disclosure: Is link se purchase karne par hume commission mil sakta hai.
```

Do not send private DMs in bulk. The public channel and public store are the intended customer path.
