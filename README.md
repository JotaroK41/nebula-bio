# e-z.bio Clone

A premium "Link in Bio" clone built with Next.js, Tailwind CSS, and Supabase.

## Features

- 🔐 **Authentication**: Secure login and sign-up with Supabase Auth.
- 🎨 **Premium UI**: Glassmorphism aesthetic, smooth animations (Framer Motion), and responsive design.
- 🛠️ **Dashboard**: Manage your profile and links with ease.
- 🖐️ **Drag & Drop**: Reorder your links intuitively using `dnd-kit`.
- 📱 **Mobile First**: Optimized for all devices.
- 🔗 **Public Profiles**: Your own unique page at `/[username]`.

## Tech Stack

- **Frontend**: Next.js 14 (App Router), Tailwind CSS, Framer Motion
- **Backend/DB**: Supabase (PostgreSQL, Auth, Storage)
- **Deployment**: Vercel

## Getting Started

### 1. Prerequisites
- Node.js installed
- A Supabase account

### 2. Setup Database
Run the SQL found in [`supabase/schema.sql`](./supabase/schema.sql) in your Supabase SQL Editor to create the necessary tables and policies.

### 3. Environment Variables
Create a `.env.local` file based on [`env.template`](./env.template):
```
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 4. Install & Run
```bash
npm install
npm run dev
```

## Deployment

1. Push your code to a GitHub repository.
2. Connect the repository to Vercel.
3. Add your environment variables in the Vercel dashboard.
4. Deploy!

## Database Schema

### `profiles`
- `id`: UUID (Primary Key, references Auth)
- `username`: Text (Unique)
- `display_name`: Text
- `bio`: Text
- `avatar_url`: Text
- `theme_color`: Text
- `text_color`: Text

### `links`
- `id`: UUID (Primary Key)
- `profile_id`: UUID (references Profiles)
- `title`: Text
- `url`: Text
- `order_index`: Integer
