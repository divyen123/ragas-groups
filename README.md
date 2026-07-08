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
- **Form-to-Email Client Integration**: An interactive contact page featuring a secure, user-friendly contact form that auto-formats customer queries and initiates a direct `mailto:` mail transfer.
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
├── assets/                  # Static media files
│   ├── background.png       # Global landing page background texture
│   ├── logo.png             # Official corporate transparent PNG logo
│   ├── ragas_aerospace.mp4  # Looping background video for the Aerospace division
│   └── ragas_shipping.mp4   # Looping background video for the Shipping division
├── contact.html             # Corporate inquiry/contact form page
├── index.html               # Main corporate portal landing page
├── robots.txt               # Search engine crawler instructions
├── sitemap.xml              # XML sitemap for SEO indexation
├── style.css                # Global CSS stylesheet (design tokens, variables, & responsive layout)
└── README.md                # Project documentation (this file)
```

---

## 🛠️ Tech Stack & Integrations

- **Structure**: Semantic [HTML5](https://developer.mozilla.org/en-US/docs/Web/HTML)
- **Styling**: Vanilla [CSS3](https://developer.mozilla.org/en-US/docs/Web/CSS) (CSS Variables, Flexbox, CSS Grid)
- **Typography**: Google Fonts - [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) (Weights: 300 to 800)
- **Iconography**: [FontAwesome 6.4.0](https://fontawesome.com/) (CDN-based delivery)
- **Interactive Logic**: Vanilla [JavaScript (ES6+)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- **SEO Elements**: JSON-LD Structured Schema markup

---

## 💻 Local Development & Setup

Since this project consists of static files, it has no compile-time dependencies. You can run it locally using any basic web server.

### Option A: VS Code Live Server (Recommended)
1. Open the project folder in VS Code.
2. Install the **Live Server** extension (by Ritwick Dey).
3. Click the **Go Live** button in the bottom right status bar.

### Option B: Node.js (via `http-server`)
If you have Node.js installed, you can spin up a local development server using `npx`:
```bash
# Run from the root directory of the project
npx http-server . -p 8080
```
Then visit `http://localhost:8080` in your web browser.

### Option C: Python HTTP Server
If you have Python installed:
```bash
# Run from the root directory of the project
python -m http.server 8080
```
Then visit `http://localhost:8080` in your web browser.

---

## 🚀 Deployment Guide

To deploy the website to a production environment:

1. **Static Hosting**: Upload all files to a static hosting provider of your choice, such as:
   - [Vercel](https://vercel.com/) (Import repo -> Deploy)
   - [Netlify](https://www.netlify.com/) (Drag and drop the folder, or connect via Git)
   - [GitHub Pages](https://pages.github.com/) (Configure your repository settings to host from the main branch)
2. **Domain Mapping**: Ensure the final deployment URL is mapped to the main domain `https://www.ragasgroups.com` or custom CNAME to match the canonical tags in the HTML files.
3. **Verify SEO Assets**: Confirm `sitemap.xml` and `robots.txt` are accessible from the root domain path (e.g., `https://ragasgroups.com/sitemap.xml`).
