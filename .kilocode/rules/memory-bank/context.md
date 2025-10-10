# cantik.ai Web Chatbot - Context

## Current Focus
Frontend cantik.ai sudah memiliki persona kulit per pengguna, overlay quick action bergaya FAB, dan UI chat holografik yang disesuaikan untuk layar desktop maupun mobile. Fokus sekarang memastikan persona dipakai konsisten oleh backend n8n sekaligus menyiapkan persistensi lintas perangkat.

## Recent Analysis
- Persona disimpan via `useProfile` (localStorage) dan otomatis dibungkus ke setiap `payload.chatInput` sebelum request ke n8n.
- UI top of chat menampilkan kartu Persona dan “Wawasan Sesi” yang merangkum confidence, tags, serta highlight respons AI.
- Quick action kembali menggunakan FAB + overlay bubble futuristik.
- Komponen chat mendapatkan padding/typografi baru agar lebih ringkas dan bersih pada device kecil.
- Struktur pesan masih ditulis ke Supabase (tabel `ry_cantik_ai_chat_web`) tetapi belum mengaitkan `user_id` karena belum ada login.

## Next Steps
- Tambah autentikasi ringan (Supabase Auth/magic link) lalu simpan persona dan histori berbasis `user_id`.
- Update workflow n8n agar membaca persona langsung dari payload (atau query Supabase) sehingga AI tidak perlu menanyakan data ulang.
- Evaluasi layout kartu persona/insight di mobile (mis. collapsible) agar tetap ringkas saat konten panjang.
