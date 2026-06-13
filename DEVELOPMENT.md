# Development Guide - Extending StreamHub

This guide explains how to customize and extend StreamHub with new features.

## Adding New Components

### 1. Create a New Component

Create `components/StreamStats.tsx`:

```tsx
'use client';

import { Stream } from '@/lib/types';

interface StreamStatsProps {
  stream: Stream | null;
}

export const StreamStats = ({ stream }: StreamStatsProps) => {
  if (!stream) return null;

  return (
    <div className="bg-dark-800 rounded-lg p-4 border border-dark-700">
      <h3 className="text-white font-bold mb-3">Stream Stats</h3>
      <p className="text-dark-400">Stream ID: {stream.id}</p>
      <p className="text-dark-400">Quality: {stream.hd ? 'HD' : 'SD'}</p>
    </div>
  );
};
```

### 2. Import and Use

In `app/page.tsx`:

```tsx
import { StreamStats } from '@/components/StreamStats';

export default function Home() {
  // ... existing code ...

  return (
    <div>
      {/* ... other components ... */}
      <StreamStats stream={stream} />
    </div>
  );
}
```

## Modifying Styles

### Using Tailwind Classes

All components use Tailwind CSS utility classes:

```tsx
<button className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded">
  Click me
</button>
```

### Custom Theme Colors

Edit `tailwind.config.ts`:

```typescript
export default {
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          500: '#0ea5e9',
          900: '#0c2d4d',
        },
      },
    },
  },
};
```

Use custom color:

```tsx
<div className="bg-brand-900">Custom color</div>
```

### Custom CSS

Add to `app/globals.css`:

```css
.custom-gradient {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

@keyframes glow {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.animate-glow {
  animation: glow 2s ease-in-out infinite;
}
```

Use in components:

```tsx
<div className="custom-gradient animate-glow">Glowing effect</div>
```

## Adding New Pages

### Create Page Structure

```
app/
├── page.tsx              # Home (/)
├── about/
│   └── page.tsx          # About page (/about)
└── matches/
    └── [id]/
        └── page.tsx      # Match detail (/matches/123)
```

### Example: Create About Page

Create `app/about/page.tsx`:

```tsx
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-dark-950">
      <Navbar />
      
      <main className="flex-grow pt-20 px-4">
        <div className="max-w-4xl mx-auto py-12">
          <h1 className="text-4xl font-bold text-white mb-6">About StreamHub</h1>
          <p className="text-dark-400 mb-4">
            StreamHub is a modern sports streaming platform...
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
```

### Add Navigation Link

Update `components/Navbar.tsx`:

```tsx
<div className="flex items-center space-x-6">
  <a href="/" className="text-dark-400 hover:text-white">Home</a>
  <a href="/about" className="text-dark-400 hover:text-white">About</a>
</div>
```

## Working with Environment Variables

### Add New Variable

1. Add to `.env.local`:
```
NEXT_PUBLIC_FEATURE_FLAG=true
NEXT_PUBLIC_API_KEY=abc123
```

2. Use in component:
```tsx
const apiKey = process.env.NEXT_PUBLIC_API_KEY;
```

### Conditional Features

```tsx
{process.env.NEXT_PUBLIC_FEATURE_FLAG === 'true' && (
  <div>Feature content</div>
)}
```

## Extending API Integration

### Add New API Function

Create `lib/different-api.ts`:

```typescript
interface Data {
  id: string;
  title: string;
}

export async function fetchData(): Promise<Data | null> {
  try {
    const response = await fetch('https://api.example.com/data');
    if (!response.ok) throw new Error('Failed to fetch');
    return response.json();
  } catch (error) {
    console.error('API error:', error);
    return null;
  }
}
```

### Use in Component

```tsx
'use client';

import { useEffect, useState } from 'react';
import { fetchData } from '@/lib/different-api';

export function DataComponent() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchData().then(setData);
  }, []);

  return <div>{data?.title}</div>;
}
```

## Adding Interactive Features

### Add Sidebar Navigation

Create `components/Sidebar.tsx`:

```tsx
'use client';

import { useState } from 'react';

export const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed left-0 top-20 h-screen w-64 bg-dark-900 border-r border-dark-700">
      <nav className="p-4 space-y-2">
        <button className="w-full text-left px-4 py-2 hover:bg-dark-800 rounded">
          Dashboard
        </button>
        <button className="w-full text-left px-4 py-2 hover:bg-dark-800 rounded">
          Matches
        </button>
        <button className="w-full text-left px-4 py-2 hover:bg-dark-800 rounded">
          Settings
        </button>
      </nav>
    </div>
  );
};
```

### Add Modal Component

Create `components/Modal.tsx`:

```tsx
'use client';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const Modal = ({ isOpen, onClose, title, children }: ModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-dark-900 rounded-lg p-6 max-w-md w-full mx-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">{title}</h2>
          <button onClick={onClose} className="text-dark-400 hover:text-white">
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};
```

### Use Modal

```tsx
'use client';

import { useState } from 'react';
import { Modal } from '@/components/Modal';

export function ModalDemo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Open Modal</button>
      <Modal 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)}
        title="Settings"
      >
        <p>Modal content here</p>
      </Modal>
    </>
  );
}
```

## Handling Forms

### Create Form Component

Create `components/FilterForm.tsx`:

```tsx
'use client';

import { FormEvent } from 'react';

interface FilterFormProps {
  onSubmit: (language: string, quality: string) => void;
}

export const FilterForm = ({ onSubmit }: FilterFormProps) => {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    onSubmit(
      formData.get('language') as string,
      formData.get('quality') as string
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2">Language</label>
        <select 
          name="language"
          className="w-full bg-dark-800 border border-dark-700 rounded px-3 py-2 text-white"
        >
          <option>English</option>
          <option>Hindi</option>
          <option>Urdu</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Quality</label>
        <select 
          name="quality"
          className="w-full bg-dark-800 border border-dark-700 rounded px-3 py-2 text-white"
        >
          <option>HD</option>
          <option>SD</option>
        </select>
      </div>

      <button 
        type="submit"
        className="w-full bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded font-medium"
      >
        Apply Filters
      </button>
    </form>
  );
};
```

## Using State Management

### Simple Context API

Create `lib/context.ts`:

```typescript
import { createContext } from 'react';

export interface AppContextType {
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);
```

Create `components/Provider.tsx`:

```tsx
'use client';

import { useState } from 'react';
import { AppContext } from '@/lib/context';

export function Provider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  return (
    <AppContext.Provider value={{ theme, setTheme }}>
      {children}
    </AppContext.Provider>
  );
}
```

Use context:

```tsx
'use client';

import { useContext } from 'react';
import { AppContext } from '@/lib/context';

export function ThemeSwitcher() {
  const context = useContext(AppContext);
  if (!context) return null;

  return (
    <button onClick={() => context.setTheme(context.theme === 'dark' ? 'light' : 'dark')}>
      Current: {context.theme}
    </button>
  );
}
```

## TypeScript Tips

### Typing Props

```tsx
interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
}

export function Button({ 
  children, 
  onClick, 
  variant = 'primary',
  disabled = false,
}: ButtonProps) {
  return (
    <button 
      onClick={onClick}
      disabled={disabled}
      className={variant === 'primary' ? 'bg-blue-500' : 'bg-gray-500'}
    >
      {children}
    </button>
  );
}
```

### Generic Types

```tsx
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

async function fetchData<T>(url: string): Promise<ApiResponse<T>> {
  // Implementation
  return { success: true, data: undefined };
}
```

## Testing

### Simple Test Example

Create `__tests__/component.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react';
import { CustomPlayer } from '@/components/CustomPlayer';

describe('CustomPlayer', () => {
  it('shows loading state', () => {
    render(
      <CustomPlayer 
        stream={null} 
        loading={true} 
        error={null} 
      />
    );
    expect(screen.getByText(/loading stream/i)).toBeInTheDocument();
  });
});
```

Install testing libraries:

```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom jest
```

## Performance Tips

### Image Optimization

```tsx
import Image from 'next/image';

<Image 
  src="/stream-cover.jpg" 
  alt="Stream"
  width={1920}
  height={1080}
  priority
/>
```

### Code Splitting

```tsx
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('@/components/Heavy'), {
  loading: () => <div>Loading...</div>,
});
```

### Memoization

```tsx
import { memo } from 'react';

const StreamCard = memo(({ stream }: { stream: Stream }) => {
  return <div>{stream.language}</div>;
});
```

## Deployment Tips

### Build Analysis

```bash
npm install --save-dev @next/bundle-analyzer
```

Update `next.config.js`:

```javascript
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

export default withBundleAnalyzer({});
```

Run:

```bash
ANALYZE=true npm run build
```

### Vercel Deployment

```bash
npm install -g vercel
vercel
```

Set environment variables in Vercel dashboard:
- `NEXT_PUBLIC_STREAM_SOURCE`
- `NEXT_PUBLIC_MATCH_ID`

---

**Happy coding!** 🚀
