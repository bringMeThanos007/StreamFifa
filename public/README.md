# Public Assets Folder

Place your logo and other static assets here:
- logo.png - Application logo (referenced in Navbar component)

The Navbar currently uses an SVG icon, but you can replace it with your own image:

```tsx
import Image from 'next/image';

<Image src="/logo.png" alt="StreamHub" width={40} height={40} />
```
