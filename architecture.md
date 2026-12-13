# TrendKart architecture and design

## Product architecture

TrendKart is a public, static React storefront for Flipkart affiliate discovery. Product content is currently local and validated in `client/src/data/products.ts`. There is no public admin route, no customer account system, no database, and no secret in the browser bundle. Hermes prepares validated product data outside the public UI and publishes changes through the repository workflow described in `HERMES_PRODUCT_LISTING_GUIDE.md`.

The frontend serves the home page, category/search views, deals, and SEO-friendly product detail routes. Affiliate buttons open Flipkart links in a new tab with `noopener,noreferrer`. Product pages contain visible affiliate disclosures next to purchase actions and in the footer.

## Design movement

Dark editorial fashion marketplace, adapted from the supplied multi-screen reference.

## Core principles

- High-contrast product discovery with black, graphite, cream, and one warm lime signature accent.
- Mobile-first cards that feel like a fashion app, with rounded image tiles and compact metadata.
- Browse first: categories, deals, search suggestions, and product detail all stay one tap away.
- Trust at the purchase point: Flipkart-only labels, clear affiliate disclosure, and no misleading stock claims.

## Color philosophy

Near-black surfaces make product imagery and price badges feel premium. Warm cream keeps text soft instead of harsh white. A lime accent is reserved for active states, discount markers, and primary purchase intent so it reads as TrendKart's own signal.

## Layout paradigm

A vertical discovery feed with a wide editorial hero, horizontally scrollable category rail, and masonry-like two-column product cards. Detail pages use a sticky purchase panel on desktop and a bottom action bar on mobile.

## Signature elements

- Lime discount pills and star ratings over graphite cards.
- A small sparkle mark beside the TrendKart wordmark.
- Compact bottom navigation with Home, Search, Deals, and Categories.

## Interaction philosophy

Every control has a clear label or accessible aria-label. Search filters the local catalog immediately. Category chips and deal filters update content without a full reload. Product cards link to detail pages. Buy buttons are the only outbound conversion action.

## Animation

Use short ease-out transitions for cards, chips, and buttons. Avoid distracting autoplay motion. Hero imagery may gently scale on hover, while mobile stays still for performance.

## Typography system

Use a clean sans-serif stack with bold condensed-feeling headings, generous uppercase labels, and readable body copy. Prices use strong weight and tabular-looking spacing. Text remains short enough for phone screens.

## Brand essence

A dark, fast fashion deal finder for shoppers who want one clean path from discovery to Flipkart checkout. Personality: sharp, useful, editorial.

## Brand voice

Headlines sound like a confident shopping editor. CTAs are direct and honest.

- “Trending picks, minus the scroll.”
- “See the deal on Flipkart.”

## Wordmark and logo

The wordmark is a bold text lockup with a four-point sparkle mark. It is intentionally simple so it remains legible in the header and favicon contexts.

## Signature brand color

TrendKart Lime: `#d8ff4f`.
