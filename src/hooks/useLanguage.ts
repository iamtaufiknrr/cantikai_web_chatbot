import { useState, useEffect } from 'react';
import { Language } from '../types';

export const useLanguage = () => {
  const [language, setLanguage] = useState<Language>(() => {
    const stored = localStorage.getItem('cantik-language');
    return (stored as Language) || 'id';
  });

  useEffect(() => {
    localStorage.setItem('cantik-language', language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'id' ? 'en' : 'id'));
  };

  return { language, setLanguage, toggleLanguage };
};

export const translations = {
  id: {
    greeting:
      'Hai, aku siap bantu analisis kondisi kulitmu dan rekomendasi perawatan yang tepat.\nKamu ingin aku bantu dengan apa hari ini?',
    error: 'Maaf, terjadi kesalahan dalam memproses permintaanmu. Silakan coba lagi ya.',
    uploadPrompt: 'Foto kulit saya untuk dianalisis',
    quickReplies: {
      analyze_skin: 'Analisis Kulit Lewat Foto',
      recommend_products: 'Rekomendasi Produk',
      simulate_care: 'Simulasi Perawatan',
      ask_ingredients: 'Tanya Kandungan Bahan',
      contact_expert: 'Hubungi Ahli',
    },
    quickReplyMessages: {
      analyze_skin: 'Saya ingin menganalisis kulit lewat foto',
      recommend_products: 'Tolong rekomendasikan produk untuk kulit saya',
      simulate_care: 'Tunjukkan simulasi perawatan kulit',
      ask_ingredients: 'Saya ingin tanya tentang kandungan bahan',
      contact_expert: 'Hubungkan saya dengan ahli kulit',
    },
  },
  en: {
    greeting:
      "Welcome to cantik.ai!\nI'm ready to help analyze your skin condition with scientific precision and provide the right treatment recommendations.\n\nWhat can I help you with today?",
    error: 'Sorry, there was an error processing your request. Please try again.',
    uploadPrompt: 'My skin photo for analysis',
    quickReplies: {
      analyze_skin: 'Skin Analysis via Photo',
      recommend_products: 'Product Recommendations',
      simulate_care: 'Treatment Simulation',
      ask_ingredients: 'Ingredient Insights',
      contact_expert: 'Contact a Specialist',
    },
    quickReplyMessages: {
      analyze_skin: 'I want to analyze my skin through a photo',
      recommend_products: 'Please recommend products for my skin',
      simulate_care: 'Show me a skin treatment simulation',
      ask_ingredients: 'I want to learn about ingredient benefits',
      contact_expert: 'Connect me with a skin specialist',
    },
  },
};
