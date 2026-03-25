# PostPlano

A modern social media analytics and management platform built for agencies and brands. 

## Tech Stack
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + custom aesthetic
- **Database & Auth:** Supabase (with SSR client setup)
- **Charts:** Recharts
- **Icons:** Lucide React

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment Variables:**
   Copy the `.env.local.example` or fill out `.env.local` directly with the following keys:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
   
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
   STRIPE_SECRET_KEY=sk_test_...
   STRIPE_WEBHOOK_SECRET=whsec_...
   
   META_APP_ID=your_meta_app_id
   META_APP_SECRET=your_meta_app_secret
   TIKTOK_CLIENT_KEY=your_tiktok_client_key
   TIKTOK_CLIENT_SECRET=your_tiktok_client_secret
   PINTEREST_APP_ID=your_pinterest_app_id
   PINTEREST_APP_SECRET=your_pinterest_app_secret
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   
   RESEND_API_KEY=re_...
   INNGEST_SIGNING_KEY=signkey_...
   
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

3. **Database Setup:**
   Run the schema file located in `lib/supabase/schema.sql` inside your Supabase SQL Editor.

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   Navigate to [http://localhost:3000](http://localhost:3000).

## Current State
- The frontend UI is fully scaffolded using mock data from `lib/mock-data.ts`.
- OAuth flows and API routes are populated with placeholders and TODO comments.
- Loading states and error boundaries are configured.
