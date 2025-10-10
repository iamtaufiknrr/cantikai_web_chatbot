## Add New Feature Support
**Last performed:** Initial documentation
**Files to modify:**
- `src/types/index.ts` - Add new type definitions
- `src/components/` - Add new UI components
- `src/hooks/` - Add new custom hooks if needed
- `src/utils/` - Add new utility functions
- `src/lib/` - Add new service integrations

**Steps:**
1. Define types for new feature in types/index.ts
2. Create new components in the components directory
3. Add custom hooks if needed for new functionality
4. Add utility functions for data processing
5. Update service integrations if needed
6. Connect components to the main App.tsx

**Important notes:**
- Follow existing component patterns for consistency
- Ensure proper typing throughout the feature
- Maintain multi-language support in new components
- Add proper error handling for new functionality

## Add New Language Support
**Last performed:** Initial setup with Indonesian and English
**Files to modify:**
- `src/hooks/useLanguage.ts` - Add new language translations
- Components that display text content
- Any hardcoded strings that need translation

**Steps:**
1. Add new language object to translations in useLanguage.ts
2. Update Language type definition to include new language
3. Update all components that display text to use translation keys
4. Test language switching functionality

**Important notes:**
- Maintain the same structure for all languages
- Ensure text cleaning in speech functionality accounts for new language
- Consider text length differences when adding translations

## Sync Persona to Supabase
**Last performed:** Not yet implemented  
**Files to modify:**
- `src/lib/n8n.ts` / new API client – tambahkan endpoint backend untuk baca/tulis persona.
- `src/App.tsx`, `src/hooks/useProfile.ts` – tarik persona dari Supabase setelah login dan persist perubahan.
- Serverless/n8n workflow – sesuaikan agar mengambil persona dari database bila tersedia.

**Steps:**
1. Aktifkan Supabase Auth (atau provider pilihan) dan dapatkan `user_id`.
2. Buat tabel `user_personas` (`user_id`, `persona_json`, `updated_at`).
3. Saat login, fetch persona dan set ke `useProfile` (fallback localStorage jika offline).
4. Saat user menyimpan profil, kirim PATCH ke Supabase lalu sinkronkan state lokal.
5. Sertakan `user_id` dalam payload n8n supaya workflow bisa query persona jika perlu.

**Important notes:**
- Jaga backward compatibility: jika user belum login, tetap gunakan localStorage.
- Validasi input sebelum simpan ke Supabase (hindari string kosong panjang).
- Pertimbangkan enkripsi/keamanan karena data persona bersifat sensitif.
