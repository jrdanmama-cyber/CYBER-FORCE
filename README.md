# CYBER FORCE - Digital Services Platform

A modern, secure, and fully responsive web application for digital services including NIN, BVN, CAC registration, and telecommunications services.

## 🚀 Features

### Frontend
- **Modern Design**: Dark theme with cyan accents, glassmorphism effects
- **Responsive**: Works perfectly on desktop, tablet, and mobile devices
- **Fast Performance**: Optimized images, lazy loading, code splitting
- **Smooth Animations**: Framer Motion for fluid interactions
- **SEO Optimized**: Meta tags, Open Graph, Twitter Cards

### Backend & Database
- **Supabase Integration**: PostgreSQL database with real-time capabilities
- **Authentication**: Email/password, social login ready
- **Row Level Security**: Secure data access with RLS policies
- **Type-Safe**: Full TypeScript support

### Admin Dashboard
- Manage users and service requests
- Add/edit/delete services
- Manage FAQs, testimonials, and announcements
- View analytics and statistics
- Upload images and manage content

### User Dashboard
- View profile and manage account
- Track service requests and orders
- Upload required documents
- View order history
- Receive notifications

## 📋 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **UI Components**: Custom + Lucide Icons
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod
- **Notifications**: React Hot Toast
- **Deployment**: Vercel

## 🛠️ Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account (free tier available)
- Vercel account (for deployment)

## 📦 Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd cyber-force
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Set Up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Note your project URL and API keys
3. Go to SQL Editor in your Supabase dashboard
4. Create a new query and paste the contents of `database/schema.sql`
5. Execute the SQL to create all tables and policies

### 4. Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.local.example .env.local
```

Update the values:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_COMPANY_PHONE=09165262509
NEXT_PUBLIC_COMPANY_WHATSAPP=09165262509
NEXT_PUBLIC_COMPANY_EMAIL=ask4cyberforce@gmail.com

# Optional: Google Maps API
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_api_key
```

### 5. Run the Development Server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
cyber-force/
├── app/
│   ├── components/
│   │   ├── layout/          # Header, Footer, FloatingButtons
│   │   └── ui/              # Button, Card, Input, etc.
│   ├── login/               # Login page
│   ├── signup/              # Signup page
│   ├── services/            # Services listing
│   ├── contact/             # Contact form
│   ├── dashboard/           # User dashboard
│   ├── admin/               # Admin panel
│   ├── page.tsx             # Home page
│   ├── layout.tsx           # Root layout
│   └── globals.css          # Global styles
├── database/
│   └── schema.sql           # Database schema
├── lib/
│   ├── supabase.ts          # Supabase client & functions
│   └── utils.ts             # Utility functions
├── types/
│   └── index.ts             # TypeScript interfaces
├── public/                  # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── README.md
```

## 🔐 Security Features

- **Row Level Security (RLS)**: Database-level access control
- **Protected Routes**: Authentication required for sensitive pages
- **Input Validation**: All user inputs validated and sanitized
- **CSRF Protection**: Built-in CSRF token handling
- **XSS Prevention**: Safe DOM manipulation practices
- **Secure Passwords**: 8+ characters, uppercase, numbers required
- **Email Verification**: Optional email verification flow

## 📖 Pages & Routes

### Public Pages
- `/` - Home page
- `/about` - About page
- `/services` - Services listing
- `/contact` - Contact page
- `/privacy-policy` - Privacy policy
- `/terms` - Terms & conditions
- `/404` - Not found page

### Auth Pages
- `/login` - User login
- `/signup` - User registration
- `/forgot-password` - Password reset request
- `/reset-password` - Reset password form

### Protected Pages
- `/dashboard` - User dashboard
- `/dashboard/profile` - User profile
- `/dashboard/orders` - Order history
- `/admin` - Admin dashboard (admin only)

## 🗄️ Database Tables

### users
- id (UUID)
- email (TEXT)
- full_name (TEXT)
- phone_number (TEXT)
- avatar_url (TEXT)
- bio (TEXT)
- is_verified (BOOLEAN)
- created_at, updated_at

### services
- id (UUID)
- name, description, icon
- category (TEXT)
- price (NUMERIC)
- is_active (BOOLEAN)

### orders
- id (UUID)
- user_id, service_id (ForeignKey)
- status (pending, processing, completed, cancelled)
- description, amount
- created_at, updated_at

### faqs
- id (UUID)
- question, answer
- category, order
- is_active (BOOLEAN)

### testimonials
- id (UUID)
- user_name, user_email
- rating (1-5)
- message
- is_approved (BOOLEAN)

### contact_messages
- id (UUID)
- name, email, subject, message
- status (new, read, responded)

### announcements
- id (UUID)
- title, content
- image_url
- is_active (BOOLEAN)

## 🎨 Customization

### Theme Colors
Edit `tailwind.config.ts` to change the color scheme:

```typescript
colors: {
  cyan: {
    500: '#06B6D4', // Primary color
    // ... more shades
  }
}
```

### Logo & Branding
- Replace logo in `Header.tsx` and `Footer.tsx`
- Update company info in components
- Modify social media links

### Company Information
Update in:
- `.env.local` - Contact details
- `Header.tsx` - Navigation branding
- `Footer.tsx` - Footer information
- `page.tsx` - Home page content

## 🚀 Deployment to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-github-repo>
git push -u origin main
```

### 2. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "New Project"
3. Select your GitHub repository
4. Add environment variables from `.env.local`
5. Click "Deploy"

### 3. Configure Domain

1. In Vercel dashboard, go to Settings > Domains
2. Add your custom domain
3. Update nameservers at your domain registrar

## 📊 Admin Dashboard Features

The admin panel provides:

- **User Management**
  - View all users
  - Suspend/activate users
  - Delete user accounts

- **Service Management**
  - Add new services
  - Edit service details
  - Upload service icons
  - Manage pricing

- **Order Management**
  - View all orders
  - Update order status
  - Add notes to orders

- **Content Management**
  - Manage FAQs
  - Approve testimonials
  - Create announcements
  - Edit homepage content

- **Analytics**
  - Total users
  - Total orders
  - Revenue tracking
  - Order status breakdown

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🔗 API Routes

### Authentication
- `POST /api/auth/signup` - Register user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout
- `POST /api/auth/reset-password` - Reset password

### Services
- `GET /api/services` - Get all services
- `GET /api/services/:id` - Get single service
- `POST /api/services` - Create service (admin)
- `PUT /api/services/:id` - Update service (admin)
- `DELETE /api/services/:id` - Delete service (admin)

### Orders
- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create order
- `GET /api/orders/:id` - Get order details
- `PUT /api/orders/:id` - Update order

## 📧 Email Configuration

To enable email notifications:

1. Set up SMTP in environment variables
2. Or use Supabase email service
3. Configure email templates in Supabase

## 🐛 Troubleshooting

### Build Errors
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`

### Database Connection Issues
- Verify Supabase URL and keys in `.env.local`
- Check if PostgreSQL tables exist
- Ensure RLS policies are enabled

### Authentication Issues
- Clear browser cookies
- Check email verification status
- Verify user exists in auth.users table

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 💬 Support

For support:
- Email: ask4cyberforce@gmail.com
- Phone: 09165262509
- WhatsApp: 09165262509

## 🎯 Roadmap

- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] Payment integration (Stripe, Flutterwave)
- [ ] SMS notifications
- [ ] Push notifications
- [ ] Multi-language support
- [ ] Dark/Light theme toggle
- [ ] Advanced search filters

---

**Made with ❤️ by CYBER FORCE Team**
