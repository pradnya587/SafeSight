# SafeSight Authentication Guide

## Overview

SafeSight includes a complete role-based authentication system with three user roles:
- **Citizen** - Report sightings and help find missing persons
- **Family Member** - Register missing loved ones and manage their cases
- **Admin** - Manage cases, verify reports, and oversee the platform

## Getting Started

### Demo Accounts

The system includes pre-configured demo accounts for testing:

| Role | Email | Password |
|------|-------|----------|
| Citizen | citizen@example.com | password123 |
| Family | family@example.com | password123 |
| Admin | admin@example.com | password123 |

### Login
- Navigate to `/login` or click "Sign In" in the navbar
- Use demo credentials or create a new account
- After login, you'll be redirected to `/dashboard`

### Signup
- Navigate to `/signup` or click "Sign Up" in the navbar
- Select your role (Citizen, Family, or Admin)
- Enter your details and create an account
- You'll be automatically logged in and redirected to dashboard

## Authentication System Architecture

### Core Files

1. **`lib/auth-context.tsx`** - Main auth context
   - Manages user state globally
   - Handles login/signup/logout
   - Provides `useAuth()` hook for components

2. **`components/protected-route.tsx`** - Route protection
   - Wraps protected pages
   - Redirects to login if not authenticated
   - Can restrict by role

3. **`components/navbar.tsx`** - Navigation with auth
   - Shows auth/sign-in buttons for unauthenticated users
   - Shows user menu with profile/logout for authenticated users

### Protected Pages

The following pages require authentication:
- `/dashboard` - Dashboard
- `/register` - Register missing person
- `/report` - Report found person
- `/map` - Interactive map
- `/match-results` - AI match results
- `/cases/[id]` - Case details
- `/profile` - User profile

### User Data Structure

```typescript
interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: UserRole; // 'citizen' | 'family' | 'admin'
  avatar?: string;
}
```

## Usage Examples

### Using the Auth Hook

```tsx
'use client';

import { useAuth } from '@/lib/auth-context';

export default function MyComponent() {
  const { user, logout, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <div>Please log in</div>;
  }

  return (
    <div>
      Welcome, {user?.name}!
      <button onClick={logout}>Sign Out</button>
    </div>
  );
}
```

### Protecting a Route

```tsx
'use client';

import { ProtectedRoute } from '@/components/protected-route';

function MyPageContent() {
  return <div>This is protected content</div>;
}

export default function MyPage() {
  return (
    <ProtectedRoute>
      <MyPageContent />
    </ProtectedRoute>
  );
}
```

### Role-Based Access

```tsx
// Restrict page to specific roles
export default function AdminPage() {
  return (
    <ProtectedRoute allowedRoles={['admin']}>
      <AdminContent />
    </ProtectedRoute>
  );
}
```

## Data Storage

Currently, user data is stored in browser localStorage for demo purposes:
- Key: `safesight_user`
- Format: JSON string of AuthUser object

**Note:** This is suitable for demo/development. For production, integrate with:
- Supabase Auth
- Firebase Auth
- NextAuth.js
- Custom backend with JWT tokens

## Customization

### Adding More Roles

1. Update `UserRole` type in `lib/auth-context.tsx`:
```typescript
export type UserRole = 'citizen' | 'family' | 'admin' | 'newrole';
```

2. Add demo account in auth-context login method

3. Use role restrictions in ProtectedRoute:
```tsx
<ProtectedRoute allowedRoles={['newrole']}>
  <Content />
</ProtectedRoute>
```

### Modifying Login Logic

Edit the `login` function in `lib/auth-context.tsx` to:
- Call your backend API instead of mock data
- Implement real password validation
- Store and manage JWT tokens

### Persisting Data to Database

When ready for production:
1. Set up Supabase/database
2. Replace localStorage with API calls
3. Implement secure token management
4. Add password hashing (bcrypt)
5. Implement session management

## Security Notes

**Current Implementation (Development):**
- Uses localStorage (not secure for sensitive data)
- No real password hashing
- Demo credentials hardcoded
- For development/demo only

**Production Recommendations:**
- Use HTTPS only
- Implement secure session management
- Use HTTP-only cookies for tokens
- Never store passwords in localStorage
- Implement rate limiting on auth endpoints
- Add CSRF protection
- Use strong password requirements
- Implement 2FA/MFA
- Add audit logging for auth events

## Troubleshooting

### User stays logged in after refresh
- Expected behavior - data stored in localStorage
- Clear localStorage to log out: `localStorage.removeItem('safesight_user')`

### "Page not found" after login
- Check that ProtectedRoute is properly wrapping the component
- Verify useAuth() is available (component must be in AuthProvider)

### Role-based access denied
- Verify allowedRoles array includes the user's role
- Check user role in browser DevTools: `JSON.parse(localStorage.getItem('safesight_user'))`

## Next Steps for Production

1. **Connect to Supabase/Database**
   - Set up database with users table
   - Add role/permissions table

2. **Implement Backend Auth**
   - Replace mock login with API call
   - Implement secure password hashing
   - Generate JWT tokens

3. **Add Email Verification**
   - Send verification emails on signup
   - Confirm email before full access

4. **Implement Permissions**
   - Create permission levels per role
   - Restrict features based on permissions
   - Add audit logging

5. **Add Session Management**
   - Implement token refresh logic
   - Set expiration times
   - Handle token revocation

For production deployment, consider using:
- **Supabase Auth** - Built-in auth with row-level security
- **Firebase Auth** - Google's managed authentication
- **NextAuth.js** - Open-source solution for Next.js
