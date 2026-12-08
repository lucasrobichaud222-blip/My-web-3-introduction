# Useless Club room

Drop the `useless-club` folder into your Next.js app (e.g. `src/components/useless-club`).

## 1. Theme + fonts
In your global CSS (e.g. `app/globals.css`):
```css
@import "tailwindcss";
@import "../components/useless-club/theme.css";
```
In `app/layout.tsx`:
```tsx
import { Press_Start_2P, VT323 } from "next/font/google";
const title = Press_Start_2P({ weight: "400", subsets: ["latin"], variable: "--font-press-start" });
const pixel = VT323({ weight: "400", subsets: ["latin"], variable: "--font-vt323" });
// <html className={`${title.variable} ${pixel.variable}`}> ... <body className="bg-night">
```

## 2. Use it
```tsx
import { ClubRoom } from "@/components/useless-club/room/ClubRoom";
<ClubRoom notes={notes} onPostNote={post} address={addr} balance={bal} onDisconnect={bye} />
```
`demo/ClubRoomDemo.tsx` shows it with fake data. Delete `demo/` when you connect real data.

## 3. Add a new object
1. Draw it in `art/objects/` (an SVG, 16 pixels per tile).
2. Write its panel in `panels/`.
3. Add one entry to `config/roomObjects.tsx`. Nothing else changes.

Decorations (non-clickable) live in `config/roomDecor.tsx`.
