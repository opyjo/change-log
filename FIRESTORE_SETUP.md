# Firestore Database Setup Guide

## Understanding Firestore Collections

Unlike SQL databases, Firestore collections are **created automatically** when you first write a document to them. You don't need to manually create tables or schemas.

## Collections Used in This App

Your changelog widget SaaS uses three main collections:

### 1. `changelogs`
Stores all changelog entries created by users.

**Document Structure:**
\`\`\`javascript
{
  id: "auto-generated-id",
  userId: "user-firebase-uid",
  title: "New Feature Released",
  description: "We've added dark mode support...",
  type: "feature", // "feature" | "improvement" | "bugfix"
  published: true,
  createdAt: Timestamp,
  updatedAt: Timestamp
}
\`\`\`

### 2. `widgetSettings`
Stores widget customization settings per user (one document per user).

**Document ID:** User's Firebase UID

**Document Structure:**
\`\`\`javascript
{
  position: "bottom-right", // "bottom-right" | "bottom-left" | "top-right" | "top-left"
  primaryColor: "#6366f1",
  title: "What's New",
  updatedAt: Timestamp
}
\`\`\`

### 3. `users` (Optional)
For storing additional user profile information.

**Document ID:** User's Firebase UID

**Document Structure:**
\`\`\`javascript
{
  email: "user@example.com",
  displayName: "John Doe",
  plan: "free", // "free" | "pro" | "enterprise"
  createdAt: Timestamp
}
\`\`\`

## Setting Up Firestore Security Rules

### Step 1: Go to Firebase Console
1. Open your Firebase project at https://console.firebase.google.com
2. Click on **Firestore Database** in the left sidebar
3. Click on the **Rules** tab

### Step 2: Copy the Security Rules
Copy the contents of `firestore.rules` file and paste them into the Firebase Console rules editor.

### Step 3: Publish the Rules
Click the **Publish** button to apply the security rules.

## What These Rules Do

- **Authentication Required**: Users must be logged in to access any data
- **User Isolation**: Users can only read/write their own data
- **Data Protection**: Prevents unauthorized access to other users' changelogs and settings

## Testing Your Database

### 1. Create Your First Changelog
1. Sign up for a new account in your app
2. Go to the Dashboard
3. Click "Create Changelog"
4. Fill in the details and save

### 2. Check Firebase Console
1. Go to Firestore Database in Firebase Console
2. You should now see the `changelogs` collection
3. Click on it to see your first document

### 3. Customize Widget Settings
1. Go to Widget Settings page
2. Change the color, position, or title
3. Click "Save Settings"
4. Check Firebase Console - you'll see the `widgetSettings` collection

## Firestore Indexes

Firestore may require composite indexes for complex queries. If you see an error in the console with an index creation link, simply click it to auto-generate the required index.

### Common Indexes Needed

For the changelogs collection, you might need:
- `userId` (Ascending) + `createdAt` (Descending)
- `userId` (Ascending) + `published` (Ascending) + `createdAt` (Descending)

Firebase will provide direct links to create these when needed.

## Data Migration (Optional)

If you want to seed your database with sample data for testing:

\`\`\`javascript
// Run this in your browser console while logged in
const sampleChangelogs = [
  {
    title: "Dark Mode Support",
    description: "We've added full dark mode support across the entire application.",
    type: "feature",
    published: true
  },
  {
    title: "Performance Improvements",
    description: "Reduced load times by 40% through code optimization.",
    type: "improvement",
    published: true
  },
  {
    title: "Fixed Login Issue",
    description: "Resolved an issue where some users couldn't log in.",
    type: "bugfix",
    published: true
  }
];

// This would need to be run through your app's createChangelog function
\`\`\`

## Monitoring Usage

### Check Your Firestore Usage
1. Go to Firebase Console > Firestore Database
2. Click on the **Usage** tab
3. Monitor reads, writes, and storage

### Free Tier Limits
- **Stored data**: 1 GiB
- **Document reads**: 50,000 per day
- **Document writes**: 20,000 per day
- **Document deletes**: 20,000 per day

## Troubleshooting

### "Missing or insufficient permissions" Error
- Make sure you've published the security rules
- Verify the user is logged in
- Check that the userId matches the authenticated user

### Collections Not Appearing
- Collections only appear after the first document is created
- Try creating a changelog entry first
- Refresh the Firebase Console

### Data Not Saving
- Check browser console for errors
- Verify Firebase environment variables are correct
- Ensure Firestore is enabled in your Firebase project

## Next Steps

1. ✅ Set up security rules (copy from `firestore.rules`)
2. ✅ Test creating a changelog entry
3. ✅ Verify data appears in Firebase Console
4. ✅ Test widget settings persistence
5. ✅ Monitor usage in Firebase Console

Your Firestore database is now ready to use! Collections will be created automatically as you use the app.
