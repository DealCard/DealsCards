# DealCards — Firebase Realtime Database Auto-Sync PWA (v4.0.0)

## Firebase Realtime Database Setup (2 Minutes)
1. Go to [Firebase Console](https://console.firebase.google.com/) -> Create Project -> **Build > Realtime Database > Create Database**.
2. In **Rules** tab, set `.read: true` and `.write: true` (or configure auth rules) and copy your Database URL (e.g. `https://your-project-default-rtdb.firebaseio.com`).
3. Either put `VITE_FIREBASE_DB_URL=https://your-project-default-rtdb.firebaseio.com` in `.env` before running `npm run build`, OR open the live app -> login as **SuperAdmin (`7376167737` / `@Admin00`)** -> **HOME** tab -> paste your Firebase URL -> tap **SAVE & PUSH**.

## Auto-Sync Features
- **Instant Push:** Every deal publish/edit/delete, user/admin signup, approval, block, and user assignment pushes immediately to Firebase.
- **Auto-Pull Every 7s (6–8s window) + `visibilitychange` Sync:** Every open or backgrounded mobile app automatically pulls and merges updates without losing data.
- **Clean Deploy:** Ready for **Cloudflare Pages**, **Vercel**, **Netlify**, or **GitHub Pages** with **Powered by: ViralAddaPro** branding.
