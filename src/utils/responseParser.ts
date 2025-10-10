import { InfographicData } from '../types';

export const parseResponseForInfographic = (content: string): InfographicData | null => {
  const lowerContent = content.toLowerCase();

  if (lowerContent.includes('analisis') || lowerContent.includes('analysis')) {
    const skinParams = [
      { pattern: /kelembaban|moisture|hydration/i, label: 'Kelembaban', max: 100 },
      { pattern: /elastisitas|elasticity|firmness/i, label: 'Elastisitas', max: 100 },
      { pattern: /tekstur|texture/i, label: 'Tekstur Kulit', max: 100 },
      { pattern: /pori|pore/i, label: 'Ukuran Pori', max: 100 },
      { pattern: /jerawat|acne/i, label: 'Kondisi Jerawat', max: 100 },
      { pattern: /pigmentasi|pigmentation|flek/i, label: 'Pigmentasi', max: 100 },
    ];

    const extractedData = skinParams
      .map((param) => {
        if (param.pattern.test(content)) {
          const match = content.match(new RegExp(`${param.pattern.source}[:\\s]*([0-9]+)`, 'i'));
          if (match && match[1]) {
            return {
              label: param.label,
              value: parseInt(match[1], 10),
              color: 'bg-gradient-to-r from-cyan-400 to-blue-500',
            };
          }
        }
        return null;
      })
      .filter((item) => item !== null) as Array<{ label: string; value: number; color?: string }>;

    if (extractedData.length >= 2) {
      return {
        title: 'Hasil Analisis Kulit',
        data: extractedData,
        type: 'bar',
      };
    }
  }

  if (lowerContent.includes('rekomendasi') || lowerContent.includes('recommendation')) {
    const productMatches = content.match(/\d+\.\s*([^\n:]+)/g);
    if (productMatches && productMatches.length >= 3) {
      return {
        title: 'Produk Rekomendasi',
        data: productMatches.slice(0, 6).map((item, idx) => ({
          label: item.replace(/^\d+\.\s*/, '').substring(0, 30),
          value: `#${idx + 1}`,
        })),
        type: 'list',
      };
    }
  }

  if (lowerContent.includes('perbandingan') || lowerContent.includes('comparison') || lowerContent.includes('bandingkan')) {
    const comparisonData = [
      { pattern: /harga|price/i, label: 'Harga' },
      { pattern: /rating|peringkat/i, label: 'Rating' },
      { pattern: /efektivitas|effectiveness/i, label: 'Efektivitas' },
      { pattern: /tekstur|texture/i, label: 'Tekstur' },
    ];

    const extractedComparison = comparisonData
      .map((item) => {
        if (item.pattern.test(content)) {
          const match = content.match(new RegExp(`${item.pattern.source}[:\\s]*([^\\n]{5,50})`, 'i'));
          if (match && match[1]) {
            return {
              label: item.label,
              value: match[1].trim().substring(0, 20),
            };
          }
        }
        return null;
      })
      .filter((item) => item !== null) as Array<{ label: string; value: string }>;

    if (extractedComparison.length >= 2) {
      return {
        title: 'Perbandingan Produk',
        data: extractedComparison,
        type: 'grid',
      };
    }
  }

  return null;
};

export const extractHighlights = (content: string): string[] => {
  const lines = content
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  const bulletPattern = new RegExp(`^[-*\\u2022\\u25CF\\u25E6]\\s*`);

  const bulletHighlights = lines.filter(
    (line) => bulletPattern.test(line) || /^\d+\./.test(line) || line.toLowerCase().startsWith('highlight:')
  );

  const distilled = bulletHighlights
    .map((line) =>
      line
        .replace(bulletPattern, '')
        .replace(/^\d+\.\s*/, '')
        .replace(/^highlight:\s*/i, '')
        .replace(/\*\*/g, '')
        .trim()
    )
    .filter(Boolean);

  const terseSentences = lines
    .filter(
      (line) =>
        !bulletHighlights.includes(line) &&
        /(%|skor|score|grade|tingkat|level|status)/i.test(line) &&
        line.length <= 120
    )
    .map((line) => line.replace(/\*\*/g, '').trim());

  return Array.from(new Set([...distilled, ...terseSentences])).slice(0, 6);
};
