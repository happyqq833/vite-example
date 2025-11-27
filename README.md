# React TypeScript Application

Modern, professional React application built with TypeScript, Material-UI, and Vite.

## 🚀 Features

- ⚡️ **Vite** - Lightning fast build tool
- ⚛️ **React 18** - Latest React with TypeScript
- 🎨 **Material-UI** - Professional UI component library
- 🎯 **TypeScript** - Type-safe development
- 🧪 **Vitest** - Fast unit testing
- 🔒 **RBAC** - Role-based access control
- 🌐 **i18n** - Multi-language support
- 📋 **React Hook Form** - Efficient form management
- 🎭 **Code Splitting** - Lazy loading for performance
- 🛡️ **Error Boundary** - Graceful error handling
- 🎨 **TailwindCSS** - Utility-first CSS
- 🔧 **ESLint + Prettier** - Code quality tools
- 🐕 **Husky + lint-staged** - Pre-commit hooks

## 📦 Tech Stack

### Core
- React 18.2 + TypeScript 5.2
- Vite 5.2 (Build tool)
- React Router v7 (Routing)

### UI & Styling
- Material-UI v5 (Component library)
- MUI X Data Grid (Advanced tables)
- Emotion (CSS-in-JS)
- TailwindCSS v4 (Utility CSS)

### Form & Validation
- React Hook Form v7
- Custom form components

### State Management
- React Context API
- Custom hooks with useState/useEffect

### HTTP & API
- Axios (HTTP client)
- Custom interceptors for auth & error handling

### Internationalization
- i18next + react-i18next
- Browser language detection

### Testing
- Vitest (Unit testing)
- React Testing Library
- Coverage reports

### Code Quality
- ESLint + TypeScript ESLint
- Prettier
- Husky (Git hooks)
- lint-staged (Pre-commit formatting)

## 🏗️ Project Structure

```
src/
├── assets/          # Static assets
├── components/      # Reusable components
│   ├── CoreInput/
│   ├── CoreSelect/
│   ├── CoreModal/
│   ├── ErrorBoundary/
│   └── Layout/
├── constants/       # App constants
│   ├── menuUrl.ts
│   ├── rbac.ts
│   └── translates.ts
├── hoc/            # Higher-order components
│   ├── ThemeProvider.tsx
│   └── MessageProvider.tsx
├── hooks/          # Custom React hooks
├── libs/           # Third-party configs
│   └── axiosInstance.ts
├── pages/          # Page components
│   ├── Home/
│   ├── Login/
│   ├── Register/
│   └── ...
├── services/       # API services
├── test/           # Test utilities
├── utils/          # Helper functions
├── App.tsx         # Root component with routes
├── main.tsx        # Entry point
└── i18n.ts         # i18n configuration
```

## 🚦 Getting Started

### Prerequisites
- Node.js >= 18
- npm >= 9

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd do-an-tot-nghiep-frontend
```

2. Install dependencies
```bash
npm install
```

3. Setup environment variables
```bash
cp .env.example .env.development
```

Edit `.env.development` and configure:
```env
VITE_API_URL=http://localhost:8000
VITE_APP_NAME=Your App Name
```

4. Start development server
```bash
npm run dev
```

App will run on `http://localhost:5173`

## 📜 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | TypeScript check + production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run prettier:check` | Check code formatting |
| `npm run prettier:write` | Auto-fix code formatting |
| `npm run test` | Run tests in watch mode |
| `npm run test:ui` | Run tests with UI |
| `npm run test:coverage` | Generate coverage report |
| `npm run analyze` | Analyze bundle size |

## 🧪 Testing

### Run Tests
```bash
npm run test
```

### Run Tests with UI
```bash
npm run test:ui
```

### Generate Coverage Report
```bash
npm run test:coverage
```

### Example Test
```typescript
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { MyComponent } from './MyComponent'

describe('MyComponent', () => {
  it('renders correctly', () => {
    render(<MyComponent />)
    expect(screen.getByText('Hello')).toBeInTheDocument()
  })
})
```

## 🎯 Features In-Depth

### Authentication & Authorization

**Protected Routes**
Routes wrapped in `ProtectedRoutes` require user authentication.

**RBAC (Role-Based Access Control)**
Fine-grained permissions using `RBACRoute`:
```typescript
<Route element={<RBACRoute requiredPermission={permissions.MANAGE_USERS} />}>
  <Route path="/users" element={<UsersPage />} />
</Route>
```

### Error Handling

**Error Boundary**
Catches React runtime errors globally:
```tsx
<ErrorBoundary>
  <App />
</ErrorBoundary>
```

**Axios Interceptors**
- Automatic error message display
- Token refresh on 410 status
- Centralized error handling

### Theme System

**Dark/Light Mode**
Toggle between themes using `ThemeSwitcher` component:
```typescript
const { isDark, setIsDark } = useThemeMode()
```

### Code Splitting

All pages are lazy-loaded for optimal performance:
```typescript
const HomePage = lazy(() => import('@/pages/Home'))
```

### Forms

**React Hook Form Integration**
```tsx
<CoreInput
  control={control}
  name="email"
  rules={{ required: 'Email is required' }}
  label="Email"
/>
```

## 🌍 Internationalization

Supports multiple languages using i18next:

```typescript
const { t } = useTranslation('common')
<h1>{t('welcome')}</h1>
```

Add translations in `public/locales/{lang}/{namespace}.json`

## 🔧 Configuration Files

| File | Purpose |
|------|---------|
| `vite.config.ts` | Vite + Vitest configuration |
| `tsconfig.json` | TypeScript compiler options |
| `.eslintrc.cjs` | ESLint rules |
| `.prettierrc` | Prettier formatting rules |
| `.lintstagedrc.json` | Pre-commit formatting config |
| `.gitignore` | Git ignore patterns |

## 📊 Code Quality

### Pre-commit Hooks
Automatically runs on every commit:
- ESLint (fixes auto-fixable issues)
- Prettier (formats code)

### TypeScript Strict Mode
Enabled for maximum type safety:
```json
{
  "strict": true,
  "noUnusedLocals": true,
  "noUnusedParameters": true
}
```

## 🎨 Styling

### Material-UI Theme
Customize in `src/hoc/ThemeProvider.tsx`:
```typescript
createTheme({
  palette: {
    primary: { main: '#1976d2' },
    secondary: { main: '#dc004e' }
  }
})
```

### TailwindCSS
Utility classes available throughout the app:
```tsx
<div className="flex items-center justify-center">
  Content
</div>
```

## 🔒 Environment Variables

All environment variables must be prefixed with `VITE_`:

```env
VITE_API_URL=http://localhost:8000
VITE_APP_NAME=My App
VITE_ENABLE_DEVTOOLS=true
```

Access in code:
```typescript
const apiUrl = import.meta.env.VITE_API_URL
```

## 📈 Performance Optimization

### Bundle Splitting
Vendors split into chunks:
- `react-vendor` - React core libraries
- `mui-vendor` - Material-UI components
- `form-vendor` - Form libraries
- `i18n-vendor` - Internationalization

### Lazy Loading
All pages lazy-loaded with React.lazy()

### Tree Shaking
Unused code automatically removed in production

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

Output in `dist/` folder

### Preview Production Build
```bash
npm run preview
```

### Deploy to Vercel/Netlify
Simply connect your Git repository - zero config needed!

## 📝 License

MIT

## 👥 Contributors

See Git history for contributors

---

**Built with ❤️ using React + TypeScript + Material-UI**
