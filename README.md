# Changelog Widget SaaS

A modern, full-featured changelog widget SaaS application built with Next.js 14, React 18, TypeScript, Tailwind CSS, and Firebase.

## Features

- **Beautiful Landing Page**: Modern dark-themed landing page with hero section, features, pricing, and footer
- **Authentication**: Complete auth flow with email/password, Google, and GitHub sign-in
- **Changelog Management**: Create, edit, delete, and publish changelog entries
- **Widget Customization**: Customize widget position, colors, and title with live preview
- **Embed Code**: Get installation code for multiple platforms (HTML, React, Next.js, WordPress)
- **Billing Dashboard**: View subscription status and manage billing
- **Firebase Backend**: Real-time database with Firestore and authentication
- **Fully Responsive**: Mobile-first design that works on all devices
- **Toast Notifications**: User feedback for all actions
- **Loading States**: Smooth loading indicators throughout the app

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Backend**: Firebase (Authentication + Firestore)
- **Icons**: Lucide React
- **Date Formatting**: date-fns

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Firebase account

### Installation

1. Clone the repository:
\`\`\`bash
git clone <your-repo-url>
cd changelog-widget-saas
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Set up Firebase (see [FIREBASE_SETUP.md](./FIREBASE_SETUP.md) for detailed instructions):
   - Create a Firebase project
   - Enable Authentication (Email/Password, Google, GitHub)
   - Create a Firestore database
   - Copy your Firebase configuration

4. Create a `.env.local` file in the root directory:
\`\`\`env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
\`\`\`

5. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

\`\`\`
├── app/                      # Next.js app router pages
│   ├── dashboard/           # Dashboard pages
│   │   ├── page.tsx        # Changelog management
│   │   ├── widget-settings/ # Widget customization
│   │   ├── embed/          # Embed code
│   │   └── billing/        # Billing page
│   ├── login/              # Login page
│   ├── signup/             # Signup page
│   ├── reset-password/     # Password reset
│   ├── features/           # Features page
│   ├── pricing/            # Pricing page
│   └── docs/               # Documentation page
├── components/              # React components
│   ├── auth/               # Authentication components
│   ├── changelog/          # Changelog components
│   ├── dashboard/          # Dashboard components
│   ├── landing/            # Landing page components
│   ├── widget/             # Widget preview components
│   └── ui/                 # shadcn/ui components
├── hooks/                   # Custom React hooks
│   ├── use-auth.ts         # Firebase authentication hook
│   ├── use-changelog.ts    # Changelog management hook
│   └── use-widget-settings.ts # Widget settings hook
├── lib/                     # Utility functions
│   ├── firebase/           # Firebase configuration
│   │   ├── config.ts       # Firebase initialization
│   │   ├── auth.ts         # Authentication functions
│   │   └── firestore.ts    # Firestore operations
│   └── utils.ts            # Utility functions
├── types/                   # TypeScript type definitions
│   ├── changelog.ts        # Changelog types
│   └── widget-settings.ts  # Widget settings types
└── public/                  # Static assets
\`\`\`

## Firebase Setup

See [FIREBASE_SETUP.md](./FIREBASE_SETUP.md) for detailed Firebase configuration instructions.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Key Features Explained

### Authentication
- Email/password authentication with Firebase
- Social login with Google and GitHub
- Password reset functionality
- Protected routes with authentication checks

### Changelog Management
- Create, read, update, delete (CRUD) operations
- Publish/unpublish toggle
- Type categorization (feature, improvement, bugfix, security)
- Real-time updates with Firestore

### Widget Customization
- Position selection (4 corners)
- Color picker with presets
- Custom title
- Live preview

### Custom Hooks
- `useAuth`: Manages authentication state and user data
- `useChangelog`: Handles changelog CRUD operations
- `useWidgetSettings`: Manages widget customization

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Google Cloud Run
- Self-hosted with Docker

## Environment Variables

All environment variables must be prefixed with `NEXT_PUBLIC_` to be accessible in the browser:

- `NEXT_PUBLIC_FIREBASE_API_KEY` - Firebase API key
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` - Firebase auth domain
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID` - Firebase project ID
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` - Firebase storage bucket
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` - Firebase messaging sender ID
- `NEXT_PUBLIC_FIREBASE_APP_ID` - Firebase app ID

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues and questions:
- Check the [FIREBASE_SETUP.md](./FIREBASE_SETUP.md) guide
- Review Firebase Console for errors
- Check browser console for client-side errors

## Roadmap

- [ ] Email notifications for new changelogs
- [ ] Analytics dashboard
- [ ] Team collaboration features
- [ ] API for programmatic changelog creation
- [ ] Webhook integrations
- [ ] Custom domains for widget
- [ ] Multi-language support
