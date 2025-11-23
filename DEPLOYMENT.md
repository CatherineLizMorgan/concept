# Deployment Guide - Vercel

## Quick Deploy to Vercel (5 Minutes)

### Prerequisites
- GitHub account (you already have this)
- Your code pushed to GitHub (already done ✓)

---

## Step-by-Step Deployment

### 1. Create Vercel Account

1. Go to **[vercel.com](https://vercel.com)**
2. Click **"Sign Up"**
3. Choose **"Continue with GitHub"**
4. Authorize Vercel to access your GitHub

### 2. Import Your Project

1. On Vercel dashboard, click **"Add New..."** → **"Project"**
2. Find your repository: **`CatherineLizMorgan/concept`**
3. Click **"Import"**

### 3. Configure Project

You'll see a configuration screen:

#### Framework Preset
- Should auto-detect: **Next.js** ✓

#### Root Directory
- Leave as: **`./`** (root)

#### Build Settings
- Build Command: `npm run build` (auto-filled)
- Output Directory: `.next` (auto-filled)
- Install Command: `npm install` (auto-filled)

**Click "Deploy"** - This will fail because we need a database, but that's okay!

### 4. Set Up Database

You have two options:

---

## Option A: Vercel Postgres (Easiest, Recommended)

### 4.1 Add Vercel Postgres

1. Go to your project dashboard on Vercel
2. Click **"Storage"** tab
3. Click **"Create Database"**
4. Select **"Postgres"**
5. Choose a region (select one close to your target users)
   - For Philippines/China users: **Singapore (sin1)** or **Hong Kong (hkg1)**
6. Click **"Create"**

### 4.2 Connect Database to Project

1. After database is created, click **"Connect"**
2. Select your project from the list
3. Vercel will automatically add the `DATABASE_URL` environment variable

### 4.3 Set Up Database Schema

You need to run Prisma migrations. You have two options:

#### Option A: Using Vercel CLI (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Link your project
vercel link

# Pull environment variables (including DATABASE_URL)
vercel env pull .env

# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push
```

#### Option B: Using local connection

1. In Vercel dashboard, go to **Storage** → Your Postgres database
2. Click **".env.local"** tab
3. Copy the `POSTGRES_URL` value
4. In your local `.env` file, set:
   ```
   DATABASE_URL="<paste the POSTGRES_URL here>"
   ```
5. Run:
   ```bash
   npm run db:generate
   npm run db:push
   ```

---

## Option B: External Database (More Control)

### Using Supabase (Free tier available)

1. Go to **[supabase.com](https://supabase.com)**
2. Create account
3. Create new project
4. Copy the connection string from Settings → Database
5. Add to Vercel environment variables (see step 5 below)

### Using Railway (Free $5/month credit)

1. Go to **[railway.app](https://railway.app)**
2. Create account
3. New Project → Provision PostgreSQL
4. Copy the `DATABASE_URL`
5. Add to Vercel environment variables (see step 5 below)

---

## 5. Add Environment Variables

Go to your Vercel project → **Settings** → **Environment Variables**

Add these variables:

### Required Variables:

```env
# Database (if not using Vercel Postgres, add manually)
DATABASE_URL=postgresql://...

# Authentication
NEXTAUTH_SECRET=your-random-secret-key-here
NEXTAUTH_URL=https://your-project.vercel.app

# Email (Optional for now, add later)
EMAIL_SERVER_HOST=smtp.example.com
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER=your-email@example.com
EMAIL_SERVER_PASSWORD=your-password
EMAIL_FROM=noreply@yourdomain.com
```

### Generate NEXTAUTH_SECRET:

Run this command locally:
```bash
openssl rand -base64 32
```

Copy the output and use it as `NEXTAUTH_SECRET`

### Important:
- Make sure to add variables for **all environments**: Production, Preview, Development
- Click **"Save"** after adding each variable

---

## 6. Redeploy

After adding environment variables and setting up database:

1. Go to **Deployments** tab
2. Click the **"..."** menu on the latest deployment
3. Click **"Redeploy"**

Or just push a new commit to GitHub - Vercel auto-deploys!

---

## 7. Your App is Live! 🎉

After successful deployment, you'll get a URL like:
- `https://your-project.vercel.app`
- Or `https://your-project-git-branch.vercel.app`

You can now:
- Visit the URL from anywhere in the world
- Students can register and apply
- No need for localhost anymore!

---

## 8. Add Custom Domain (Optional)

### Free Vercel Domain
You already have: `your-project.vercel.app`

### Custom Domain (e.g., studyph.com)

1. Buy a domain (Namecheap, GoDaddy, Cloudflare, etc.)
2. In Vercel: **Settings** → **Domains**
3. Add your domain
4. Follow DNS configuration instructions
5. Wait for DNS propagation (5-60 minutes)

---

## Post-Deployment Checklist

After deployment, you should:

### 1. Create Admin User

Since there's no admin user yet, you have two options:

#### Option A: Direct database access
1. Go to Vercel → Storage → Your database → **"Data"** tab
2. Or use the query editor
3. Create admin user manually (I can provide the SQL)

#### Option B: Modify registration temporarily
Temporarily allow admin creation through the registration form, create your admin, then remove it.

### 2. Test the Application

- [ ] Visit your live URL
- [ ] Register a test student account
- [ ] Try creating an application
- [ ] Upload documents
- [ ] Test admin panel (after creating admin user)

### 3. Add Universities

1. Login as admin
2. Go to admin panel
3. Add Philippine universities and their programs

### 4. Set Up Email (Important!)

Currently email is configured but not functional. Add real SMTP:

**Recommended services:**
- **SendGrid** (Free 100 emails/day)
- **Resend** (Free 3,000/month)
- **Amazon SES** (Very cheap)
- **Mailgun** (Free 5,000/month for 3 months)

Update environment variables with real SMTP credentials.

---

## Monitoring & Maintenance

### View Logs
- Vercel Dashboard → Your Project → **Deployments** → Click deployment → **Runtime Logs**

### View Analytics
- Vercel Dashboard → Your Project → **Analytics**

### Update Code
Just push to GitHub:
```bash
git add .
git commit -m "Update feature"
git push
```
Vercel auto-deploys! 🚀

---

## Troubleshooting

### Build Fails
- Check **Build Logs** in Vercel deployment
- Common issues:
  - Missing environment variables
  - TypeScript errors
  - Database connection issues

### Database Connection Error
- Verify `DATABASE_URL` is correct in environment variables
- Check if database is running
- Ensure Prisma schema is pushed: `npm run db:push`

### 500 Internal Server Error
- Check **Runtime Logs** in Vercel
- Usually means:
  - Database not connected
  - Missing environment variables
  - Prisma client not generated

### Files Not Uploading
- File uploads to local `/public/uploads` won't work on Vercel (serverless)
- You'll need to upgrade to cloud storage (S3, Cloudflare R2, etc.)
- I can help you set this up when needed

---

## China Accessibility Notes

### Vercel in China
- Vercel domains (`.vercel.app`) are **accessible in China**
- BUT: Speed might be slower without ICP license
- For better China performance, consider:
  - Vercel with custom domain + Cloudflare CDN
  - Or deploy to Alibaba Cloud / Tencent Cloud

### If Vercel is Slow in China
Alternative hosting for China:
- **Alibaba Cloud** (Aliyun) - Best for China
- **Tencent Cloud** - Good for China
- **Cloudflare Pages + Workers** - Global edge network

---

## Cost Estimate

### Free Tier (Vercel)
- **Hosting**: Free
- **Vercel Postgres**: Free tier (256 MB storage, limited)
- **Bandwidth**: 100 GB/month free
- **Build time**: 6,000 minutes/month free

**Good for:** Testing, MVP, up to 100-500 users

### Paid Tier (When you grow)
- **Vercel Pro**: $20/month
- **Vercel Postgres**: From $10/month (more storage)
- **Custom domain**: $10-15/year

---

## Need Help?

Common issues and solutions:

1. **"Deployment failed"** → Check build logs, fix errors
2. **"Cannot connect to database"** → Add DATABASE_URL to env variables
3. **"Prisma client error"** → Run `npm run db:generate && npm run db:push`
4. **"404 on pages"** → Clear cache and redeploy

---

## What's Next?

After successful deployment:
1. ✅ Create admin account
2. ✅ Add real universities
3. ✅ Set up email service
4. ✅ Test complete user flow
5. ✅ Configure custom domain
6. ✅ Set up cloud storage for file uploads
7. ✅ Add payment integration (Alipay/WeChat Pay)
8. ✅ Launch! 🚀

---

**You're all set!** The deployment should take 5-10 minutes. Let me know if you hit any issues!
