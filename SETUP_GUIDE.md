# CYBER FORCE - Complete Setup & Deployment Guide

This guide will walk you through the entire process of setting up, customizing, and deploying the CYBER FORCE platform.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Project Setup](#project-setup)
3. [Supabase Configuration](#supabase-configuration)
4. [Environment Variables](#environment-variables)
5. [Development](#development)
6. [Customization](#customization)
7. [Deployment](#deployment)
8. [Admin Setup](#admin-setup)
9. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Required Software
- **Node.js 18+** - [Download](https://nodejs.org/)
- **npm or yarn** - Comes with Node.js
- **Git** - [Download](https://git-scm.com/)
- **VS Code** (optional) - [Download](https://code.visualstudio.com/)

### Required Accounts
- **Supabase** - [Create free account](https://supabase.com)
- **Vercel** (for deployment) - [Create free account](https://vercel.com)
- **GitHub** (for version control) - [Create free account](https://github.com)

### Verify Installation
```bash
node --version  # Should be v18 or higher
npm --version   # Should be v9 or higher
git --version   # Should show git version
```

---

## Project Setup

### Step 1: Clone or Download the Project

**Option A: If you have a GitHub repository**
```bash
git clone https://github.com/your-username/cyber-force.git
cd cyber-force
```

**Option B: If you downloaded as ZIP**
```bash
unzip cyber-force.zip
cd cyber-force
```

### Step 2: Install Dependencies

```bash
npm install
# or if using yarn
yarn install
```

This will install all required packages listed in `package.json`.

### Step 3: Verify Installation

```bash
ls -la node_modules  # Check if node_modules folder exists
npm list            # List all installed packages
```

---

## Supabase Configuration

### Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Click "Start your project"
3. Sign up with email or GitHub
4. Click "New Project"
5. Fill in details:
   - **Project Name**: cyber-force (or your preferred name)
   - **Database Password**: Generate a strong password (save it!)
   - **Region**: Choose closest to your location
   - **Organization**: Create or select

### Step 2: Wait for Project Initialization

- Takes 2-5 minutes
- You'll see a progress indicator
- Check your email for confirmation

### Step 3: Get Your Credentials

After project creation:
1. Go to **Settings** → **API**
2. Copy these values:
   - **Project URL** (looks like: `https://xxx.supabase.co`)
   - **anon key** (public key)
   - **service_role key** (secret key - keep safe!)

Save these somewhere safe!

### Step 4: Create Database Tables

1. In Supabase dashboard, click **SQL Editor**
2. Click **New Query**
3. Copy entire contents of `database/schema.sql`
4. Paste into the SQL editor
5. Click **Run**

Expected output: Tables created successfully

### Step 5: Verify Tables

Go to **Table Editor** and you should see:
- users
- admins
- services
- orders
- testimonials
- faqs
- announcements
- contact_messages
- content_settings

---

## Environment Variables

### Step 1: Create .env.local File

In the project root directory, create a file named `.env.local`:

```bash
cp .env.local.example .env.local
```

### Step 2: Fill in Environment Variables

Edit `.env.local` with your values:

```env
# Supabase Configuration (from Step 3 above)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Company Information
NEXT_PUBLIC_COMPANY_PHONE=09165262509
NEXT_PUBLIC_COMPANY_WHATSAPP=09165262509
NEXT_PUBLIC_COMPANY_EMAIL=ask4cyberforce@gmail.com

# Optional: Google Maps API (for maps integration)
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_api_key_here
```

### Step 3: Verify Environment Variables

```bash
cat .env.local  # Print file contents to verify
```

**Important**: Never commit `.env.local` to GitHub! It's already in `.gitignore`.

---

## Development

### Start Development Server

```bash
npm run dev
```

Output should show:
```
> ready - started server on 0.0.0.0:3000, url: http://localhost:3000
```

### Access the Application

Open your browser and visit: **http://localhost:3000**

### Development Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Check code quality
npm run type-check   # Check TypeScript types
```

### Hot Reload

The application automatically reloads when you save files. No need to manually restart!

---

## Customization

### 1. Update Company Information

**Header & Footer**
- File: `app/components/layout/Header.tsx`
- File: `app/components/layout/Footer.tsx`

Look for:
```typescript
<h1 className="text-lg font-bold gradient-text">CYBER FORCE</h1>
```

Replace "CYBER FORCE" with your company name.

**Contact Information**
- File: `app/components/layout/Footer.tsx`
- Update phone, email, and location

**Environment Variables**
- Update `.env.local` with your details

### 2. Change Colors & Theme

**File**: `tailwind.config.ts`

Change the primary color (currently cyan):

```typescript
colors: {
  cyan: {
    500: '#06B6D4', // Change this hex code
  }
}
```

Color suggestions:
- Blue: `#3B82F6`
- Green: `#10B981`
- Purple: `#A855F7`
- Red: `#EF4444`

### 3. Update Logo

Replace these files with your logo:
- `public/favicon.ico` - Browser tab icon
- `public/logo.png` - Logo file

Update logo display in:
- `app/components/layout/Header.tsx`
- `app/components/layout/Footer.tsx`

### 4. Customize Home Page

**File**: `app/page.tsx`

Edit sections:
- Hero section title and description
- Why Choose Us content
- Statistics
- Call-to-action text

### 5. Add Your Services

**Option A: Via Admin Dashboard**
1. Create admin user (see [Admin Setup](#admin-setup))
2. Login to admin panel
3. Add services with icon, name, description, price

**Option B: Direct Database**
1. Go to Supabase Table Editor
2. Open `services` table
3. Click "Insert row"
4. Fill in: name, description, icon (emoji), category, price

---

## Deployment

### Prerequisites
- GitHub account with repository
- Vercel account
- Supabase project setup (already done)

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/cyber-force.git
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Select your GitHub repository
4. Click "Import"
5. Add environment variables:
   - Copy all values from `.env.local`
   - Paste in Vercel environment variables form
6. Click "Deploy"

Wait 2-3 minutes for deployment to complete.

### Step 3: Configure Custom Domain

**In Vercel Dashboard:**
1. Go to your project settings
2. Click "Domains"
3. Enter your domain (e.g., cyberforce.com)
4. Follow instructions for your domain registrar

**Popular Domain Registrars:**
- GoDaddy
- Namecheap
- Domain.com
- Google Domains

### Step 4: Update App URL

After domain is set up:

1. Go to Vercel environment variables
2. Update `NEXT_PUBLIC_APP_URL` to your domain
3. Trigger a redeploy

### Step 5: Test Deployment

1. Visit your deployed URL
2. Test login/signup functionality
3. Submit a contact form
4. Check admin dashboard

---

## Admin Setup

### Create First Admin User

After deployment, you need to create an admin user manually.

#### Method 1: Direct Database Insert (Recommended)

1. Go to Supabase dashboard
2. Click **SQL Editor**
3. Create new query
4. Paste this SQL:

```sql
-- First, sign up a regular user through the app, then convert to admin
-- Get the user ID from auth.users table

INSERT INTO admins (id, email, full_name, role, is_active)
VALUES (
  'USER_ID_HERE', -- Replace with actual user ID from auth.users
  'admin@yourdomain.com',
  'Admin Name',
  'super_admin',
  true
);
```

#### Method 2: Through Application

1. Sign up normally through `/signup`
2. Go to Supabase
3. In `admins` table, add a row with your user ID
4. Set role to `super_admin`

### Access Admin Dashboard

After setup:
1. Login with admin credentials
2. Visit `/admin` (will be created, use authentication check)

---

## Security Checklist

Before going to production:

- [ ] Environment variables are secure (not in git)
- [ ] HTTPS is enabled (automatic with Vercel)
- [ ] Supabase Row Level Security is enabled
- [ ] Email verification is configured
- [ ] CORS settings are correct in Supabase
- [ ] Database backups are set up (Supabase does this)
- [ ] Rate limiting is configured
- [ ] Admin users are limited
- [ ] Password requirements are enforced
- [ ] 2FA is considered for admin accounts

---

## Performance Optimization

### Enable Caching

In `next.config.js`:
```javascript
headers: [
  {
    source: '/api/:path*',
    headers: [
      { key: 'Cache-Control', value: 'no-cache' },
    ],
  },
]
```

### Image Optimization

Already configured in `next.config.js`:
```javascript
images: {
  remotePatterns: [{ protocol: 'https', hostname: '**' }],
}
```

### Database Indexing

Already done in `database/schema.sql`. Indexes on:
- users.email
- orders.user_id, status, created_at
- services.is_active
- etc.

---

## Monitoring & Analytics

### Set Up Vercel Analytics

1. In Vercel dashboard
2. Analytics tab
3. Enable Web Analytics
4. Add snippet (automatic with Next.js)

### Monitor Supabase

1. Supabase dashboard
2. Monitor database size
3. Check connection pool status
4. Review error logs

### Email Alerts

Setup alerts for:
- High disk usage
- Failed authentication attempts
- API errors
- Database connection issues

---

## Troubleshooting

### Issue: "Cannot find module 'supabase'"

**Solution**:
```bash
npm install @supabase/supabase-js
npm install
```

### Issue: Environment variables not loading

**Solution**:
1. Check `.env.local` exists in root
2. Verify variable names match exactly
3. Restart development server
4. For Vercel, redeploy after updating

### Issue: Database connection fails

**Solution**:
1. Verify Supabase URL and keys
2. Check if Supabase project is active
3. Verify firewall/VPN isn't blocking
4. Check IP whitelist in Supabase

### Issue: Emails not sending

**Solution**:
1. Configure SMTP in environment variables
2. Or use Supabase email service
3. Check email provider (Gmail, SendGrid, etc.)
4. Verify SMTP credentials

### Issue: Build fails on Vercel

**Solution**:
1. Check build logs in Vercel dashboard
2. Verify TypeScript has no errors: `npm run type-check`
3. Ensure all environment variables are set
4. Clear Vercel cache and rebuild

### Issue: Styling looks broken

**Solution**:
1. Rebuild Tailwind: `npm run build`
2. Clear browser cache (Ctrl+Shift+Delete)
3. Verify `tailwind.config.ts` is correct
4. Check CSS imports in `globals.css`

---

## Additional Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [TypeScript](https://www.typescriptlang.org/docs/)
- [Vercel Docs](https://vercel.com/docs)

---

## Support

If you encounter issues:

1. Check the troubleshooting section above
2. Review official documentation
3. Check browser console for errors (F12)
4. Review Vercel deployment logs
5. Check Supabase logs

**For urgent support**:
- Email: ask4cyberforce@gmail.com
- Phone: 09165262509
- WhatsApp: 09165262509

---

## Next Steps

After successful setup:

1. ✅ Customize branding and content
2. ✅ Set up admin users
3. ✅ Add services and pricing
4. ✅ Configure email notifications
5. ✅ Set up payment processing (optional)
6. ✅ Enable SMS notifications (optional)
7. ✅ Launch marketing campaign
8. ✅ Monitor analytics and feedback

---

**Congratulations! 🎉 Your CYBER FORCE platform is ready to go!**
