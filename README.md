# StreamHub - Sports Streaming Application

A modern, production-ready sports streaming web application built with **Next.js 15**, **TypeScript**, and **Tailwind CSS**.

## Features

- 🎬 **Live Stream Player** - Responsive video player with fullscreen support
- 🎯 **Streamed API Integration** - Automatic stream fetching and parsing
- 🌙 **Dark Theme** - Modern glassmorphic design inspired by streaming platforms
- 📱 **Fully Responsive** - Works seamlessly on mobile, tablet, and desktop
- ⚡ **Production Ready** - TypeScript, error handling, retry logic, and proper type definitions
- 🛡️ **Secure** - Server-side environment variable handling
- 🎨 **Modern UI** - Tailwind CSS with custom animations and gradients

## Project Structure

```
├── app/
│   ├── globals.css          # Global Tailwind styles
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Home page
├── components/
│   ├── Navbar.tsx           # Navigation bar
│   ├── CustomPlayer.tsx     # Video player component
│   ├── StreamInfo.tsx       # Stream information panel
│   └── Footer.tsx           # Footer component
├── lib/
│   ├── streamed.ts          # Streamed API integration
│   └── types.ts             # TypeScript interfaces
├── public/
│   └── logo.png             # Application logo (add your own)
├── .env.local.example       # Example environment variables
├── package.json             # Project dependencies
├── tailwind.config.ts       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
└── next.config.js           # Next.js configuration
```

## Prerequisites

- **Node.js** 18+ or 20+
- **npm** or **yarn** or **pnpm**

## Installation

1. **Clone or Extract the Project**

```bash
cd sports-streaming-app
```

2. **Install Dependencies**

```bash
npm install
```

3. **Configure Environment Variables**

Copy `.env.local.example` to `.env.local` and fill in your values:

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

```
# Streamed API Configuration
NEXT_PUBLIC_STREAM_SOURCE=alpha
NEXT_PUBLIC_MATCH_ID=123456
```

### Environment Variables Explained

- **NEXT_PUBLIC_STREAM_SOURCE**: The stream source (default: `alpha`)
  - This value is used in the API request to `https://streamed.pk/api/stream/{source}/{matchId}`

- **NEXT_PUBLIC_MATCH_ID**: The match ID to stream
  - This identifies which match's stream to fetch
  - Example: `123456`
  - Update this value to fetch different matches

### Finding Your Match ID

To find a valid `MATCH_ID`, you can:
1. Browse the Streamed website
2. Extract the match ID from their URLs
3. Contact the service provider for available match IDs

## Running the Application

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The page will automatically reload when you make changes.

### Production Build

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## How It Works

### 1. **Stream Fetching**

On application load:

1. Environment variables (`STREAM_SOURCE` and `MATCH_ID`) are read
2. A GET request is made to: `https://streamed.pk/api/stream/{STREAM_SOURCE}/{MATCH_ID}`
3. The API response (array of streams) is parsed
4. The first available stream is selected
5. Stream metadata is extracted:
   - `embedUrl` - The iframe embed URL
   - `language` - Stream language
   - `hd` - HD/SD quality indicator
   - `source` - Stream provider name

### 2. **Error Handling**

The application gracefully handles:

- ✅ Invalid or missing `MATCH_ID`
- ✅ Empty stream arrays
- ✅ API timeouts (10 seconds)
- ✅ Network errors with retry logic (3 attempts)
- ✅ Iframe embedding failures with user-friendly messages

### 3. **UI Components**

#### Navbar
- Fixed at the top with dark theme
- Displays logo and branding ("Only For Samarpan Boyzz")
- Live indicator badge

#### CustomPlayer
- Responsive 16:9 aspect ratio
- Loading skeleton with spinner
- Error state with retry button
- Fullscreen button
- Stream status indicator (LIVE badge)
- Graceful handling if embed URL is blocked

#### StreamInfo
- Displays stream language
- Shows quality badge (HD/SD)
- Lists the stream source

#### Footer
- Copyright information
- Attribution

## API Integration Details

### Request

```
GET https://streamed.pk/api/stream/alpha/123456
```

### Response Format

The API returns an array (or object containing arrays) of stream objects:

```json
{
  "streamUrl": [
    {
      "id": "stream-123",
      "streamNo": 1,
      "language": "English",
      "hd": true,
      "embedUrl": "https://example.com/embed/abc123",
      "source": "StreamProvider"
    }
  ]
}
```

### Response Parsing

- The response is parsed as an array
- The **first available stream** is automatically selected
- Required fields: `id`, `embedUrl`, `language`, `hd`, `source`, `streamNo`

## Troubleshooting

### Stream Not Loading

**Problem**: "No streams available for this match"

**Solutions**:
- Verify `MATCH_ID` is correct and currently active
- Check if the match has started on the Streamed platform
- Update `.env.local` with a different `MATCH_ID`

### "Stream Source Does Not Allow Embedding"

**Problem**: Iframe embedding fails

**Solutions**:
- Some streaming services block iframe embedding for security
- The app shows a direct link to the stream
- Click "open it directly" to watch in a new tab

### Timeout Errors

**Problem**: API request takes too long

**Solutions**:
- Check your internet connection
- The app automatically retries 3 times
- Wait a few seconds and refresh the page
- Check if https://streamed.pk is accessible

### Environment Variables Not Working

**Problem**: Variables show as `undefined`

**Solutions**:
- Make sure you've created `.env.local` (not `.env.local.example`)
- Restart the development server (`npm run dev`)
- Check that the file is in the project root directory
- For `NEXT_PUBLIC_*` variables, rebuild the app

## Performance Tips

- The app uses **TypeScript** for type safety
- **Tailwind CSS** is optimized for production
- Images and styles are automatically optimized by Next.js
- Retry logic prevents temporary failures

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript 5.3+
- **Styling**: Tailwind CSS 3.4+
- **Runtime**: Node.js 18+

## Customization

### Change Logo

Replace the logo URL in `components/Navbar.tsx`:

```tsx
<svg className="w-6 h-6 text-white" /* ... */ />
```

Or add a real image:

```tsx
import Image from 'next/image';

<Image src="/logo.png" alt="Logo" width={40} height={40} />
```

### Change Branding

Edit the title in `components/Navbar.tsx`:

```tsx
<h1 className="text-xl font-bold ...">Your Title</h1>
```

### Modify Colors

Update `tailwind.config.ts` color theme.

### Add More Features

The modular component structure makes it easy to add:
- Chat functionality
- Multiple stream support
- Playlist management
- User authentication
- Stream quality selector

## API Reference

### `getStream(streamSource, matchId)`

Fetches stream data from the Streamed API.

**Parameters**:
- `streamSource` (string) - Stream source identifier
- `matchId` (string) - Match ID

**Returns**:
```typescript
{
  success: boolean;
  stream?: Stream;
  error?: string;
}
```

**Features**:
- Automatic retries (3 attempts)
- 10-second timeout
- Full validation
- Meaningful error messages

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Other Platforms

```bash
npm run build
npm start
```

Make sure to set environment variables in your hosting platform.

## License

MIT License - Feel free to use this project for personal or commercial purposes.

## Support

For issues or questions:
1. Check the troubleshooting section
2. Verify environment variables are set
3. Check browser console for error messages
4. Ensure the Streamed API is accessible

## Credits

Built with ❤️ for Samarpan Boyzz

---

**Ready to stream?** Run `npm install && npm run dev` and open http://localhost:3000! 🎬
