# EASSY GO TRAVELS – Static Website (Cloudflare Pages)

**Tagline:** *"To make your travel easy...!"*
**Managing Director:** K. Sudhakar
**Location:** 5-1-252, Mahalakshmi Complex, 1st Floor, Above Adhaab Restaurant, NAD Junction, Visakhapatnam – 530027, Andhra Pradesh, India.
**Phones:** 8885283509 / 8121617372
**WhatsApp:** `+91 8885283509` (`https://wa.me/918885283509`)
**Email:** eassygotravels@gmail.com
**Website:** [www.eassygo.com](http://www.eassygo.com/)

---

## Technology Stack

- **HTML5** (Semantic pages with SEO metadata, Open Graph, and Local Business Schema.org JSON-LD)
- **CSS3** (Custom responsive stylesheet in `assets/css/styles.css` using Royal Blue, White, and Sky Blue accents)
- **Vanilla JavaScript** (`assets/js/data.js` and `assets/js/main.js` — zero frameworks, zero databases, zero build steps)
- **Deployment Platform:** **Cloudflare Pages** (Static deployment directly from GitHub)

---

## Project Structure

```text
├── index.html          # Complete Homepage (Hero, About, 13 Services, 14 Destinations, Featured Packages, Why Choose Us, Reviews, Gallery Lightbox, Contact, Footer)
├── about.html          # About EASSY GO TRAVELS
├── services.html       # All 13 Travel Services with Category Filters & WhatsApp Enquiry
├── destinations.html   # India (6) & International (8) Popular Destinations
├── packages.html       # Full Holiday Packages Catalog ("Contact for Price")
├── gallery.html        # Travel Photo Gallery with Full-Screen Lightbox
├── reviews.html        # Customer Testimonials, WhatsApp Feedback & Google Review Link
├── contact.html        # Visakhapatnam Office Contact Info, Google Maps & Enquiry Form
├── sitemap.xml         # Search Engine XML Sitemap
├── robots.txt          # Crawler Directives
├── _headers            # Cloudflare Pages Security & Asset Caching Headers
└── assets/
    ├── css/styles.css  # Responsive Design System
    ├── js/data.js      # Centralized Static Content Catalog
    ├── js/main.js      # Interactive Filters, Slideshow, Lightbox & WhatsApp Forms
    └── images/         # Original Logo + 24 Optimized Destination & Service Photos
```

---

## Deploying to Cloudflare Pages (GitHub → Cloudflare Pages)

Because this project is 100% static HTML, CSS, and JavaScript, **no build command or Node.js dependencies are required**:

1. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Build EASSY GO TRAVELS static website"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Connect to Cloudflare Pages**:
   - Log in to the **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
   - Select your GitHub repository.
   - Configure the build settings:
     - **Framework preset:** `None`
     - **Build command:** *(leave blank)*
     - **Build output directory:** `/` *(or `.` — project root)*
   - Click **Save and Deploy**.

3. **Custom Domain**:
   - In your Cloudflare Pages project, go to **Custom domains** → **Set up a custom domain** and connect `www.eassygo.com` / `eassygo.com`.

---

## Updating Website Content

All catalog items live cleanly in `assets/js/data.js`:

- **Google Review Link**: Set `business.googleReviewUrl` to your official Google Business Profile review link once available.
- **Customer Testimonials**: Add genuine customer reviews to the `testimonials` array (empty by default so no placeholder review is presented as real).
- **Packages & Pricing**: Update items inside `packages` (all packages currently display `"Contact for Price"`).
- **Destinations & Gallery**: Add or edit entries in `destinations` and `gallery`.
