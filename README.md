# Jahnavi Velala — Developer & Data Analyst Portfolio

A modern, responsive personal portfolio website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and **EmailJS**, tailored for **Jahnavi Velala** (B.Tech CSE '26, Aspiring Data Analyst | Python Developer).

## Folder Structure

```text
.
├── public/
│   ├── images/
│   │   └── profile-placeholder.svg     # Replace or update with a personal headshot if desired
│   └── resume/
│       └── Jahnavi_Velala_Resume.pdf   # Downloadable resume PDF
├── src/
│   ├── app/
│   │   ├── globals.css                 # Tailwind CSS v4 theme & glassmorphism utilities
│   │   ├── layout.tsx                  # Root layout, Google Fonts, and SEO metadata
│   │   └── page.tsx                    # Main single-page portfolio composition
│   ├── components/
│   │   ├── AboutSection.tsx            # Career background, soft skills, and focus pillars
│   │   ├── CertificationsSection.tsx   # Completed certificates vs. ongoing learning tracks
│   │   ├── ContactSection.tsx          # Validated EmailJS contact form & direct contact links
│   │   ├── EducationSection.tsx        # B.Tech CSE details (Satya Institute of Technology and Management)
│   │   ├── ExperienceSection.tsx       # AI & Web Technologies internships
│   │   ├── Footer.tsx                  # Social links, dynamic copyright year, back-to-top
│   │   ├── HeroSection.tsx             # Animated hero intro, CTAs, and profile visual
│   │   ├── Navbar.tsx                  # Sticky glass navbar, scroll progress, mobile drawer
│   │   ├── ProjectsSection.tsx         # Filterable project showcase cards
│   │   ├── SectionHeading.tsx          # Reusable animated section header
│   │   └── SkillsSection.tsx           # Categorized technical skills grid
│   └── data/
│       └── portfolio.ts                # Centralized personal info, projects, skills & certs
├── .env.example                        # Environment variable template for EmailJS & URLs
├── eslint.config.mjs                   # ESLint configuration (next/core-web-vitals & TS)
├── next.config.ts                      # Next.js configuration
├── package.json                        # Dependencies and scripts
├── postcss.config.mjs                  # PostCSS + Tailwind CSS v4 plugin
└── tsconfig.json                       # TypeScript strict configuration
```

## Getting Started Locally

### 1. Install Dependencies

Ensure **Node.js 18.18+** (or **Node.js 20/22 LTS**) and **npm** are installed, then run:

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Fill in your public EmailJS credentials (safe for client-side use — never put private/secret keys in `NEXT_PUBLIC_*` variables):

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
NEXT_PUBLIC_GITHUB_URL=https://github.com/your-username
NEXT_PUBLIC_SITE_URL=https://your-portfolio-domain.vercel.app
```

#### EmailJS Template Variables

In your EmailJS template, you can reference the following fields sent by `ContactSection.tsx`:

- `{{from_name}}` — Sender's name
- `{{from_email}}` — Sender's email
- `{{reply_to}}` — Sender's email for reply-to
- `{{subject}}` — Message subject
- `{{message}}` — Message body
- `{{to_name}}` — `Jahnavi Velala`

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Production Build Verification

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Log in to [Vercel](https://vercel.com/) and click **Add New Project**.
3. Import your repository (Vercel automatically detects **Next.js**).
4. In **Environment Variables**, add:
   - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
   - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
   - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
   - `NEXT_PUBLIC_GITHUB_URL` *(optional — defaults to `https://github.com`)*
   - `NEXT_PUBLIC_SITE_URL` *(optional — your deployed `.vercel.app` or custom domain)*
5. Click **Deploy**.

## Customization Notes

- Update all portfolio content (projects, links, skills, certifications) in `src/data/portfolio.ts`.
- To replace the profile avatar placeholder, add your image to `public/images/` and update `PERSONAL_INFO.profileImage` in `src/data/portfolio.ts`.
- To replace the downloadable resume, overwrite `public/resume/Jahnavi_Velala_Resume.pdf`.
