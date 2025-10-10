// src/removeBoltBadgeSafe.ts
// Aman untuk lingkungan Bolt (tanpa error runtime / tanpa patch prototype)
export function initRemoveBoltBadge() {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  const tryRemove = () => {
    try {
      // 1) Cari anchor yg menunjuk ke bolt.new (ciri khas badge)
      const anchors = document.querySelectorAll('a[href*="bolt.new"]');
      anchors.forEach((a) => {
        const hostDiv = (a.closest('div[style*="z-index"]') as HTMLElement) || null;
        const container = hostDiv ?? (a as HTMLElement);
        if (a.textContent?.includes('Made in Bolt') || container) {
          container.remove();
        }
      });

      // 2) Cari container fixed kanan–bawah dgn z-index tinggi
      const fixedBadges = document.querySelectorAll('div[style*="position: fixed"][style*="right"][style*="bottom"]');
      fixedBadges.forEach((el) => {
        const html = (el as HTMLElement).innerHTML || '';
        if (html.includes('Made in Bolt') || html.includes('bolt.new')) {
          el.remove();
        }
      });

      // 3) Jika ada shadowRoot “open”, cek di dalamnya
      document.querySelectorAll('*').forEach((el) => {
        const anyEl = el as any;
        if (anyEl && anyEl.shadowRoot) {
          const sr: ShadowRoot = anyEl.shadowRoot as ShadowRoot;
          const cand = sr.querySelector('a[href*="bolt.new"], .badge');
          if (cand) {
            const box = (cand.closest('div') as HTMLElement) || (cand as HTMLElement);
            box.remove();
          }
        }
      });
    } catch (err) {
      console.warn('[removeBoltBadgeSafe] Error:', err);
    }
  };

  // Observe seluruh dokumen agar badge yg muncul belakangan ikut terhapus
  const observer = new MutationObserver(() => tryRemove());
  observer.observe(document.documentElement, { childList: true, subtree: true });

  // Jalankan berkala sebentar untuk “ngeksekusi cepat” di awal
  const interval = window.setInterval(tryRemove, 500);
  window.setTimeout(() => window.clearInterval(interval), 15000);

  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    tryRemove();
  } else {
    window.addEventListener('DOMContentLoaded', tryRemove, { once: true });
  }
}
