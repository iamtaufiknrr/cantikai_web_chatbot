# cantik.ai Web Chatbot - Tech Stack

## Technologies Used
- **Frontend Framework**: React 18 + TypeScript (Vite bundler)
- **Styling**: Tailwind CSS dengan sentuhan glassmorphism/hologram
- **Animation Library**: Framer Motion untuk transisi FAB, kartu, dan modal
- **Icons**: Lucide React
- **Backend Integration**: Webhook ke n8n (workflow AI) + Supabase Postgres untuk log percakapan
- **State Helpers**: React hooks khusus (`useProfile`, `useLanguage`, `useTheme`, `useSpeech`)
- **Browser APIs**: Web Speech API (STT/TTS) dan FileReader untuk upload foto

## Development Setup
- Node.js + Vite dev server (HMR)
- TypeScript strict, ESLint, PostCSS, Autoprefixer
- Local testing via `npm run dev`, build via `npm run build`

## Technical Constraints
- UI harus dual-language (ID/EN) dan responsif (desktop & mobile)
- Chat mendukung teks, foto, dan perintah suara
- Persona harus instan (tanpa login) namun siap disinkronkan ke Supabase di masa depan
- N8n menerima payload dengan konteks persona + metadata sesi
- Desain futuristik ringan (gradien lembut, card glass)

## Dependencies (utama)
- React / ReactDOM 18.3.1
- Framer Motion 12.23.x
- Lucide-React 0.344.x
- Supabase JS 2.57.x (untuk REST/WebSocket bila dibutuhkan)
- TypeScript 5.5.x, Vite 5.4.x

## Tool Usage Patterns
- `useProfile` menyimpan persona di localStorage dan memicu pesan ringkasan begitu profil berubah.
- `sendToN8n` menyusun payload, menambahkan persona preface, dan menangani error.
- `responseParser` mengekstrak info penting (analysis bar, highlight list) untuk panel insight.
- UI berbasis komponen reusable: kartu persona/insight, FAB overlay, bubble chat.
- Rencana ke depan: hubungkan Supabase Auth untuk sync persona + histori lintas perangkat.
