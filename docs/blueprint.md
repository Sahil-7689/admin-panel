# **App Name**: Firebase Admin Dashboard

## Core Features:

- Authentication and Role Management: Secure admin access using Firebase Authentication with email/password and Google sign-in. Enforce admin roles stored in Firestore or as custom claims, with middleware to redirect non-admins to the login page.
- Dashboard KPIs: Display key performance indicators, tracking metrics such as user count, partner statistics, bookings, revenue, and growth trends.
- User Management: List, search, view, and manage user accounts, including the ability to ban/activate users and set roles. Log all actions to auditLogs with actor, action, timestamp, target. Provide search box to allow searching and filtering across all searchable user attributes.
- Data Management (CRUD): Enable CRUD operations for entities like partners, hotels, vehicles, packages, events, and cashbacks. Support bulk import/export, status toggles, and Next.js API routes for privileged admin operations.
- Content Management: Manage banners, featured sections, and FAQs within the application. Suggest content based on latest user trends using a generative AI tool to identify these trends. Incorporate identified trend as suggested content, if it will benefit the user.
- Reporting and Analytics: Export data in CSV/Excel formats and display charts with filtering options. Provide summarized findings to the user that highlights statistically significant information.
- Audit Logging: Maintain a log of all admin actions, including the actor, action, timestamp, and target, for security and accountability.

## Style Guidelines:

- Primary color: Deep blue (#3F51B5) for a professional and trustworthy feel, reflecting the app's administrative purpose.
- Background color: Light gray (#F5F5F5) to provide a clean and neutral backdrop for the content, ensuring readability and focus.
- Accent color: Soft orange (#FFAB40) to highlight important actions and interactive elements, drawing the user's attention to key functions.
- Headline font: 'Space Grotesk' sans-serif for headlines and short amounts of body text. This will be matched with 'Inter' sans-serif for the body.
- Code font: 'Source Code Pro' for displaying code snippets within the admin panel.
- Use a consistent set of icons throughout the dashboard for quick recognition and easy navigation.
- Employ a clear and structured layout with intuitive navigation for efficient task management.
- Incorporate subtle animations and transitions to enhance user experience without being distracting.