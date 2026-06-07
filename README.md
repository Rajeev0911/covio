# Studyo

Studyo is a modern, minimalist portfolio platform designed specifically for interior designers and architects. It allows creators to showcase their "Before & After" transformations, manage project details, and collect leads through a clean, professional interface.

## 🚀 Tech Stack

- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Database**: [PostgreSQL](https://www.postgresql.org/) (via [Prisma ORM](https://www.prisma.io/))
- **Authentication**: Custom JWT-based Auth with Email OTP
- **Email**: [Nodemailer](https://nodemailer.com/) (Professional SMTP)
- **Image Hosting**: [Cloudinary](https://cloudinary.com/)
- **Deployment**: [Vercel](https://vercel.com/)

## 🛠️ Features

- **Custom Authentication**: Secure email-based OTP login using JWT and HTTP-only cookies.
- **Portfolio Management**: Create and update a professional profile with a unique slug.
- **Project Showcase**: Upload "Before & After" images with real-time percentage loaders.
- **Lead Collection**: Integrated contact form for potential clients.
- **Modern UI**: Aesthetics focused on typography and spacing, using *Cormorant Garamond* and *DM Sans*.

## 🏁 Getting Started

### Prerequisites

- Node.js 18+ 
- A PostgreSQL database (e.g., [Neon.tech](https://neon.tech/))
- A Cloudinary account
- An SMTP server (e.g., Gmail, Outlook, or professional email)

### Installation

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd studyo
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up Environment Variables**:
   Create a `.env` file in the root directory and add the following:
   ```env
   DATABASE_URL="your_postgresql_url"
   
   JWT_SECRET="your_random_secret_string"
   
   SMTP_HOST="smtp.yourprovider.com"
   SMTP_PORT=587
   SMTP_USER="covia@avelunestudio.com"
   SMTP_PASSWORD="your_smtp_password"
   
   CLOUDINARY_CLOUD_NAME="your_cloud_name"
   CLOUDINARY_API_KEY="your_api_key"
   CLOUDINARY_API_SECRET="your_api_secret"
   ```

4. **Prepare the Database**:
   ```bash
   npx prisma db push
   ```

5. **Run the Development Server**:
   ```bash
   npm run dev
   ```

## 📂 Project Structure

- `/app`: Next.js pages, API routes, and layouts.
- `/actions`: Server Actions for database operations (Portfolio, Projects, Leads).
- `/components`: Reusable UI components and specific client-side logic.
- `/lib`: Utility configurations (Prisma client, Cloudinary, JWT helpers).
- `/prisma`: Database schema definition.
- `/middleware.ts`: Route protection and session handling.

## 📄 License

This project is private and intended for internal use.
