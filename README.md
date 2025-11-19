# Form App Documentation

## Project Overview

**Form App** is a Next.js authentication and user onboarding application built with React 19, TypeScript, and Tailwind CSS. It provides a complete flow for user signup, login, and profile management with local storage persistence.

## Tech Stack

- **Framework**: Next.js 16.0.3
- **UI Library**: React 19.2.0
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4 with PostCSS
- **Icons**: Lucide React 0.554.0
- **State Management**: React Context API + useReducer

## Project Structure

```
form-app/
├── app/
│   ├── components/          # Reusable UI components
│   ├── contexts/            # React Context providers
│   ├── hooks/               # Custom React hooks
│   ├── types/               # TypeScript type definitions
│   ├── utils/               # Utility functions
│   ├── login/               # Login page
│   ├── signup/              # Signup page
│   ├── onboarding/          # Multi-step onboarding
│   ├── landing/             # Landing page
│   ├── forgot-password/     # Password reset page
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home/dashboard page
│   └── globals.css          # Global styles
├── public/                  # Static assets
└── package.json             # Dependencies and scripts
```

## Key Features

### Authentication Flow

1. **Landing Page** (`app/landing/page.tsx`) - Entry point with Login/Signup options
2. **Signup** (`app/signup/page.tsx`) - Email & password registration with validation
3. **Onboarding** (`app/onboarding/page.tsx`) - 3-step form for user details (name, age, bio)
4. **Login** (`app/login/page.tsx`) - Credentials-based authentication
5. **Dashboard** (`app/page.tsx`) - User profile display with logout

### Core Components

| Component    | Purpose                   |
| ------------ | ------------------------- |
| `Spinner`    | Loading indicator overlay |
| `BackButton` | Navigation back button    |

### State Management

**AuthContext** (`app/contexts/AuthContext.tsx`) provides:

- `login()` - Authenticate user
- `createUser()` - Register new user
- `logout()` - Clear authentication
- `postSignupData()` / `getSignupData()` - Manage signup flow
- User state and authentication status

### Data Persistence

`useLocalStorageState` hook manages user data storage in browser's localStorage under the key `formapp_session`.

### Type Definitions

`app/types/types.ts` defines:

- `User` - User profile with email, password, firstName, lastName, age, bio
- `AuthContextType` - Context API type signature
- `AuthState` & `AuthAction` - Reducer state management types

## Getting Started

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

### Build & Production

```bash
npm run build
npm start
```

## Scripts

| Script          | Purpose                  |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Build for production     |
| `npm start`     | Run production server    |
| `npm run lint`  | Run ESLint checks        |

## Validation Rules

### Signup/Login

- **Email**: Must match pattern `\S+@\S+\.\S+`
- **Password**: Minimum 6 characters
- **Confirm Password**: Must match password field

### Onboarding

- **First Name**: Required text input
- **Last Name**: Required text input
- **Age**: Required numeric input
- **Bio**: Optional textarea

## User Flow Diagram

```
Landing → Signup → Onboarding (3 steps) → Dashboard
   ↓
Login → Dashboard
   ↓
Logout → Landing
```

## Configuration Files

- **tsconfig.json** - TypeScript compiler options with path aliases (`@/*`)
- **next.config.ts** - Next.js configuration
- **postcss.config.mjs** - PostCSS with Tailwind CSS
- **eslint.config.mjs** - ESLint rules for Next.js and TypeScript

## Notes

- Users are stored in browser localStorage only (not persistent across devices)
- No backend API integration - all logic is client-side
- Forgot password page is a UI template without functional backend
