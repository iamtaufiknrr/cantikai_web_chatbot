# cantik.ai Web Chatbot - Architecture

## System Architecture
- **Frontend (React/Vite)** menangani UI chat, pengelolaan persona kulit, quick action FAB, dan animasi holografik.
- **n8n Workflow** bertugas mengeksekusi pipeline AI (interpretasi pesan, analisis foto, rekomendasi produk) dan mengembalikan payload JSON.
- **Supabase Postgres** menyimpan histori percakapan (tabel `ry_cantik_ai_chat_web`) dan disiapkan untuk menyimpan persona terautentikasi.
- Komunikasi frontend â†’ backend memakai webhook HTTPS; frontend membubuhkan konteks persona ke `payload.chatInput` sebelum request.

## Source Code Paths
- `src/App.tsx` â€“ root flow: memuat persona via `useProfile`, menyiapkan payload untuk n8n, menampilkan komponen utama.
- `src/components/` â€“ kumpulan UI modular:
  - `ChatBubble`, `ChatInput`, `QuickRepliesOverlay`, `TypingIndicator` untuk percakapan.
  - `ProfilePanel`, `ProfileModal`, `SessionInsightsPanel` menampilkan persona & insight.
- `src/hooks/` â€“ state khusus seperti `useTheme`, `useLanguage`, `useSpeech`, `useProfile` (localStorage persona).
- `src/lib/` â€“ integrasi eksternal (mis. `lib/n8n.ts`).
- `src/utils/responseParser.ts` â€“ parsing teks AI menjadi grafik/list/highlight.
- `src/types/index.ts` â€“ definisi tipe pesan, metadata, dan struktur persona.

## Key Technical Decisions
- Persona pengguna sementara disimpan di browser (localStorage) agar instant, namun ikut dikirim sebagai preface ke n8n untuk menjaga konteks.
- Quick action memakai FAB + overlay agar akses fitur utama cepat tanpa menutupi chat.
- UI dirancang responsif dengan Tailwind utility + Framer Motion untuk animasi lembut.
- Supabase dipakai untuk logging percakapan; rencana berikutnya sinkronkan persona + auth di layer yang sama.

## Design Patterns
- Hooks khusus untuk setiap kapabilitas (tema, bahasa, speech, profile) menggantikan global context berat.
- Service layer (`sendToN8n`) memusatkan panggilan backend.
- Komponen presentasional bersifat composable (kartu persona, kartu insight, infographic) untuk memudahkan re-skin futuristik.
- Payload builder di `App.tsx` menambahkan data persona sebelum request untuk menjaga kompatibilitas dengan workflow lama.

## Component Relationships
- `App.tsx` mengorkestrasi state global (pesan, persona, overlay) dan meneruskan handler ke komponen lain.
- `Header` mengelola toggle tema/bahasa/test-mode dan membuka modal profil.
- `ProfileModal` memperbarui persona melalui `useProfile` yang otomatis menyimpan ke localStorage & memicu pesan ringkasan.
- `SessionInsightsPanel` membaca metadata tanggapan AI untuk menampilkan metrik (produk, confidence, highlights).
- `QuickRepliesOverlay` mengambil label dari `useLanguage` lalu memicu `handleQuickReply` di `App`.

## Critical Paths
1. **Pengiriman pesan**: user input â†’ persona preface + payload â†’ `sendToN8n` â†’ parsing response (infografik/highlight) â†’ render `ChatBubble` + panel insight.
2. **Upload foto**: file picker â†’ base64 â†’ payload image + persona â†’ n8n â†’ hasil analisis + metadata.
3. **Persona update**: user isi modal â†’ simpan ke localStorage â†’ kirim pesan ringkasan otomatis ke chat â†’ persona ikut di payload berikutnya.
4. **Quick action FAB**: user membuka overlay â†’ pilih aksi â†’ pesan template + persona dikirim untuk memicu workflow n8n terkait.
5. **Voice mode**: `useSpeech` menangani STT/TTS (bahasa Indonesia default untuk suara) sebelum dan sesudah request.
