# Olurotimi Fadeyi — Portfolio Website

Full-stack portfolio with blog, case studies, and admin dashboard.

## Stack
- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** (custom design tokens — dark editorial, gold accents)
- **Supabase** (PostgreSQL + Storage for images)

---

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Set up Supabase
1. Create a free project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and paste + run the full contents of `supabase/schema.sql`
3. This creates all tables, RLS policies, and seeds the portfolio items

### 3. Configure environment variables
Copy `.env.example` to `.env.local` and fill in your values:
```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
ADMIN_PASSWORD=your_secure_password
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

### 4. Run locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

---

## Admin Dashboard
Go to `/admin` — log in with your `ADMIN_PASSWORD`.

From the dashboard you can:
- **Write & publish blog posts** (with cover image upload)
- **Create & publish case studies** (with results metrics + cover image)
- **Manage portfolio items**
- **Toggle Draft / Published** status with a toggle switch
- **Preview live pages** directly from the editor

---

## Deployment (Netlify — Recommended)

1. Push this project to GitHub
2. Go to [netlify.com](https://netlify.com) → New site from Git
3. Build command: `npm run build`
4. Publish directory: `.next`
5. Install the **Netlify Next.js plugin** (auto-detected)
6. Add your environment variables in **Site Settings → Environment Variables**
7. Connect your custom domain in **Domain Management**

### Vercel (Alternative)
```bash
npx vercel
```
Add env vars in the Vercel dashboard. Done.

---

## Project Structure
```
app/
  page.tsx              → Home page (all sections)
  blog/
    page.tsx            → Blog listing
    [slug]/page.tsx     → Blog post reader
  case-studies/
    page.tsx            → Case studies listing
    [slug]/page.tsx     → Case study reader
  admin/
    page.tsx            → Dashboard (login gate)
    blog/               → Blog CRUD
    case-studies/       → Case study CRUD
  api/admin/            → Auth + content API routes

components/
  Nav.tsx               → Sticky nav + mobile menu
  Footer.tsx            → Footer
  sections/             → All homepage sections
  admin/PostEditor.tsx  → Shared blog/CS editor

lib/supabase.ts         → Supabase client + admin client
types/database.ts       → TypeScript types (matches DB schema)
supabase/schema.sql     → Full database schema — run this first
```

---

## Customisation
- **Fonts**: Cormorant Garamond (serif) + Syne (sans) + Crimson Pro (body) — swap in `app/layout.tsx`
- **Colours**: All in `app/globals.css` under `:root` — `--gold`, `--black`, `--off-white` etc.
- **Portfolio items**: Edit directly in the admin or in `supabase/schema.sql` seed data
- **Contact form**: Currently shows a success message — wire up [Resend](https://resend.com) or Formspree for real email delivery

---

## Content Guide

### Writing a Blog Post (Admin)
1. Go to `/admin` → Blog → Write New Post
2. Fill in title, category, excerpt, and full content
3. Upload a cover image (stored on Supabase Storage)
4. Toggle **Featured** to pin it to the top of the blog
5. Hit **Publish** — live immediately with ISR revalidation

### Adding a Case Study (Admin)
1. Go to `/admin` → Case Studies → New Case Study
2. Fill in all project details (client, year, duration)
3. Add up to 3 key result metrics (e.g. "3×" / "Engagement Uplift")
4. Upload cover image
5. Hit **Publish**

---

*Built for Olurotimi Fadeyi — Creative Director, Brand Strategist, GDH Founder. Lagos, Nigeria.*
