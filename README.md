# WLD Studio - React TypeScript Application

A comprehensive web application built with React, TypeScript, and Vite, featuring AI-powered content generation using Google Gemini API, user authentication, and modern UI components.

## Features

- **AI-Powered Content Generation** - Integrated with Google Gemini API for intelligent content creation
- **User Authentication System** - Secure login/logout with session management
- **Modern UI/UX** - Built with Tailwind CSS and React components
- **Responsive Design** - Works seamlessly across desktop and mobile devices
- **TypeScript Support** - Full type safety throughout the application
- **Real-time Data Visualization** - Interactive charts and analytics
- **Search Functionality** - Advanced search with filtering capabilities
- **User Profile Management** - Personal dashboard and settings

## Prerequisites

Before running this application, ensure you have:

- **Node.js** (v18.0.0 or higher) - [Download from nodejs.org](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Google Gemini API Key** - [Get yours from Google AI Studio](https://makersuite.google.com/app/apikey)

## Installation & Setup

### Step 1: Clone or Download the Project

If you haven't already, navigate to your project directory:
```bash
cd c:\Users\bhatt\OneDrive\Desktop\wld-studio
```

### Step 2: Install Dependencies

Install all required packages:
```bash
npm install
```

This will install:
- `react` & `react-dom` - Core React libraries
- `@google/genai` - Google Gemini AI integration
- `react-router-dom` - Client-side routing
- `lucide-react` - Beautiful icons
- `recharts` - Data visualization charts
- `tailwindcss` - Utility-first CSS framework
- `vite` - Fast build tool and dev server

### Step 3: Configure Environment Variables

Create a `.env` file in the root directory:

```bash
echo VITE_API_KEY=your_google_gemini_api_key_here > .env
```

**Important:** Replace `your_google_gemini_api_key_here` with your actual Google Gemini API key.

To get your API key:
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key and paste it in your `.env` file

### Step 4: Start the Development Server

Run the development server:
```bash
npm run dev
```

The application will start on `http://localhost:5173` (or the next available port if 5173 is in use).

## Testing Credentials

### Demo User Account

Use these credentials to test the application:

- **Email:** `demo@wld.studio`
- **Password:** `password`

### How to Log In

1. Open your browser and navigate to the local server URL (e.g., `http://localhost:5175`)
2. You'll see the login screen
3. Enter the demo credentials:
   - Email: `demo@wld.studio`
   - Password: `password`
4. Click "Sign In" to access the full application

### Testing Different Features

Once logged in, you can test:

- **Home Dashboard** - View main dashboard with analytics
- **Search Page** - Test search functionality with filters
- **Profile Page** - View and edit user profile
- **Resources Page** - Access learning materials
- **Reviews Page** - View and manage reviews
- **About Page** - Application information

## Testing the AI Features

To test the Google Gemini integration:

1. Ensure your API key is correctly set in the `.env` file
2. Log in with the demo credentials
3. Navigate to features that use AI (look for AI-powered content generation)
4. The application will automatically use your configured API key

**Note:** If AI features aren't working, check the browser console for any API-related errors.

## Build for Production

To create a production build:

```bash
npm run build
```

This creates a `dist` folder with optimized files ready for deployment.

### Deploy with XAMPP

If you want to run the built application with XAMPP:

1. Build the project: `npm run build`
2. Copy the contents of the `dist` folder
3. Paste into your XAMPP `htdocs` folder (e.g., `C:\xampp\htdocs\wld-studio`)
4. Access via `http://localhost/wld-studio`

## Project Structure

```
wld-studio/
├── components/          # Reusable UI components
│   ├── Layout.tsx      # Main layout wrapper
│   └── WldScoreChart.tsx # Analytics chart component
├── pages/              # Page components
│   ├── About.tsx       # About page
│   ├── Auth.tsx        # Login/Register page
│   ├── Home.tsx        # Dashboard home
│   ├── Profile.tsx     # User profile
│   ├── Resources.tsx   # Learning resources
│   ├── Reviews.tsx     # Reviews management
│   └── Search.tsx      # Search functionality
├── services/           # API and utility services
│   └── geminiService.ts # Google Gemini AI integration
├── App.tsx             # Main application component
├── UserContext.tsx     # User authentication context
├── types.ts            # TypeScript type definitions
├── index.tsx           # Application entry point
├── index.html          # HTML template
├── package.json        # Dependencies and scripts
├── tsconfig.json       # TypeScript configuration
├── vite.config.ts      # Vite build configuration
├── tailwind.config.js  # Tailwind CSS configuration
└── .env                # Environment variables (you create this)
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality

## Troubleshooting

### Common Issues

**1. "npm: command not found"**
- Ensure Node.js is installed: `node --version`
- If not installed, download from [nodejs.org](https://nodejs.org/)

**2. "API Key not found" error**
- Verify your `.env` file exists in the root directory
- Check that the key is correctly formatted: `VITE_API_KEY=your_actual_key`
- Restart the development server after adding the key

**3. Port already in use**
- The application will automatically try the next available port (5174, 5175, etc.)
- Check the terminal output for the actual running port

**4. Login not working**
- Use the exact demo credentials (case-sensitive)
- Clear browser localStorage if issues persist: `localStorage.clear()` in browser console

**5. Blank page or errors**
- Check browser console for JavaScript errors
- Ensure all dependencies are installed: `npm install`
- Try clearing browser cache and hard refresh: Ctrl+Shift+R

### Getting Help

If you encounter issues:

1. Check the browser console for error messages
2. Verify your API key is valid and has quota remaining
3. Ensure all dependencies are properly installed
4. Try restarting the development server

## Security Notes

- Never commit your `.env` file with real API keys to version control
- The demo account is for testing purposes only
- In production, implement proper user authentication and validation
- Keep your Google Gemini API key secure and don't share it publicly

---
