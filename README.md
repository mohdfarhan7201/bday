# A Little World for Aditi 💗

An interactive, dreamy birthday surprise website built with **Next.js (App Router)**, **JavaScript**, **Tailwind CSS**, **Framer Motion**, **GSAP**, and **Lucide React**.

## Quick Customization

Everything personal is centralized in [`config/birthday.js`](config/birthday.js):

1. **Birthday Date (Secret Gate PIN):**
   Edit `birthday: { day: 15, month: 8 }` in `config/birthday.js` (day & month only, no birth year).
2. **Photographs (`public/images/gallery/`):**
   Replace `photo-1.jpg` through `photo-6.jpg` inside `public/images/gallery/` with Aditi's photos, and update captions/dates in `config/birthday.js`.
3. **Background Music (Optional):**
   Add your MP3 file at `public/music/birthday-music.mp3`. (If omitted, the music player gently plays a soft synthesized music-box chime.)
4. **Letter & Messages:**
   Edit `letter`, `story`, `cake`, `gift`, and `final` in `config/birthday.js`.

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
