# Migration Summit 2026 - Event Website

A comprehensive event management website for the Migration Summit 2026, featuring public-facing pages, ticket registration, QR code generation, and an admin dashboard.

## Features

### Public Pages
- **Homepage** - Event overview with hero section, featured speakers, and event highlights
- **About** - Detailed information about the summit, mission, and themes
- **Speakers** - 15+ distinguished speakers with bios and profiles
- **Schedule** - 3-day event program with session details
- **Tickets** - Ticket pricing and purchasing options (Early Bird, Standard, VIP)

### User Features
- **Registration Form** - 3-step registration process (Personal Info → Ticket Selection → Review)
- **Ticket Confirmation** - Personalized tickets with QR codes for check-in
- **QR Code Generation** - Unique QR codes for each attendee
- **Email Simulation** - Confirmation email details (ready for email integration)

### Admin Features
- **Authentication** - Secure login (Password: `admin123`)
- **Dashboard Analytics** - Registration trends, revenue tracking, conversion metrics
- **Ticket Distribution Charts** - Visual breakdown of ticket sales by type
- **Attendee Management** - Searchable registrations table with filtering
- **Export Functionality** - Download event data

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS v4, shadcn/ui components
- **Charts**: Recharts
- **QR Code**: qrcode library
- **Icons**: Lucide React

## Getting Started

### Installation

1. **Clone the repository** (if using Git)
   \`\`\`bash
   git clone <repository-url>
   cd migration-summit-website
   \`\`\`

2. **Install dependencies** (if needed)
   \`\`\`bash
   npm install
   \`\`\`

3. **Run development server**
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Open in browser**
   - Main site: http://localhost:3000
   - Admin dashboard: http://localhost:3000/admin

## Usage Guide

### Public Users
1. Navigate to the homepage to explore event details
2. Browse speakers on the **Speakers** page
3. View the event schedule on the **Schedule** page
4. Click "Register Now" to purchase tickets
5. Complete the 3-step registration form
6. Receive confirmation with QR code and ticket details

### Administrators
1. Go to http://localhost:3000/admin
2. Enter password: `admin123`
3. View real-time registration statistics
4. Monitor ticket sales and revenue
5. Search and manage attendees
6. Export event data

## File Structure

\`\`\`
app/
├── page.tsx              # Homepage
├── about/page.tsx        # About page
├── speakers/page.tsx     # Speakers page
├── schedule/page.tsx     # Schedule page
├── tickets/page.tsx      # Tickets page
├── register/page.tsx     # Registration form
├── confirmation/page.tsx # Ticket confirmation
├── admin/page.tsx        # Admin dashboard
├── layout.tsx            # Root layout
└── globals.css          # Global styles

components/
├── navbar.tsx           # Navigation bar
├── footer.tsx           # Footer
└── ui/                  # shadcn/ui components
\`\`\`

## Key Pages

### Homepage (`/`)
- Hero section with event title and date
- Featured speakers preview
- Quick registration CTA
- Event highlights and themes

### Registration (`/register`)
- **Step 1**: Personal information collection
- **Step 2**: Ticket type and quantity selection
- **Step 3**: Order review and payment processing
- Order summary sidebar with live calculations

### Confirmation (`/confirmation`)
- Ticket details with attendee information
- Generated QR code for check-in
- Download/print options
- Email confirmation notice

### Admin Dashboard (`/admin`)
- Dashboard statistics cards
- Registration trend chart (line graph)
- Ticket distribution chart (pie chart)
- Attendee registrations table with search
- Data export functionality

## Ticket Types & Pricing

1. **Early Bird** - $350
   - 3-day access, all sessions, welcome reception, networking meals

2. **Standard** - $450
   - All Early Bird features + priority seating

3. **VIP** - $750
   - All Standard features + VIP lounge, private breakfast, speaker time

## Color Scheme

- **Primary**: Deep Purple (#4F46E5)
- **Secondary**: Vibrant Pink/Magenta (#EC4899)
- **Accent**: Bright Blue (#3B82F6)
- **Backgrounds**: Off-white and grays

## Next Steps for Production

### To Make This Production-Ready:

1. **Add Database Integration**
   - Connect Supabase or Neon for storing registrations
   - Create tables: users, registrations, tickets
   - Implement RLS policies for security

2. **Implement Payment Processing**
   - Integrate Stripe for real transactions
   - Add webhook handling for payment confirmation
   - Store transaction records

3. **Email Integration**
   - Connect SendGrid, Mailgun, or AWS SES
   - Send real confirmation emails with QR codes
   - Send reminder emails before event

4. **Authentication**
   - Implement proper admin authentication (OAuth, JWT)
   - Add user accounts for ticket management
   - Implement password reset functionality

5. **Security**
   - Add environment variables for sensitive data
   - Implement CSRF protection
   - Add rate limiting for forms
   - Validate and sanitize all inputs

6. **Deployment**
   - Deploy to Vercel using the Publish button
   - Connect to custom domain
   - Set up SSL certificates
   - Configure analytics and monitoring

7. **Testing**
   - Test registration flow end-to-end
   - Verify QR code generation
   - Test payment processing
   - Validate email delivery
   - Test on mobile devices

## Admin Credentials (Demo)

- **Username**: admin (not required)
- **Password**: admin123

Note: Change this before production deployment.

## Support & Contact

- **Event Contact**: +234 703 477 8053
- **Website**: Built with v0 by Vercel

## License

All rights reserved - Migration Summit 2026

---

Built with Next.js, React, and Tailwind CSS
