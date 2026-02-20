# Prospect-os

Miami real estate leads terminal application.

## Deploy to Vercel

### Step 1: Push to GitHub

```bash
# Initialize git
git init
git add .
git commit -m "Initial commit"

# Create a new repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/prospect-os.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Vercel will auto-detect Next.js
5. Click "Deploy"

### Step 3: Connect Your Domain

1. Go to your project settings
2. Click "Domains"
3. Add "prospect-os.com"
4. Follow DNS instructions

Done! Your site will be live at prospect-os.com

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Routes

- `/` - Landing page
- `/terminal` - Terminal interface with leads

## Tech Stack

- Next.js 14
- TypeScript
- Tailwind CSS
- Green terminal aesthetic
