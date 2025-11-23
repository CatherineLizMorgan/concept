# Student Application Platform

A comprehensive platform for helping Chinese students apply to multiple universities in the Philippines through a single application. Built with Next.js, TypeScript, Prisma, and PostgreSQL.

## 🚀 Quick Deploy

**Ready to deploy?** See [DEPLOYMENT.md](./DEPLOYMENT.md) for step-by-step Vercel deployment instructions (5 minutes).

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/CatherineLizMorgan/concept)

## Features

### For Students
- **Tiered Package System**: Choose from Basic, Standard, Premium, or VIP Guarantee packages
- **Single Application**: Apply to multiple universities at once
- **Smart Matching**: Algorithm matches students with suitable programs based on academic background and timeline
- **Document Management**: Upload CV, transcripts, and English proficiency documents
- **Real-time Tracking**: Monitor application status for all universities
- **English Proficiency Options**: Flexible options for students with or without English test scores
- **Payment Integration**: Structured payment system with deposit and balance tracking

### For Administrators
- **Application Management**: View and process all student applications
- **University Management**: Add and manage university profiles and programs
- **Status Updates**: Update application statuses and notify students
- **Analytics Dashboard**: Track success rates, processing times, and more

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: Custom authentication (can be upgraded to NextAuth)
- **Email**: Nodemailer for notifications
- **File Upload**: Local file system (can be upgraded to cloud storage)

## China Accessibility

This platform is optimized for accessibility from China:
- ✅ No Google Fonts (self-hosted fonts)
- ✅ No Google Analytics
- ✅ No Firebase or other blocked services
- ✅ Ready for Alipay and WeChat Pay integration
- ✅ Supports Chinese language (i18n configured)

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd concept
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```

   Edit `.env` with your configuration:
   ```env
   # Database
   DATABASE_URL="postgresql://user:password@localhost:5432/student_platform?schema=public"

   # NextAuth
   NEXTAUTH_SECRET="your-secret-key-here"
   NEXTAUTH_URL="http://localhost:3000"

   # Email
   EMAIL_SERVER_HOST="smtp.example.com"
   EMAIL_SERVER_PORT=587
   EMAIL_SERVER_USER="your-email@example.com"
   EMAIL_SERVER_PASSWORD="your-password"
   EMAIL_FROM="noreply@example.com"
   ```

4. **Set up the database**
   ```bash
   # Generate Prisma client
   npm run db:generate

   # Push schema to database
   npm run db:push
   ```

5. **Create uploads directory**
   ```bash
   mkdir -p public/uploads
   ```

6. **Run the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Schema

### Key Models

- **User**: Authentication and role management
- **Student**: Student profiles with educational background and preferences
- **Application**: Main application with package tier selection
- **UniversityApplication**: Individual university applications within a main application
- **University**: University profiles
- **Program**: Degree programs offered by universities
- **Payment**: Payment tracking for package fees, deposits, and tuition

## Package Tiers

### Basic Package ($150-200)
- Apply to 3 universities
- Basic document translation
- Application tracking dashboard
- Email support

### Standard Package ($300-400)
- Apply to 5 universities
- English test requirement filter
- Priority document processing
- WhatsApp/WeChat support
- 1 university interview prep session

### Premium Package ($500-700)
- Apply to 8 universities
- Full school matching based on profile
- Visa document preparation included
- Dedicated counselor
- 3 interview prep sessions

### VIP Guarantee Package ($1,000-1,500)
- Unlimited applications until accepted
- **Guaranteed acceptance to at least 1 school** (or full refund minus $200 admin fee)
- Premium visa processing
- Personal counselor on-call
- Pre-arrival concierge services

## Smart Matching Algorithm

The platform includes a matching algorithm that scores student-program compatibility based on:

1. **Academic Background** (40 points)
   - GPA vs minimum requirements
   - Relevant degree/major

2. **Work Experience** (30 points)
   - Years of experience vs requirements

3. **Field Alignment** (30 points)
   - Student's field of interest vs program field

Match scores help prioritize which universities to apply to and which are most likely to accept.

## User Roles

### Student
- Create profile and upload documents
- Select package tier
- Submit applications
- Track application status
- Manage payments

### Admin
- View all applications
- Manage universities and programs
- Update application statuses
- Send applications to universities
- Track payments and deposits

### Super Admin
- All admin capabilities
- Manage other admin users
- System configuration

## API Routes

### Authentication
- `POST /api/auth/register` - Register new student
- `POST /api/auth/login` - Login

### Students
- `GET /api/students/me` - Get current student profile
- `PUT /api/students/update` - Update student profile with documents

### Applications
- `POST /api/applications/create` - Create new application
- `GET /api/applications/my-applications` - Get student's applications

### Admin
- `GET /api/admin/applications` - Get all applications (admin only)
- `GET /api/admin/universities` - Get all universities (admin only)
- `POST /api/admin/universities` - Create university (admin only)

## Deployment

### Environment Variables for Production

Make sure to set all environment variables in your production environment:

```env
DATABASE_URL="your-production-database-url"
NEXTAUTH_SECRET="your-production-secret"
NEXTAUTH_URL="https://yourdomain.com"
# ... other variables
```

### Database Migration

```bash
# Generate Prisma client
npm run db:generate

# Apply schema to production database
npm run db:push
```

### Build for Production

```bash
npm run build
npm run start
```

## Payment Integration

The platform is structured to support:

### Current (Placeholder)
- Payment tracking in database
- Payment status management

### Ready for Integration
- **Alipay**: Environment variables prepared
- **WeChat Pay**: Environment variables prepared
- **Stripe/PayPal**: Can be easily added

## Email Notifications

Automated emails are sent for:
- Welcome email upon registration
- Application submission confirmation
- University acceptance notifications
- Deposit payment reminders
- Status updates

## File Uploads

Currently uses local file system storage in `/public/uploads`.

**For production**, consider upgrading to:
- AWS S3
- Google Cloud Storage
- Azure Blob Storage
- Cloudflare R2

## Future Enhancements

- [ ] Real-time chat support (WeChat integration)
- [ ] Video interview scheduling
- [ ] Document translation service integration
- [ ] Alumni network and mentorship
- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] Multi-language support (full Chinese translation)
- [ ] Automated university matching AI
- [ ] Integration with university admission systems

## Security Considerations

- Passwords are hashed using bcrypt
- File uploads are validated
- Admin routes are protected by role-based access control
- SQL injection prevented by Prisma
- XSS protection by React

**For production**:
- Implement proper JWT authentication
- Add rate limiting
- Enable HTTPS
- Set up CORS properly
- Add input validation middleware
- Implement file upload size limits
- Add virus scanning for uploaded files

## Support

For questions or support:
- Email: support@studyph.com
- WeChat: studyph_official

## License

Proprietary - All rights reserved

## Contributors

Built with ❤️ for students pursuing education in the Philippines
