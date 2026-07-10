# Ragas Groups Corporate Portal

Welcome to the primary source repository for the official corporate landing page of **Ragas Groups** ([ragasgroups.com](https://www.ragasgroups.com)).

This repository contains the front-end web files for the main entry point to Ragas Groups, directing users and partners to our core business divisions: **Ragas Shipping** and **Ragas Aerospace**.

---

## 🌐 Project Overview

**RAGASGROUPS** is a global parent organization delivering excellence in shipping, aerospace, logistics, and advanced engineering solutions. The landing page acts as a modern, premium corporate hub that establishes credibility, introduces our major divisions, and provides a direct inquiry interface for clients and prospective partners.

### Key Entities:
1. **Ragas Shipping** ([shipping.ragasgroups.com](https://shipping.ragasgroups.com)) - Leading global logistics and maritime transport operations connecting international supply chains.
2. **Ragas Aerospace** ([aerospace.ragasgroups.com](https://aerospace.ragasgroups.com)) - Cutting-edge aviation, space technology, and autonomous hardware engineering platforms.

---

## ✨ Features & Architecture

- **Premium Design Aesthetics**: Built using custom, high-fidelity CSS styling, custom scrollbars, cohesive dark mode colors, glassmorphism card overlays, and fluid micro-interactions.
- **Dynamic Media Cards**: Implements looping background videos for both business divisions, providing an engaging visual summary of the divisions' domains.
- **Resend Contact Delivery**: An interactive contact page posts inquiries to a Vercel serverless function, which sends messages to `info@ragasgroups.com` through Resend without exposing API keys in the browser.
- **SEO & Social Optimization**:
  - Full implementation of semantic HTML5.
  - Complete set of Open Graph (`og:`) and Twitter card metadata for rich previews.
  - Structured data using **JSON-LD Schema** (`Organization` type) for search engine rich results.
  - Custom `robots.txt` and `sitemap.xml` for index optimization.
- **Performance Optimized**: Vanilla tech stack guarantees lightning-fast loading, minimal page size, and optimal page experience scores.

---

## 📂 Project Directory Structure

```text
RagasGroups/
|-- api/
|   `-- contact.js           # Vercel serverless contact endpoint using Resend
|-- assets/                  # Static media files
|   |-- background.png       # Global landing page background texture
|   |-- logo.png             # Official corporate transparent PNG logo
|   |-- ragas_aerospace.mp4  # Looping background video for the Aerospace division
|   `-- ragas_shipping.mp4   # Looping background video for the Shipping division
|-- contact.html             # Corporate inquiry/contact form page
|-- index.html               # Main corporate portal landing page
|-- robots.txt               # Search engine crawler instructions
|-- sitemap.xml              # XML sitemap for SEO indexation
|-- style.css                # Global CSS stylesheet (design tokens, variables, & responsive layout)
`-- README.md                # Project documentation (this file)
```

---

## 🛠️ Tech Stack & Integrations

- **Structure**: Semantic [HTML5](https://developer.mozilla.org/en-US/docs/Web/HTML)
- **Styling**: Vanilla [CSS3](https://developer.mozilla.org/en-US/docs/Web/CSS) (CSS Variables, Flexbox, CSS Grid)
- **Typography**: Google Fonts - [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) (Weights: 300 to 800)
- **Iconography**: [FontAwesome 6.4.0](https://fontawesome.com/) (CDN-based delivery)
- **Interactive Logic**: Vanilla [JavaScript (ES6+)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- **Email Delivery**: [Resend](https://resend.com/) via a Vercel serverless function
- **SEO Elements**: JSON-LD Structured Schema markup

---

## 🚀 Deployment & Hosting

The Ragas Groups portal is deployed as a high-performance static web application on **[Vercel](https://vercel.com/)**:

1. **Platform**: Hosted and deployed via **Vercel**, leveraging its global Edge Network and CDN for ultra-low latency, automatic scaling, and near-zero downtime.
2. **Continuous Deployment**: The repository is connected to Vercel for seamless Git-based deployments — every push to `main` triggers an automatic production build and release.
3. **Custom Domain Routing**: DNS records for `ragasgroups.com` and `www.ragasgroups.com` are configured to point to the Vercel deployment.
4. **SSL/TLS Security**: Vercel provisions and auto-renews SSL certificates, enforcing HTTPS across all routes.
5. **SEO Verification**: Production deployment includes [sitemap.xml](sitemap.xml) and [robots.txt](robots.txt) at the root level, enabling search engine crawlers to discover and index site content accurately.

### Contact Form Email Setup

The contact form sends email through `api/contact.js`. Configure these Vercel environment variables before testing production delivery:

- `RESEND_API_KEY`: Resend API key for the project.
- `RESEND_FROM_EMAIL`: Optional sender, for example `Ragas Groups <noreply@ragasgroups.com>`. The sender domain must be verified in Resend.

The endpoint sends all inquiries to `info@ragasgroups.com` and uses the visitor email as the reply-to address.

