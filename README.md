# 🌙 Eid ul Adha Mubarak — Next.js Website

A beautiful, animated single-page Eid ul Adha greeting website built with Next.js 14.

## ✨ Features
- Animated star field canvas with shooting stars
- Glowing crescent moon with ripple rings
- Swaying lanterns
- Gold shimmer text effects
- Arabic calligraphy greeting
- Quranic verse
- Floating emoji particles
- Responsive for all screen sizes

---

## 🚀 Step-by-Step Setup & Deployment Guide

### Prerequisites
- Node.js 18+ ([download](https://nodejs.org))
- Git ([download](https://git-scm.com))
- A free [Vercel account](https://vercel.com)
- A free [GitHub account](https://github.com)

---

### Step 1 — Install Node.js
Download Node.js 18+ from https://nodejs.org and install it.
Verify:
```bash
node -v   # should show v18 or higher
npm -v
```

---

### Step 2 — Get the project files
Copy this project folder to your computer, or create a new folder and paste all files into it.

---

### Step 3 — Install dependencies
Open terminal in the project folder and run:
```bash
npm install
```

---

### Step 4 — Run locally
```bash
npm run dev
```
Open http://localhost:3000 in your browser. 🎉

---

### Step 5 — Push to GitHub
1. Go to https://github.com → New Repository → name it `eid-ul-adha`
2. Run these commands in your project folder:
```bash
git init
git add .
git commit -m "Initial commit: Eid ul Adha website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/eid-ul-adha.git
git push -u origin main
```

---

### Step 6 — Deploy on Vercel (FREE)
1. Go to https://vercel.com → Sign up / Log in with GitHub
2. Click **"Add New Project"**
3. Import your `eid-ul-adha` GitHub repo
4. Keep all default settings (Vercel auto-detects Next.js)
5. Click **"Deploy"**
6. In ~60 seconds you'll get a live URL like: `https://eid-ul-adha.vercel.app`

That's it! Share the link with family and friends 🌙

---

### Customization
- Edit the wish message in `src/app/page.tsx`
- Change colors in `src/app/globals.css` (CSS variables at top)
- Add a recipient name by editing the main card section
