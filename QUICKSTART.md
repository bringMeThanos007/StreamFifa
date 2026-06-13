# Quick Start Guide

Get StreamHub running in 3 minutes!

## Step 1: Install Dependencies

```bash
npm install
```

This installs all required packages:
- Next.js 15
- TypeScript
- Tailwind CSS
- And other dependencies

**Expected time**: 2-3 minutes (depending on internet speed)

## Step 2: Configure Environment Variables

Copy the example file:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and update these values:

```
NEXT_PUBLIC_STREAM_SOURCE=alpha
NEXT_PUBLIC_MATCH_ID=YOUR_MATCH_ID_HERE
```

**Where to get MATCH_ID**:
- Visit https://streamed.pk
- Find a live match
- Extract the match ID from the URL or match details
- Replace `YOUR_MATCH_ID_HERE` with the actual ID

## Step 3: Start Development Server

```bash
npm run dev
```

The server will start at **http://localhost:3000**

**What to expect**:
- Browser automatically opens (or manually open the link)
- Page loads with Navbar and Footer
- Video player appears while fetching stream
- Stream info displays (Language, Quality, Source)

## Troubleshooting

### "Failed to fetch stream after 3 attempts"
- Check if MATCH_ID is valid and currently active
- Verify your internet connection
- Wait a moment and refresh the page

### "No streams available for this match"
- The MATCH_ID might not have a stream
- Try a different MATCH_ID from streamed.pk
- Update `.env.local` with new MATCH_ID
- Restart the dev server

### "Embedding Not Supported"
- Some streams don't allow iframe embedding
- Click the direct link to watch in a new tab
- This is normal for certain stream sources

### Port 3000 Already in Use
```bash
npm run dev -- -p 3001
# or kill the process on port 3000
```

## Common Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## File Structure Quick Reference

```
app/              → Next.js pages and layouts
  ├── page.tsx    → Main page (streams here)
  ├── layout.tsx  → Root layout
  └── globals.css → Global styles

components/       → Reusable components
  ├── Navbar.tsx
  ├── CustomPlayer.tsx
  ├── StreamInfo.tsx
  └── Footer.tsx

lib/              → Utilities and API
  ├── streamed.ts → API integration
  └── types.ts    → TypeScript types

public/           → Static files (images, etc.)
```

## Next Steps

### To Customize:

1. **Change colors** → Edit `tailwind.config.ts`
2. **Change branding** → Edit `components/Navbar.tsx`
3. **Add features** → Create new components in `components/`
4. **Deploy** → Run `npm run build && npm start` or use Vercel

### To Debug:

1. Open browser DevTools (F12)
2. Check Console tab for errors
3. Check Network tab to see API calls
4. Verify `.env.local` values

## Need More Help?

See `README.md` for comprehensive documentation and troubleshooting.

**Ready? Run:**
```bash
npm install && npm run dev
```

Open http://localhost:3000 and enjoy! 🎬
