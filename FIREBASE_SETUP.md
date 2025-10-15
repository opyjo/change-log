# Firebase Setup Guide

This guide will help you connect Firebase to your Changelog Widget SaaS application.

## Prerequisites

- A Firebase account (create one at [firebase.google.com](https://firebase.google.com))
- Node.js and npm installed

## Step 1: Create a Firebase Project

1. Go to the [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or "Create a project"
3. Enter a project name (e.g., "changelog-widget-saas")
4. Follow the setup wizard (you can disable Google Analytics if not needed)
5. Click "Create project"

## Step 2: Register Your Web App

1. In your Firebase project dashboard, click the **Web icon** (`</>`) to add a web app
2. Enter an app nickname (e.g., "Changelog Widget Web")
3. Check "Also set up Firebase Hosting" if you want to deploy to Firebase (optional)
4. Click "Register app"
5. Copy the Firebase configuration object - you'll need these values

## Step 3: Enable Authentication

1. In the Firebase Console, go to **Build** → **Authentication**
2. Click "Get started"
3. Enable the following sign-in methods:
   - **Email/Password**: Click on it, toggle "Enable", and save
   - **Google**: Click on it, toggle "Enable", enter your project support email, and save
   - **GitHub**: Click on it, toggle "Enable", and follow the instructions to set up GitHub OAuth

### GitHub OAuth Setup (Optional)

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click "New OAuth App"
3. Fill in the details:
   - Application name: "Changelog Widget"
   - Homepage URL: Your app URL (e.g., `http://localhost:3000` for development)
   - Authorization callback URL: Copy from Firebase (looks like `https://your-project.firebaseapp.com/__/auth/handler`)
4. Click "Register application"
5. Copy the Client ID and Client Secret
6. Paste them into Firebase GitHub authentication settings

## Step 4: Set Up Firestore Database

1. In the Firebase Console, go to **Build** → **Firestore Database**
2. Click "Create database"
3. Choose **Start in production mode** (we'll set up rules next)
4. Select a Cloud Firestore location (choose one closest to your users)
5. Click "Enable"

### Set Up Firestore Security Rules

1. Go to the **Rules** tab in Firestore
2. Replace the default rules with the following:

\`\`\`javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection - users can only read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Changelogs collection - users can only access their own changelogs
    match /changelogs/{changelogId} {
      allow read, write: if request.auth != null && 
                           resource.data.userId == request.auth.uid;
      allow create: if request.auth != null && 
                      request.resource.data.userId == request.auth.uid;
    }
    
    // Widget settings - users can only access their own settings
    match /widgetSettings/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
\`\`\`

3. Click "Publish"

## Step 5: Configure Environment Variables

Create a `.env.local` file in the root of your project and add your Firebase configuration:

\`\`\`env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
\`\`\`

**Important:** Replace the placeholder values with your actual Firebase configuration values from Step 2.

## Step 6: Install Firebase Dependencies

The Firebase packages are already included in the project. If you need to reinstall them:

\`\`\`bash
npm install firebase
\`\`\`

## Step 7: Test Your Setup

1. Start your development server:
\`\`\`bash
npm run dev
\`\`\`

2. Navigate to `http://localhost:3000/signup`
3. Try creating an account with email/password
4. Check the Firebase Console:
   - **Authentication** → **Users** should show your new user
   - **Firestore Database** → **Data** should show a new document in the `users` collection

## Step 8: Test Changelog Creation

1. Log in to your account
2. Go to the Dashboard
3. Click "New Entry" to create a changelog entry
4. Check Firestore Database - you should see a new document in the `changelogs` collection

## Firestore Data Structure

Your Firestore database will have the following collections:

### `users` Collection
\`\`\`javascript
{
  uid: "user_id",
  email: "user@example.com",
  displayName: "User Name",
  createdAt: "2024-01-01T00:00:00.000Z",
  plan: "free"
}
\`\`\`

### `changelogs` Collection
\`\`\`javascript
{
  userId: "user_id",
  title: "New Feature",
  description: "Description of the feature",
  type: "feature", // "feature" | "improvement" | "bugfix" | "security"
  published: true,
  createdAt: "2024-01-01T00:00:00.000Z",
  updatedAt: "2024-01-01T00:00:00.000Z"
}
\`\`\`

### `widgetSettings` Collection
\`\`\`javascript
{
  position: "bottom-right", // "bottom-right" | "bottom-left" | "top-right" | "top-left"
  primaryColor: "#3b82f6",
  title: "What's New",
  updatedAt: "2024-01-01T00:00:00.000Z"
}
\`\`\`

## Troubleshooting

### Authentication Errors

- **"Firebase: Error (auth/invalid-api-key)"**: Check that your API key in `.env.local` is correct
- **"Firebase: Error (auth/unauthorized-domain)"**: Add your domain to authorized domains in Firebase Console → Authentication → Settings → Authorized domains

### Firestore Permission Errors

- **"Missing or insufficient permissions"**: Check your Firestore security rules
- Make sure you're logged in when trying to access data
- Verify that the `userId` field matches the authenticated user's ID

### Environment Variables Not Loading

- Make sure your `.env.local` file is in the root directory
- Restart your development server after adding environment variables
- Verify all variable names start with `NEXT_PUBLIC_`

## Production Deployment

When deploying to production:

1. Add your production domain to Firebase Authentication authorized domains
2. Update your environment variables in your hosting platform (Vercel, Netlify, etc.)
3. Consider upgrading to Firebase Blaze plan for production usage
4. Set up Firebase App Check for additional security

## Additional Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firebase Authentication Guide](https://firebase.google.com/docs/auth)
- [Firestore Documentation](https://firebase.google.com/docs/firestore)
- [Next.js Environment Variables](https://nextjs.org/docs/basic-features/environment-variables)

## Support

If you encounter any issues, please check:
1. Firebase Console for error messages
2. Browser console for client-side errors
3. Firestore security rules are correctly configured
4. Environment variables are properly set
